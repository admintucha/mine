// TUCHA — сервер МИН (Node 18+, без зависимостей). Деньги проводит Code.gs (pvp_mines_*).
// ENV: TELEGRAM_BOT_TOKEN, WEBAPP_URL (…/exec), PVP_SECRET
const http = require("http"), crypto = require("crypto");
const env = k => String(process.env[k] || "").trim();
const TOKEN = env("TELEGRAM_BOT_TOKEN") || env("BOT_TOKEN"), GAS = env("WEBAPP_URL") || env("GAS_URL"), SECRET = env("PVP_SECRET");
const RTP = 0.92, MAX_BET = 100, MAX_WIN = 500;
const SIZES = { 3: [1, 8], 5: [1, 24], 7: [2, 40], 10: [3, 50] };
const games = new Map(), locks = new Map(), done = new Map();
const money = v => Math.round((Number(v) || 0) * 100) / 100;

async function gas(action, data) {
  const r = await fetch(GAS, { method: "POST", body: JSON.stringify({ ...data, action, secret: SECRET }), signal: AbortSignal.timeout(30000) });
  const d = await r.json();
  if (d.status !== "success") throw new Error(d.message || "Ошибка таблицы.");
  return d;
}
function auth(initData) {
  const p = new URLSearchParams(String(initData || "")), hash = p.get("hash"); p.delete("hash");
  const check = [...p].map(([k, v]) => k + "=" + v).sort().join("\n");
  const key = crypto.createHmac("sha256", "WebAppData").update(TOKEN).digest();
  if (!TOKEN || hash !== crypto.createHmac("sha256", key).update(check).digest("hex")) throw new Error("Открой игру через Telegram.");
  if (Date.now() / 1000 - Number(p.get("auth_date")) > 86400) throw new Error("Перезапусти игру.");
  return String(JSON.parse(p.get("user")).id);
}
function ladder(mines, size) {
  const n = size * size, out = []; let prob = 1;
  for (let s = 0; s < n - mines; s++) { prob *= (n - mines - s) / (n - s); out.push(Math.max(1.01, Math.floor(RTP / prob * 100) / 100)); }
  return out;
}
const view = g => ({ game_id: g.id, bet: g.bet, mines: g.mineCount, size: g.size, opened: g.opened, mult: g.mult, ladder: g.ladder });

async function finish(uid, g, payout) {
  g.end = payout; // исход зафиксирован, даже если таблица сейчас не ответит
  const d = await gas("pvp_mines_credit", { bet_id: g.id, payout }); // повтор не платит дважды
  games.delete(uid);
  return { status: "success", payout, boom: payout === 0, finished: true, mult: g.mult, mines: [...g.field], balance: d.balance };
}
async function handle(uid, q) {
  const g = games.get(uid);
  if (q.action === "mines_state") {
    if (g && g.end !== undefined) await finish(uid, g, g.end);
    const d = await gas("pvp_mines_balance", { userid: uid });
    const cur = games.get(uid);
    return { status: "success", balance: d.balance, max_bet: MAX_BET, active: cur ? view(cur) : null };
  }
  if (q.action === "mines_start") {
    if (g && g.end !== undefined) await finish(uid, g, g.end);
    if (games.has(uid)) throw new Error("У тебя уже есть начатая игра.");
    const bet = money(q.bet), size = Number(q.size) || 5, m = Number(q.mines), lim = SIZES[size];
    if (!lim || !Number.isInteger(m) || m < lim[0] || m > lim[1]) throw new Error("Неверное поле или количество мин.");
    if (!(bet >= 0.01 && bet <= MAX_BET)) throw new Error("Ставка от $0.01 до $" + MAX_BET + ".");
    const id = crypto.randomUUID(); let d;
    try { d = await gas("pvp_mines_debit", { userid: uid, bet_id: id, amount: bet }); }
    catch (e) { await gas("pvp_mines_credit", { bet_id: id, payout: bet }).catch(() => {}); throw e; }
    const field = new Set(); while (field.size < m) field.add(crypto.randomInt(size * size));
    const ng = { id, bet, size, mineCount: m, field, opened: [], mult: 1, ladder: ladder(m, size) };
    games.set(uid, ng);
    return { status: "success", balance: d.balance, active: view(ng) };
  }
  if (!g) throw new Error("Нет активной игры.");
  if (g.end !== undefined) return finish(uid, g, g.end);
  if (q.action === "mines_open") {
    const c = Number(q.cell);
    if (!Number.isInteger(c) || c < 0 || c >= g.size * g.size) throw new Error("Неверная клетка.");
    if (g.field.has(c)) { g.mult = 0; return finish(uid, g, 0); }
    if (!g.opened.includes(c)) { g.opened.push(c); g.mult = g.ladder[g.opened.length - 1]; }
    const win = money(Math.min(MAX_WIN, Math.floor(g.bet * g.mult * 100) / 100));
    if (g.opened.length >= g.ladder.length || win >= MAX_WIN) return finish(uid, g, win);
    return { status: "success", boom: false, active: view(g) };
  }
  if (q.action === "mines_cashout") {
    if (!g.opened.length) throw new Error("Сначала открой клетку.");
    return finish(uid, g, money(Math.min(MAX_WIN, Math.floor(g.bet * g.mult * 100) / 100)));
  }
  throw new Error("Неизвестное действие.");
}
function run(uid, q) { // запросы одного игрока выполняются по очереди
  const p = (locks.get(uid) || Promise.resolve()).then(async () => {
    const k = q.request_id && uid + ":" + q.request_id;
    if (k && done.has(k)) return done.get(k);
    const res = await handle(uid, q);
    if (k) { done.set(k, res); setTimeout(() => done.delete(k), 600000).unref(); }
    return res;
  });
  locks.set(uid, p.catch(() => {}));
  return p;
}
const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method !== "POST") return res.end("ok");
  let body = "";
  req.on("data", c => { body += c; if (body.length > 10000) req.destroy(); });
  req.on("end", async () => {
    let out;
    try { await ready; const q = JSON.parse(body); out = await run(auth(q.initData), q); }
    catch (e) { out = { status: "error", message: e.message }; }
    res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(out));
  });
});
// После перезапуска возвращаем незакрытые ставки, потом принимаем игроков.
let markReady; const ready = new Promise(r => { markReady = r; });
server.listen(process.env.PORT || 3000, () => console.log("Mines server on"));
(async () => {
  try { console.log("refunded", (await gas("pvp_mines_recover", {})).refunded); } catch (e) { console.error("recover:", e.message); }
  markReady();
})();
