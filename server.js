// =====================================================
// TUCHA — сервер «МЕГА КОЛЕСО» для Render (Node 18+, без зависимостей)
// Общий раунд для всех игроков: ставки 20 с → ОДНОВРЕМЕННО стартуют главное колесо (долго, ~10,5 с)
// и доп. рулетка (быстро, ~1,8 с) → итог.
// Главное колесо — только выигрышные сектора (x2 / x3 / x5 / x50), 64 сектора.
// Доп. рулетка — «—» (без умножения: ставка множится только на сектор) и множители x2…x10. Проигрыша на ней НЕТ.
// Если в раунде НИКТО не ставил — доп. множители выпадают часто и любые (красота, денег не стоит).
// Если ставки есть — множители редкие и только x2 / x3 (иначе игра платит игрокам больше 100%).
// Итог = сектор главного колеса × доп. (если «—», то × 1). Ставка проигрывает только если колесо остановилось на другом секторе.
// Результат раунда выбирает ТОЛЬКО этот сервер (crypto.randomInt) и открывает клиентам, когда ставки закрыты.
// Деньги проходят через мост Google Apps Script (pvp_mines_*), секрет — PVP_SECRET.
// Code.gs менять НЕ нужно: мост pvp_mines_debit / credit / recover / balance работает как раньше.
//
// Render → Environment:
//   TELEGRAM_BOT_TOKEN, GAS_URL (адрес /exec твоего Apps Script), PVP_SECRET
// Start Command: node server.js
// Чтобы Render не «засыпал», пингуй https://ТВОЙ-СЕРВИС.onrender.com/health раз в 5 минут (UptimeRobot).
// =====================================================
const http = require("http");
const crypto = require("crypto");

const BOT = process.env.TELEGRAM_BOT_TOKEN || "";
const GAS = process.env.GAS_URL || "";
const SECRET = process.env.PVP_SECRET || "";
const PORT = process.env.PORT || 3000;

// ---------- НАСТРОЙКИ ИГРЫ (всё, что можно крутить, — здесь) ----------
const BET_MS = 20000;       // приём ставок (таймер 20 секунд)
const MAIN_MS = 10500;      // главное колесо крутится и плавно останавливается
const X_MS = 1800;          // доп. рулетка: быстрые барабаны в окошке
const SPIN_MS = MAIN_MS + 300;   // конец вращения = остановка главного колеса (+ небольшая пауза)
const RESULT_MS = 5500;     // показ итога
const MIN_BET = 0.01;
const MAX_BET_CELL = 10;    // максимум суммарно на один сектор за раунд ($10 × x50 = $500)
const MAX_WIN = 500;        // максимум выплаты одному игроку за раунд (совпадает с мостом Code.gs)
const MAX_MULT = 50;        // потолок итогового множителя (сектор × доп.)
const MAX_BETS = 12;        // максимум нажатий-ставок от игрока за раунд (каждая — запрос в таблицу)
const CELLS = [2, 3, 5, 50];
// Сколько секторов каждого типа на главном колесе. ПУСТЫХ секторов нет.
// Шанс сектора ≈ 1/множитель, поэтому без доп. множителей выплата ≈ 95% (у x50 — меньше).
const COUNTS = {2: 30, 3: 20, 5: 12, 50: 1};
// Доп. рулетка, если в раунде ЕСТЬ ставки: множитель выпадает редко и только x2 / x3.
// Проигрыша на доп. рулетке нет, поэтому чем выше EXTRA_CHANCE, тем выше выплата игрокам (RTP) — см. лог при старте.
const EXTRA_CHANCE = 0.02;
const EXTRA_W = [[2, 75], [3, 25]];
// Доп. рулетка, если в раунде НИКТО не ставил: часто и любые множители (выплат нет, это только показ).
const EXTRA_CHANCE_EMPTY = 0.6;
const EXTRA_W_EMPTY = [[2, 40], [3, 25], [4, 15], [5, 10], [7, 6], [10, 4]];
// Плавность движения (клиент считает по тем же числам)
const IDLE = 0.4;           // «дрейф» главного колеса во время ставок (секторов в секунду)
const XIDLE = 0;            // доп. рулетка во время ставок скрыта, дрейфа нет
const DRIFT_RAMP = 1500;    // за сколько мс дрейф плавно набирает скорость после остановки
const MOTION = {ramp: DRIFT_RAMP, tu: 1.8, k: 2.6};   // tu — разгон (с); торможение плавное (клиент считает по тем же числам)
const MAIN_TRAVEL = 0.75;   // сколько кругов главного колеса прокручивается (кругов по 64 сектора)
const X_TRAVEL = 2.2;       // сколько кругов доп. рулетки прокручивается (за ~1,8 с — быстро, с размытием)

const N = Object.values(COUNTS).reduce((a, b) => a + b, 0);

const money = v => Math.round((Number(v) || 0) * 100) / 100;
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ---------- Колесо ----------
// Равномерная «перемешанная» раскладка секторов (smooth weighted round-robin), без пустых.
function buildWheel() {
  const types = CELLS.slice(), cur = {}, w = [];
  types.forEach(t => { cur[t] = 0; });
  for (let i = 0; i < N; i++) {
    let best = types[0];
    types.forEach(t => { cur[t] += COUNTS[t]; if (cur[t] > cur[best]) best = t; });
    cur[best] -= N;
    w.push(best);
  }
  // крутим так, чтобы x50 оказался не на «шве» массива
  const k = w.indexOf(50);
  return w.slice(k + Math.floor(N / 2)).concat(w.slice(0, k + Math.floor(N / 2)));
}
const WHEEL = buildWheel();
// Лента доп. рулетки: — (1) и множители вперемешку. Это только картинка — шансы задаёт pickExtra().
function buildReel() {
  const mults = EXTRA_W_EMPTY.map(x => x[0]);
  const seq = [2, 3, 2, 4, 2, 5, 3, 7, 2, 10].filter(m => mults.indexOf(m) >= 0);
  const out = [];
  seq.forEach(m => out.push(m, 1, 1));
  return out;
}
const REEL = buildReel();
const M = REEL.length;
const wsum = w => w.reduce((t, x) => t + x[1], 0);
const wmean = w => w.reduce((t, x) => t + x[0] * x[1], 0) / wsum(w);
const EXTRA_MEAN = wmean(EXTRA_W);
// 1 = «—» (без умножения), иначе множитель. empty = в раунде нет ни одной ставки
function pickExtra(empty) {
  const chance = empty ? EXTRA_CHANCE_EMPTY : EXTRA_CHANCE, W = empty ? EXTRA_W_EMPTY : EXTRA_W;
  if (crypto.randomInt(10000) >= Math.round(chance * 10000)) return 1;
  let r = crypto.randomInt(wsum(W));
  for (const [m, w] of W) { r -= w; if (r < 0) return m; }
  return W[0][0];
}
// Теоретический RTP по каждому сектору (в лог при старте)
function rtpTable() {          // выплата игрокам по секторам, когда в раунде есть ставки
  const out = {}, T = wsum(EXTRA_W);
  CELLS.forEach(c => {
    let e = (1 - EXTRA_CHANCE) * Math.min(MAX_MULT, c);
    EXTRA_W.forEach(([m, w]) => { e += EXTRA_CHANCE * (w / T) * Math.min(MAX_MULT, c * m); });
    out["x" + c] = Math.round(COUNTS[c] / N * e * 1000) / 10 + "%";
  });
  return out;
}
// «Эффективное время» дрейфа с плавным разгоном (мс). Клиент считает точно так же.
function driftMs(t) {
  if (t <= 0) return 0;
  if (t >= DRIFT_RAMP) return t - DRIFT_RAMP / 2;
  const x = t / DRIFT_RAMP;
  return DRIFT_RAMP * (x * x * x - x * x * x * x / 2);
}
// План движения: дрейф до конца ставок → разгон → долгое мягкое торможение точно в нужную ячейку.
function plan(p0, idle, idx, size, travel, jitter) {
  const ps = p0 + idle * driftMs(BET_MS) / 1000;
  const target = idx + (crypto.randomInt(1000) / 1000 - 0.5) * jitter;   // не строго по центру ячейки
  const k = Math.ceil((ps + size * travel - target) / size);
  return {p0, ps, pe: target + k * size};
}

// ---------- Состояние ----------
const queues = new Map();     // userid -> цепочка запросов (один запрос игрока за раз)
const failedCloses = [];      // выплаты, которые не дошли до таблицы — повторяем
const creditQueue = [];       // задания на выплату
let running = 0;
let ready = false;            // true после успешного pvp_mines_recover
let cur = null;               // текущий раунд
let prevMain = 0, prevX = 0;  // где остановились колёса в прошлом раунде (mod размер)
const history = [];           // последние итоги {t: сектор, e: доп., m: итоговый множитель}

// ---------- Telegram initData ----------
function verifyInit(initData) {
  if (!BOT) throw new Error("Сервер не настроен (нет TELEGRAM_BOT_TOKEN).");
  if (!initData) throw new Error("Открой игру через Telegram.");
  const p = new URLSearchParams(initData), hash = p.get("hash");
  if (!hash) throw new Error("В initData нет hash.");
  p.delete("hash");
  const check = [...p.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([k, v]) => k + "=" + v).join("\n");
  const secret = crypto.createHmac("sha256", "WebAppData").update(BOT).digest();
  const calc = crypto.createHmac("sha256", secret).update(check).digest("hex");
  if (calc !== hash) throw new Error("Не удалось подтвердить Telegram initData.");
  if (Date.now() / 1000 - Number(p.get("auth_date") || 0) > 86400) throw new Error("Данные Telegram устарели. Перезапусти игру.");
  let user = {}; try { user = JSON.parse(p.get("user") || "{}"); } catch (e) {}
  if (!user.id) throw new Error("Нет ID игрока.");
  const photo = String(user.photo_url || "");
  return {
    id: String(user.id),
    name: String(user.username || user.first_name || "Игрок").slice(0, 16),
    photo: /^https:\/\/[^\s"'<>]{1,280}$/.test(photo) ? photo : ""
  };
}

// ---------- Мост к Google Apps Script ----------
async function gas(action, body) {
  if (!GAS || !SECRET) throw new Error("Сервер не настроен: проверь GAS_URL и PVP_SECRET в Render.");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(GAS, {
      method: "POST",
      redirect: "follow",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(Object.assign({action, secret: SECRET}, body || {})),
      signal: controller.signal
    });
    if (!res.ok) throw new Error("Таблица временно недоступна (HTTP " + res.status + ").");
    let d;
    try { d = await res.json(); } catch (e) { throw new Error("Таблица вернула некорректный ответ."); }
    if (!d || d.status !== "success") throw new Error((d && d.message) || "Ошибка таблицы.");
    return d;
  } catch (e) {
    if (e && e.name === "AbortError") throw new Error("Таблица отвечает слишком долго. Повтори действие.");
    throw e;
  } finally {
    clearTimeout(timer);
  }
}
// Закрыть ставку выплатой payout (0 = проигрыш). Возвращает ответ таблицы или null (тогда повторим позже).
async function closeBet(betId, payout) {
  for (let i = 0; i < 3; i++) { try { return await gas("pvp_mines_credit", {bet_id: betId, payout}); } catch (e) { await sleep(500); } }
  failedCloses.push({betId, payout});
  return null;
}
setInterval(async () => {
  while (failedCloses.length) {
    const f = failedCloses[0];
    try { await gas("pvp_mines_credit", {bet_id: f.betId, payout: f.payout}); failedCloses.shift(); } catch (e) { break; }
  }
}, 30000);

// ---------- Раунды ----------
function newRound() {
  const S = Date.now();
  const seg = crypto.randomInt(N), type = WHEEL[seg];
  const m = plan(prevMain, IDLE, seg, N, MAIN_TRAVEL, 0.7);
  prevMain = ((m.pe % N) + N) % N;
  const betEnd = S + BET_MS, spinEnd = betEnd + SPIN_MS;
  return {
    id: crypto.randomBytes(5).toString("hex"), S, betEnd, spinEnd, endAt: spinEnd + RESULT_MS,
    seg, type, extra: 1, mult: type, m, x: null, final: false,
    bets: [], pending: 0, settled: false, results: {}
  };
}
// Доп. рулетка выбирается, когда ставки закрылись: есть ли в раунде хоть одна ставка (в т.ч. ещё идущая в таблицу)
function finalize(r) {
  r.final = true;
  const empty = r.bets.length === 0 && r.pending === 0;
  r.extra = pickExtra(empty);
  r.mult = Math.min(MAX_MULT, r.type * r.extra);
  const spots = [];
  REEL.forEach((v, i) => { if (v === r.extra) spots.push(i); });
  const xi = spots[crypto.randomInt(spots.length)];
  r.x = plan(prevX, XIDLE, xi, M, X_TRAVEL, 0);          // jitter 0 → барабан останавливается ровно по центру окошка
  prevX = ((r.x.pe % M) + M) % M;
}
function pump() {
  while (running < 3 && creditQueue.length) {
    running++;
    const job = creditQueue.shift();
    job().catch(() => {}).finally(() => { running--; pump(); });
  }
}
async function creditUser(r, u, payout) {
  const first = await closeBet(u.bets[0].betId, payout);
  const res = r.results[u.uid];
  res.balance = first && first.balance !== undefined ? first.balance : null;
  res.done = true;                                           // баланс уже известен, остальные ставки закрываем в фоне
  for (let i = 1; i < u.bets.length; i++) await closeBet(u.bets[i].betId, 0);
}
function settle(r) {
  r.settled = true;
  const byUser = new Map();
  r.bets.forEach(b => {
    let u = byUser.get(b.uid);
    if (!u) { u = {uid: b.uid, bets: [], total: 0}; byUser.set(b.uid, u); }
    u.bets.push(b);
    if (b.cell === r.type) u.total += Math.floor(b.amount * r.mult * 100) / 100;   // выигрывают ставки на выпавший сектор
  });
  history.push({t: r.type, e: r.extra, m: r.mult});
  if (history.length > 40) history.shift();
  for (const u of byUser.values()) {
    const payout = Math.min(MAX_WIN, money(u.total));
    r.results[u.uid] = {payout, balance: null, done: false};
    creditQueue.push(() => creditUser(r, u, payout));
  }
  pump();
}
setInterval(() => {
  if (!ready) return;
  if (!cur) { cur = newRound(); return; }
  const now = Date.now();
  if (!cur.final && now >= cur.betEnd - 300) finalize(cur);   // с этого момента ставки уже не принимаются
  // ждём, пока дойдут все списания ставок (но не дольше 17 с)
  if (!cur.settled && now >= cur.spinEnd && cur.final && (cur.pending === 0 || now > cur.spinEnd + 17000)) settle(cur);
  if (cur.settled && now >= cur.endAt) cur = newRound();
}, 200);

// ---------- Действия ----------
function boardOf(r, uid) {
  const out = {};
  CELLS.forEach(c => { out[c] = {sum: 0, count: 0, rows: []}; });
  const m = new Map();
  r.bets.forEach(b => {
    const k = b.cell + "|" + b.uid;
    let x = m.get(k);
    if (!x) { x = {cell: b.cell, u: b.uid, n: b.name, p: b.photo, a: 0}; m.set(k, x); }
    x.a = money(x.a + b.amount);
  });
  m.forEach(x => {
    const o = out[x.cell];
    o.sum = money(o.sum + x.a); o.count++;
    o.rows.push({n: x.n, p: x.p, a: x.a, me: x.u === uid});
  });
  CELLS.forEach(c => {
    const o = out[c];
    o.rows.sort((a, b) => (b.me - a.me) || (b.a - a.a));
    o.more = Math.max(0, o.rows.length - 8);
    o.rows = o.rows.slice(0, 8);
  });
  return out;
}
async function state(user, d) {
  const r = cur;
  if (!r) throw new Error("Сервер запускается. Повтори через несколько секунд.");
  const now = Date.now();
  const rd = {
    id: r.id, S: r.S, betEnd: r.betEnd, spinEnd: r.spinEnd, endAt: r.endAt,
    m: {p0: r.m.p0, idle: IDLE}, x: {p0: prevX, idle: XIDLE}
  };
  // результат открываем только когда ставки закрыты
  if (now >= r.betEnd && r.final) {
    rd.seg = r.seg; rd.type = r.type; rd.extra = r.extra;
    rd.m.ps = r.m.ps; rd.m.pe = r.m.pe; rd.m.dur = MAIN_MS;
    rd.x.ps = r.x.ps; rd.x.pe = r.x.pe; rd.x.dur = X_MS;
  }
  if (now >= r.spinEnd && r.final) rd.mult = r.mult;
  const mine = {};
  r.bets.forEach(b => { if (b.uid === user.id) mine[b.cell] = money((mine[b.cell] || 0) + b.amount); });
  const out = {
    status: "success", now,
    cfg: {wheel: WHEEL, reel: REEL, cells: CELLS, max_bet: MAX_BET_CELL, min_bet: MIN_BET, max_win: MAX_WIN, max_mult: MAX_MULT, motion: MOTION},
    round: rd, board: boardOf(r, user.id), mine,
    me: now >= r.spinEnd && r.results[user.id] ? r.results[user.id] : null,
    history
  };
  if (d.init) { const b = await gas("pvp_mines_balance", {userid: user.id}); out.balance = b.balance; out.enabled = b.enabled; }
  return out;
}
async function bet(user, d) {
  const r = cur;
  if (!r || r.settled) throw new Error("Раунд завершается. Подожди новый.");
  if (Date.now() >= r.betEnd - 300) throw new Error("Приём ставок закрыт. Ставка в следующем раунде.");
  const cell = Number(d.cell);
  if (CELLS.indexOf(cell) < 0) throw new Error("Неизвестный сектор.");
  const amount = money(d.amount);
  if (!Number.isFinite(amount) || amount < MIN_BET) throw new Error("Минимальная ставка $" + MIN_BET.toFixed(2) + ".");
  const mineAll = r.bets.filter(b => b.uid === user.id);
  if (mineAll.length >= MAX_BETS) throw new Error("Слишком много ставок в раунде. Лимит " + MAX_BETS + ".");
  const onCell = money(mineAll.filter(b => b.cell === cell).reduce((s, b) => s + b.amount, 0));
  if (onCell + amount > MAX_BET_CELL + 1e-9) throw new Error("Максимум $" + MAX_BET_CELL + " на один сектор. Уже стоит $" + onCell.toFixed(2) + ".");
  const betId = crypto.randomUUID();
  r.pending++;
  let res;
  try { res = await gas("pvp_mines_debit", {userid: user.id, bet_id: betId, amount}); }
  finally { r.pending--; }
  if (r.settled) {                                  // раунд закончился, пока шло списание — возвращаем деньги
    const back = await closeBet(betId, amount);
    throw new Error("Раунд уже закончился, ставка возвращена." + (back ? "" : " Деньги вернутся в течение минуты."));
  }
  r.bets.push({betId, uid: user.id, name: user.name, photo: user.photo, cell, amount});
  const mine = {};
  r.bets.forEach(b => { if (b.uid === user.id) mine[b.cell] = money((mine[b.cell] || 0) + b.amount); });
  return {status: "success", balance: res.balance, mine, round_id: r.id};
}

async function handle(d) {
  const user = verifyInit(d.initData), a = String(d.action || "");
  if (!ready) throw new Error("Сервер запускается. Повтори через несколько секунд.");
  const run = async () => {
    if (a === "wheel_state") return state(user, d);
    if (a === "wheel_bet") return bet(user, d);
    throw new Error("Неизвестное действие.");
  };
  const prev = queues.get(user.id) || Promise.resolve();
  const curP = prev.catch(() => {}).then(run);
  const tail = curP.catch(() => {});
  queues.set(user.id, tail);
  tail.then(() => { if (queues.get(user.id) === tail) queues.delete(user.id); });
  return curP;
}

// ---------- HTTP ----------
const CORS = {"Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST, GET, OPTIONS", "Access-Control-Allow-Headers": "Content-Type"};
function send(res, code, body, type) {
  res.writeHead(code, Object.assign({"Content-Type": type || "application/json"}, CORS));
  res.end(typeof body === "string" ? body : JSON.stringify(body));
}
http.createServer((req, res) => {
  if (req.method === "OPTIONS") { res.writeHead(204, CORS); return res.end(); }
  if (req.url === "/health" || req.method === "GET") return send(res, 200, "ok", "text/plain");
  let raw = "", tooBig = false;
  req.on("data", c => {
    if (tooBig) return;
    raw += c;
    if (raw.length > 20000) { tooBig = true; raw = ""; send(res, 413, {status: "error", message: "Слишком большой запрос."}); req.destroy(); }
  });
  req.on("end", async () => {
    if (tooBig) return;
    let out;
    try { out = await handle(JSON.parse(raw || "{}")); }
    catch (e) { out = {status: "error", message: String(e && e.message || e)}; }
    send(res, 200, out);
  });
  req.on("error", () => {});
}).listen(PORT, async () => {
  console.log("Wheel server on :" + PORT, "секторов:", N, "RTP по секторам:", JSON.stringify(rtpTable()), "ср. доп. множитель:", EXTRA_MEAN.toFixed(2));
  // Память пуста → все «открытые» ставки мертвы → вернуть их игрокам. Игра стартует только после этого.
  while (!ready) {
    try { const r = await gas("pvp_mines_recover"); console.log("recover:", r.refunded); ready = true; }
    catch (e) { console.log("recover failed:", e.message); await sleep(3000); }
  }
});
