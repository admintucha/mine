<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<title>Tucha Games</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>

<style>
/* ===== RESET & YELLOW THEME ===== */
* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
html, body {
    margin: 0; padding: 0; min-height: 100%;
    background: #d1e4f9;
    color: #05182d;
    font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
}
body { overflow-x: hidden; }
button, input, select { font: inherit; outline: none; }
button { cursor: pointer; }

/* ===== BRIGHT BACKGROUND GLOWS ===== */
body::before {
    content: ""; position: fixed; width: 600px; height: 600px; left: 50%; top: -250px;
    transform: translateX(-50%);
    background: radial-gradient(circle, rgba(255,255,255, 0.6), transparent 70%);
    pointer-events: none; z-index: -2;
}

/* ===== GLOBAL HEADER ===== */
header {
    position: sticky; top: 0; z-index: 20; height: 68px;
    display: flex; align-items: center; justify-content: space-between;
    padding: 10px 16px; background: rgba(230,240,252, 0.92);
    border-bottom: 2px solid rgba(28,120,226, 0.3);
    backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
}
.logo { display: flex; align-items: center; gap: 10px; font-size: 19px; font-weight: 950; letter-spacing: -.5px; color: #1e1b4b; }
.logo-icon {
    width: 38px; height: 38px; display: flex; align-items: center; justify-content: center;
    border-radius: 12px; background: linear-gradient(135deg, #1c79e3, #1b74da);
    box-shadow: 0 6px 20px rgba(27,116,218, 0.35); font-size: 20px;
}
.logo-text small { display: block; margin-top: -1px; color: #1b74da; font-size: 9px; font-weight: 900; letter-spacing: 1.5px; }
.balance {
    display: flex; align-items: center; gap: 6px; padding: 9px 14px; border-radius: 18px;
    background: #ffffff; border: 2px solid rgba(26,114,215, 0.4);
    font-size: 15px; font-weight: 950; color: #0f172a;
    box-shadow: 0 4px 12px rgba(26,114,215, 0.2);
}
.balance-icon { color: #1a72d7; filter: drop-shadow(0 2px 4px rgba(26,114,215, 0.4)); }

/* ===== MAIN CONTENT ===== */
main { width: 100%; max-width: 560px; margin: 0 auto; padding: 16px 14px 110px; }
.tab { display: none; }
.tab.active { display: block; }

/* ===== PANELS & BUTTONS ===== */
.panel {
    background: rgba(255,255,255, 0.7); border: 2px solid rgba(28,120,226, 0.3);
    border-radius: 24px; padding: 18px; box-shadow: 0 12px 35px rgba(26,114,215, 0.15);
    backdrop-filter: blur(10px);
}

.primary {
    width: 100%; border: 0; border-radius: 16px; padding: 16px; color: white;
    background: linear-gradient(135deg, #2563eb, #4f46e5);
    box-shadow: 0 8px 25px rgba(37,99,235, 0.35);
    font-size: 15px; font-weight: 950;
    transition: transform .12s, filter .15s, opacity .15s;
}
.primary:active { transform: scale(.985); }
.primary:hover { filter: brightness(1.08); }
.primary.green { background: linear-gradient(135deg, #16a34a, #059669); box-shadow: 0 8px 25px rgba(22,163,74, 0.35); }
.primary.gold { background: linear-gradient(135deg, #1c79e3, #1b74da); box-shadow: 0 8px 25px rgba(28,121,227, 0.35); }
.primary.red { background: linear-gradient(135deg, #dc2626, #e11d48); box-shadow: 0 8px 25px rgba(220,38,38, 0.35); }
.primary:disabled { opacity: .55; cursor: default; box-shadow: none; }

/* ===== GAMES HUB (2 В РЯД) ===== */
.games-header {
    font-size: 27px; font-weight: 950; letter-spacing: -.8px; color: #05182d; margin-bottom: 16px;
}
.games-grid { 
    display: grid; 
    grid-template-columns: repeat(2, 1fr); 
    gap: 14px; 
}
.game-card {
    position: relative; border-radius: 20px; overflow: hidden;
    background: #ffffff; border: 3px solid rgba(255,255,255, 0.8);
    box-shadow: 0 10px 25px rgba(26,114,215, 0.2); cursor: pointer;
    aspect-ratio: 1 / 1;
    transition: transform 0.18s, box-shadow 0.18s; 
    display: flex; flex-direction: column; align-items: center; justify-content: center;
}
.game-card:active { transform: scale(0.95); }
.game-card img { width: 100%; height: 100%; object-fit: cover; display: block; border-radius: 17px; }

/* ===== FULLSCREEN GAME SCREENS ===== */
.game-screen {
    position: fixed; inset: 0; z-index: 150; display: none; flex-direction: column;
    background: #d1e4f9; overflow-y: auto; overflow-x: hidden;
}
.game-screen.active { display: flex; }

.game-top-bar {
    position: sticky; top: 0; z-index: 20; display: flex; align-items: center; justify-content: space-between;
    padding: 10px 16px; padding-top: max(10px, env(safe-area-inset-top));
    background: rgba(164,201,243, 0.9); backdrop-filter: blur(12px); border-bottom: 2px solid rgba(26,114,215, 0.2);
}
.game-back-btn {
    display: flex; align-items: center; gap: 6px; font-size: 16px; font-weight: 950;
    color: #1e1b4b; background: none; border: none; padding: 8px 0;
}

/* ===== CRASH (RACKET) ===== */
.crash-sky {
    flex: 1; position: relative; background: linear-gradient(180deg, #71b4f5 0%, #a1d1fa 40%, #bdd8f6 100%);
    display: flex; flex-direction: column; justify-content: center; align-items: center; overflow: hidden;
    padding-bottom: 20px; min-height: 280px;
}
.cloud { position: absolute; font-size: 80px; opacity: 0.8; filter: blur(2px); user-select: none; pointer-events: none; }
.cloud-1 { top: 10%; left: -10%; animation: floatCloud 20s linear infinite; }
.cloud-2 { top: 30%; right: -20%; animation: floatCloud 25s linear infinite reverse; font-size: 60px; }
.cloud-3 { top: 60%; left: 10%; animation: floatCloud 30s linear infinite; font-size: 50px; opacity: 0.6; }
@keyframes floatCloud { 0% { transform: translateX(0); } 100% { transform: translateX(120vw); } }

.crash-area {
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    position: relative; z-index: 5;
}
.crash-rocket-img {
    width: 140px; height: 140px; object-fit: contain;
    filter: drop-shadow(0 12px 20px rgba(0,0,0,0.18)); transition: transform 0.15s ease-out;
}
.crash-circle-val {
    font-size: 52px; font-weight: 950; color: #ffffff; text-shadow: 0 4px 18px rgba(0,0,0,0.25);
    line-height: 1; text-align: center; margin-top: 15px;
}
.crash-circle-sub { 
    font-size: 14px; font-weight: 950; color: rgba(255,255,255,0.95); 
    letter-spacing: 1.2px; margin-top: 6px; text-shadow: 0 2px 8px rgba(0,0,0,0.2); 
}

.crash-history-pills {
    display: flex; gap: 8px; overflow-x: auto; padding: 0 16px 20px;
    scrollbar-width: none; align-items: center; z-index: 5;
}
.crash-history-pills::-webkit-scrollbar { display: none; }
.history-pill {
    padding: 8px 14px; border-radius: 12px; font-size: 13px; font-weight: 950; white-space: nowrap;
    box-shadow: 0 4px 10px rgba(0,0,0,0.08);
}
.pill-low { background: #ffe3e3; color: #e11d48; }
.pill-mid { background: #dbeafe; color: #2563eb; }
.pill-high { background: #eaf2fc; color: #3f8de7; }
.pill-epic { background: #d9e8fa; color: #1b74da; }

.crash-bottom-ui {
    padding: 0 16px 20px; display: flex; flex-direction: column; gap: 12px; z-index: 5;
}
.btn-crash-blue {
    background: linear-gradient(180deg, #4da9ff, #2563eb); box-shadow: 0 8px 25px rgba(37,99,235, 0.4);
    border: none; border-radius: 20px; padding: 20px; color: white; font-size: 18px; font-weight: 950;
    transition: transform 0.1s, filter 0.1s;
}
.btn-crash-blue:active { transform: scale(0.96); }
.btn-crash-blue:disabled { opacity: 0.6; pointer-events: none; }

.crash-players-status {
    text-align: center; font-size: 14px; font-weight: 900; color: #05182d; margin-top: 5px;
    background: rgba(255,255,255, 0.4); padding: 10px; border-radius: 16px;
}

/* ===== MINES REDESIGN ===== */
.mines-content { padding: 16px; display: flex; flex-direction: column; gap: 16px; }
.grid {
    display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px;
    background: rgba(255,255,255, 0.5); padding: 14px; border-radius: 22px;
    border: 2px solid rgba(28,120,226, 0.4); box-shadow: inset 0 2px 10px rgba(26,114,215, 0.1);
}
.cell {
    position: relative; width: 100%; aspect-ratio: 1; border: 0; border-radius: 16px;
    background: linear-gradient(145deg, #ffffff, #95c0f2); border-bottom: 5px solid #1a72d7;
    box-shadow: 0 6px 15px rgba(26,114,215, 0.2); display: flex; align-items: center; justify-content: center;
    cursor: pointer; overflow: hidden; padding: 0;
    transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.2s, border 0.2s;
}
.cell:not(:disabled):active { transform: scale(0.9) translateY(3px); border-bottom-width: 2px; }

.cell.revealed-safe {
    background: linear-gradient(135deg, #e0f2fe, #bae6fd) !important;
    border: 2px solid #38bdf8 !important; border-bottom: 2px solid #0284c7 !important;
    box-shadow: 0 4px 10px rgba(56,189,248, 0.3) !important;
    animation: popIn 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.cell.revealed-gold {
    background: linear-gradient(135deg, #95c0f2, #1c79e3) !important;
    border: 2px solid #2a81e4 !important; border-bottom: 2px solid #1869c6 !important;
    box-shadow: 0 0 18px rgba(28,121,227, 0.6) !important;
    animation: popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.cell.bomb {
    background: linear-gradient(145deg, #dc2626, #991b1b) !important;
    border-bottom: 5px solid #7f1d1d !important; box-shadow: 0 0 22px rgba(220,38,38, 0.6) !important;
    animation: popIn 0.2s ease-out;
}
@keyframes popIn {
    0% { transform: scale(0.5); opacity: 0; }
    100% { transform: scale(1); opacity: 1; }
}

/* ===== TOWER GAME SCREEN ===== */
.tower-content { padding: 16px; display: flex; flex-direction: column; gap: 16px; }
.tower-container {
    display: flex; flex-direction: column-reverse; gap: 8px;
    background: rgba(255,255,255, 0.6); padding: 14px; border-radius: 22px;
    border: 2px solid rgba(28,120,226, 0.4); box-shadow: inset 0 2px 10px rgba(26,114,215, 0.1);
}
.tower-row {
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
    background: rgba(255,255,255, 0.8); padding: 8px 12px; border-radius: 16px;
    border: 2px solid rgba(26,114,215, 0.2); opacity: 0.5; pointer-events: none;
    transition: opacity 0.2s, border-color 0.2s;
}
.tower-row.active-row { opacity: 1; pointer-events: auto; border-color: #1c79e3; box-shadow: 0 0 15px rgba(28,121,227, 0.3); }
.tower-row.passed-row { opacity: 0.8; }
.tower-cells { display: flex; gap: 8px; flex: 1; justify-content: center; }
.tower-cell {
    flex: 1; aspect-ratio: 1; max-width: 50px; border: 0; border-radius: 12px;
    background: linear-gradient(145deg, #ffffff, #95c0f2); border-bottom: 4px solid #1a72d7;
    box-shadow: 0 4px 10px rgba(26,114,215, 0.2); display: flex; align-items: center; justify-content: center;
    cursor: pointer; font-size: 16px; font-weight: 950; color: #05182d;
    transition: transform 0.15s, background 0.15s;
}
.tower-cell:not(:disabled):active { transform: scale(0.9); }
.tower-cell.safe { background: #dcfce7 !important; border-bottom-color: #16a34a !important; color: #16a34a !important; }
.tower-cell.bomb { background: #fee2e2 !important; border-bottom-color: #dc2626 !important; color: #dc2626 !important; }
.tower-mult { font-size: 13px; font-weight: 950; color: #1869c6; width: 48px; text-align: right; }

/* ===== DICE GAME ===== */
.dice-content { padding: 16px; display: flex; flex-direction: column; gap: 16px; }
.dice-result-wrapper {
    background: linear-gradient(145deg, #ffffff, #95c0f2);
    border: 3px solid rgba(26,114,215, 0.5);
    border-radius: 30px; padding: 30px 10px;
    box-shadow: 0 10px 25px rgba(26,114,215, 0.2);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
}
.dice-result-val {
    font-size: 56px; font-weight: 950; color: #05182d;
    text-shadow: 0 4px 15px rgba(0,0,0,0.1); line-height: 1;
    transition: color 0.3s;
}
.dice-result-sub { font-size: 14px; font-weight: 900; color: #19569c; margin-top: 8px; text-transform: uppercase; }

.dice-slider-wrap { position: relative; margin: 25px 0 15px; }
#dice-slider {
    -webkit-appearance: none; width: 100%; height: 16px; border-radius: 10px;
    background: linear-gradient(90deg, #16a34a 50%, #dc2626 50%);
    outline: none; box-shadow: inset 0 2px 5px rgba(0,0,0,0.2);
    margin: 0; cursor: pointer;
}
#dice-slider::-webkit-slider-thumb {
    -webkit-appearance: none; width: 28px; height: 28px;
    background: #ffffff; border: 4px solid #1c79e3; border-radius: 50%;
    box-shadow: 0 2px 6px rgba(0,0,0,0.3); transition: transform 0.1s;
}
#dice-slider::-webkit-slider-thumb:active { transform: scale(1.15); }

.dice-info-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px; }
.dice-info-box {
    background: rgba(255,255,255,0.7); border: 2px solid rgba(26,114,215, 0.3);
    border-radius: 16px; padding: 12px; text-align: center;
}
.dice-info-label { font-size: 11px; font-weight: 900; color: #0a2b51; text-transform: uppercase; }
.dice-info-value { font-size: 22px; font-weight: 950; color: #1869c6; margin-top: 4px; }

/* ===== ROULETTE GAME ===== */
.roulette-content { padding: 14px; display: flex; flex-direction: column; gap: 14px; }
.roulette-stage {
    position: relative; width: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center;
    background: rgba(255,255,255, 0.65); border: 2px solid rgba(28,120,226, 0.4);
    border-radius: 26px; padding: 16px 10px 18px; box-shadow: 0 10px 25px rgba(26,114,215, 0.18);
}
.roulette-wheel-wrapper {
    position: relative; width: 270px; height: 270px; display: flex; align-items: center; justify-content: center; margin-top: 6px;
}
.roulette-pointer {
    position: absolute; top: -10px; z-index: 25; width: 0; height: 0;
    border-left: 12px solid transparent; border-right: 12px solid transparent;
    border-top: 22px solid #1c79e3; filter: drop-shadow(0 3px 6px rgba(0,0,0,0.3));
}
#roulette-canvas {
    width: 270px; height: 270px; border-radius: 50%;
    box-shadow: 0 10px 30px rgba(0,0,0,0.25), inset 0 0 0 4px #ffffff;
    transition: transform 3.8s cubic-bezier(0.12, 0.8, 0.15, 1);
    will-change: transform;
}
.roulette-status-badge {
    margin-top: 14px; font-size: 17px; font-weight: 950; color: #05182d; text-align: center;
}

.roulette-nav-tabs {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px;
    background: rgba(255,255,255, 0.6); padding: 6px; border-radius: 18px;
    border: 2px solid rgba(26,114,215, 0.3);
}
.roulette-tab-btn {
    padding: 10px 4px; border: none; border-radius: 12px; background: transparent;
    color: #335d8c; font-size: 11px; font-weight: 950; text-transform: uppercase;
    transition: all 0.15s; text-align: center;
}
.roulette-tab-btn.active {
    background: linear-gradient(135deg, #1c79e3, #1b74da); color: #ffffff;
    box-shadow: 0 4px 12px rgba(27,116,218, 0.3);
}

.roulette-options-container { display: flex; flex-direction: column; gap: 10px; margin-top: 4px; }
.roulette-options-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
.roulette-opt-btn {
    padding: 16px 10px; border-radius: 18px; border: 3px solid transparent;
    background: rgba(255,255,255,0.85); display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 4px; transition: transform 0.12s, border-color 0.15s, box-shadow 0.15s;
}
.roulette-opt-btn:active { transform: scale(0.96); }
.roulette-opt-btn.selected {
    border-color: #1c79e3 !important;
    box-shadow: 0 0 0 2px rgba(28,121,227,.16), 0 8px 18px rgba(16,69,130,.18) !important;
}
/* У выбранной цветной ставки сохраняем цвет фона, чтобы белый текст не исчезал. */
.roulette-opt-btn.red-opt.selected { background: linear-gradient(135deg,#ef4444,#c91f32) !important; color:#ffffff !important; }
.roulette-opt-btn.black-opt.selected { background: linear-gradient(135deg,#273449,#101827) !important; color:#ffffff !important; }
.roulette-opt-btn.green-opt.selected { background: linear-gradient(135deg,#10b981,#047857) !important; color:#ffffff !important; }
.roulette-opt-btn.selected:not(.red-opt):not(.black-opt):not(.green-opt) {
    background: linear-gradient(145deg,#dceafa,#aacdf4) !important;
    color:#082240 !important;
}
.roulette-opt-btn.red-opt { background: linear-gradient(135deg, #ef4444, #dc2626); color: #ffffff; }
.roulette-opt-btn.black-opt { background: linear-gradient(135deg, #1e293b, #0f172a); color: #ffffff; }
.roulette-opt-btn.green-opt { background: linear-gradient(135deg, #10b981, #059669); color: #ffffff; }

.roulette-num-grid {
    display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; max-height: 180px; overflow-y: auto; padding: 2px;
}
.roulette-num-btn {
    aspect-ratio: 1; border-radius: 10px; border: 2px solid transparent; color: #ffffff;
    font-weight: 950; font-size: 13px; display: flex; align-items: center; justify-content: center;
}
.roulette-num-btn.red { background: #ef4444; }
.roulette-num-btn.black { background: #1e293b; }
.roulette-num-btn.green { background: #10b981; }
.roulette-num-btn.selected { border-color: #1c79e3 !important; box-shadow: 0 0 10px #1c79e3; transform: scale(1.08); }

/* ===== INPUTS & RANGES ===== */
label { font-size: 13px; font-weight: 900; color: #0a2b51; }
input[type="number"] {
    width: 100%; padding: 15px; margin: 8px 0 14px; border-radius: 15px;
    border: 2px solid rgba(26,114,215, 0.4); outline: none; background: #ffffff; color: #05182d;
    text-align: center; font-size: 22px; font-weight: 950; box-shadow: inset 0 2px 6px rgba(0,0,0,0.02);
}
.range-row { display: flex; justify-content: space-between; margin: 14px 0; color: #0a2b51; font-size: 14px; font-weight: 900; }
.range-row span:last-child { color: #1869c6; font-size: 16px; }
input[type="range"] { width: 100%; accent-color: #1c79e3; margin-bottom: 16px; height: 8px; background: #95c0f2; border-radius: 4px; }

/* ===== CASES & INVENTORY ===== */
.case-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 14px; }
.case-card {
    position: relative; min-height: 240px; overflow: hidden; padding: 14px; border-radius: 22px;
    border: 2px solid rgba(28,120,226, 0.4); background: rgba(255,255,255, 0.8);
    box-shadow: 0 12px 30px rgba(26,114,215, 0.15); transition: transform .18s; cursor: pointer;
}
.case-card:active { transform: scale(.975); }
.case-card-image { width: 100%; height: 130px; object-fit: contain; filter: drop-shadow(0 10px 20px rgba(26,114,215, 0.3)); }
.case-card-name { font-size: 15px; font-weight: 950; color: #05182d; margin-top: 6px; }
.case-card-price {
    display: inline-flex; margin-top: 8px; padding: 6px 10px; border-radius: 10px;
    background: rgba(22,163,74, 0.15); border: 1.5px solid rgba(22,163,74, 0.4);
    color: #16a34a; font-size: 12px; font-weight: 950;
}

/* CASE DETAIL */
.case-detail { display: none; }
.case-detail.active { display: block; }
.case-back {
    display: flex; align-items: center; gap: 8px; margin-bottom: 16px; padding: 0; border: 0;
    background: none; color: #1869c6; font-size: 15px; font-weight: 950;
}
.case-detail-card { padding: 20px; border-radius: 26px; background: rgba(255,255,255,0.9); border: 2px solid rgba(28,120,226,0.4); box-shadow: 0 15px 40px rgba(26,114,215,0.2); }
.case-detail-title { text-align: center; font-size: 27px; font-weight: 950; color: #05182d; }
.case-big-image { width: 100%; height: 250px; margin: 10px auto; object-fit: contain; filter: drop-shadow(0 15px 35px rgba(26,114,215,0.3)); }
.case-quantity-selector { display: flex; justify-content: center; gap: 8px; margin: 15px 0 10px; }
.qty-btn { width: 36px; height: 36px; border-radius: 10px; border: 2px solid rgba(28,120,226,0.5); background: #ffffff; color: #1869c6; font-weight: 950; }
.qty-btn.active { background: #1c79e3; color: #ffffff; border-color: #1c79e3; }

#roulettes-container { display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px; }
/* До начала открытия не показываем пустую ленту рулетки. */
#roulettes-container.case-reel-hidden { visibility: hidden; height: 0; min-height: 0; margin: 0; overflow: hidden; }
#roulettes-container:not(.case-reel-hidden) { visibility: visible; height: auto; margin-bottom: 14px; }
.roulette-wrap { height: 90px; overflow: hidden; border-radius: 18px; background: #ffffff; border: 2px solid rgba(28,120,226,0.5); position: relative; }
.roulette-strip { display: flex; gap: 9px; height: 100%; padding: 0 8px; width: max-content; }
.roulette-prize { flex: 0 0 80px; display: flex; flex-direction: column; align-items: center; justify-content: center; border-radius: 14px; background: #edf4fc; border: 2px solid rgba(28,120,226,0.3); }
.roulette-strip.spinning { transition: transform 6s cubic-bezier(0.15, 0.75, 0.05, 1); }
.roulette-marker { position: absolute; z-index: 5; top: 0; bottom: 0; left: 50%; width: 4px; transform: translateX(-50%); background: #1b74da; box-shadow: 0 0 10px #1b74da; }

.prizes-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 8px; margin-top: 15px; }
.prize-small { padding: 10px 4px; text-align: center; border-radius: 14px; background: #ffffff; border: 2px solid rgba(28,120,226,0.3); }
.prize-small img { width: 32px; height: 32px; object-fit: contain; margin: 0 auto; display: block; }
.prize-small-value { margin-top: 4px; color: #1869c6; font-size: 11px; font-weight: 950; }

.inventory-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-top: 14px; }
.inventory-item { background: #ffffff; border: 2px solid rgba(28,120,226,0.4); border-radius: 18px; padding: 14px; display: flex; flex-direction: column; align-items: center; text-align: center; }
.inventory-item img { width: 55px; height: 55px; object-fit: contain; filter: drop-shadow(0 4px 8px rgba(0,0,0,0.1)); }
.inventory-item-name { font-weight: 950; font-size: 13px; margin-top: 8px; color: #05182d; }
.inventory-item-price { color: #16a34a; font-weight: 950; font-size: 12px; margin-bottom: 8px; }

/* ===== MODALS ===== */
.deposit-overlay {
    position: fixed; inset: 0; z-index: 1000; display: none;
    align-items: flex-end; justify-content: center;
    background: rgba(5,24,45, 0.6); backdrop-filter: blur(4px);
}
.deposit-overlay.active { display: flex; }
.deposit-sheet {
    width: 100%; max-width: 560px; background: #ffffff;
    border-radius: 26px 26px 0 0; padding: 20px 18px calc(22px + env(safe-area-inset-bottom));
    animation: sheetUp .22s ease-out;
}
@keyframes sheetUp { from { transform: translateY(40px); opacity: 0; } to { transform: none; opacity: 1; } }
.deposit-head { display: flex; justify-content: space-between; font-size: 19px; font-weight: 950; color: #05182d; }
.deposit-close { width: 34px; height: 34px; border: 0; border-radius: 10px; background: #d1e4f9; font-weight: 950; color: #1869c6; }

/* ===== NAV ===== */
nav {
    position: fixed; z-index: 100; left: 0; right: 0; bottom: 0; display: flex;
    padding: 10px 6px calc(10px + env(safe-area-inset-bottom));
    background: rgba(193,218,247, 0.95); border-top: 2px solid rgba(28,120,226, 0.3);
    backdrop-filter: blur(18px);
}
nav button {
    flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 4px; border: 0; background: none; color: #19569c; font-size: 10px; font-weight: 950; transition: color .15s;
}
nav button.active { color: #1869c6; filter: drop-shadow(0 2px 6px rgba(24,105,198, 0.3)); }
.nav-icon { height: 26px; font-size: 22px; }

/* ===== UPGRADE: GIFT BETTING & LARGE AMOUNT FIELD ===== */
.upgrade-bet-input { width: 0 !important; min-width: 54px; flex: 1 1 0; min-height: 40px; text-align: center; font-size: 25px !important; line-height: 1; }
.upgrade-value-row { min-height: 40px; }
.upgrade-mode-switch { display:grid; grid-template-columns:1fr 1fr; gap:8px; padding:5px; border-radius:16px; background:rgba(255,255,255,.78); border:2px solid rgba(28,120,226,.32); }
.upgrade-mode-btn { min-height:43px; padding:9px 5px; border:0; border-radius:12px; background:transparent; color:#355780; font-size:12px; font-weight:950; }
.upgrade-mode-btn.active { color:#ffffff; background:linear-gradient(135deg,#38bdf8,#258fd8); box-shadow:0 5px 13px rgba(37,153,220,.22); }
.upgrade-gift-panel { padding:13px; border-radius:19px; background:rgba(255,255,255,.88); border:2px solid rgba(56,189,248,.3); box-shadow:0 6px 18px rgba(14,165,233,.08); }
.upgrade-gift-heading { color:#26364a; font-size:14px; font-weight:1000; }
.upgrade-gift-hint { margin-top:4px; color:#8294a4; font-size:11px; line-height:1.4; font-weight:750; }
.upgrade-gift-list { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:7px; margin-top:12px; }
.upgrade-gift-choice { min-width:0; padding:8px 4px; border:2px solid #dceef7; border-radius:13px; background:linear-gradient(145deg,#ffffff,#f0faff); color:#304256; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:4px; }
.upgrade-gift-choice.selected { border-color:#28aee8; background:linear-gradient(145deg,#eaf9ff,#d5f2ff); box-shadow:0 0 0 2px rgba(56,189,248,.13); }
.upgrade-gift-choice img { width:43px; height:43px; object-fit:contain; }
.upgrade-gift-choice-name { font-size:10px; font-weight:950; line-height:1.1; text-align:center; }
.upgrade-gift-choice-price { font-size:10px; color:#159edc; font-weight:950; }
.upgrade-gift-empty { grid-column:1/-1; padding:16px 8px; color:#8294a4; font-size:12px; text-align:center; font-weight:800; }
.upgrade-gift-target { display:flex; align-items:center; justify-content:center; gap:9px; margin-top:12px; min-height:55px; padding:9px; border-radius:13px; background:#eefaff; border:1px solid #c8eefe; color:#2d607c; font-size:12px; text-align:center; font-weight:900; }
.upgrade-gift-target img { width:42px; height:42px; object-fit:contain; }
.upgrade-gift-target strong { color:#108fc8; }
.upgrade-range-label { display:flex; justify-content:space-between; color:#668197; font-size:11px; font-weight:850; margin-bottom:8px; }
.upgrade-range-label b { color:#159edc; }
.upgrade-gift-lock-hint { margin-top:7px; color:#159edc; font-size:10px; text-align:center; font-weight:850; }
.upgrade-control-card.controls-locked { opacity:.72; }
@media (max-width:360px) {
  .upgrade-gift-list { gap:5px; }
  .upgrade-gift-choice img { width:36px; height:36px; }
  .upgrade-gift-choice-name,.upgrade-gift-choice-price { font-size:9px; }
  .upgrade-bet-input { font-size:26px !important; }
}

/* ===== UPGRADE GAME ===== */
.upgrade-content { padding: 16px; display: flex; flex-direction: column; gap: 13px; }
.upgrade-wheel-stage {
    position: relative; min-height: 270px; display: flex; align-items: center; justify-content: center;
    overflow: hidden; border-radius: 26px; padding: 20px 12px;
    background: radial-gradient(circle at 50% 44%, #ffffff 0%, #effaff 52%, #d9f2ff 100%);
    border: 2px solid rgba(56,189,248, .42);
    box-shadow: 0 10px 26px rgba(14,165,233, .14), inset 0 0 0 5px rgba(255,255,255,.55);
}
.upgrade-wheel-stage::before, .upgrade-wheel-stage::after {
    content: ""; position: absolute; border-radius: 50%; pointer-events: none;
    border: 1px solid rgba(56,189,248,.18);
}
.upgrade-wheel-stage::before { width: 285px; height: 285px; }
.upgrade-wheel-stage::after { width: 255px; height: 255px; }
.upgrade-wheel-wrap { position: relative; z-index: 2; width: 224px; height: 224px; flex: 0 0 224px; }
.upgrade-wheel-ring {
    position: absolute; inset: 0; border-radius: 50%;
    background: conic-gradient(from 0deg, #28b8f2 0%, #7cddff var(--upgrade-chance, 47%), #ffffff var(--upgrade-chance, 47%) 100%);
    border: 4px solid #ffffff;
    box-shadow: 0 8px 22px rgba(14,165,233,.22), inset 0 0 0 2px rgba(14,165,233,.18);
    transform: rotate(0deg);
}
.upgrade-wheel-ring::before {
    content: ""; position: absolute; inset: 5px; border-radius: 50%;
    background: repeating-conic-gradient(from 0deg, rgba(14,116,180,.28) 0deg 1deg, transparent 1deg 8deg);
    mask: radial-gradient(farthest-side, transparent calc(100% - 5px), #000000 calc(100% - 4px));
    -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 5px), #000000 calc(100% - 4px));
}
.upgrade-wheel-face {
    position: absolute; inset: 25px; border-radius: 50%; display: flex; flex-direction: column;
    align-items: center; justify-content: center; text-align: center; padding: 12px;
    background: radial-gradient(circle at 50% 25%, #ffffff 0%, #f1faff 72%, #e3f5ff 100%);
    border: 3px solid #ffffff; box-shadow: inset 0 0 0 1px rgba(56,189,248,.22), 0 4px 16px rgba(14,165,233,.12);
}
.upgrade-face-arrow { color: #159edc; font-size: 34px; font-weight: 1000; line-height: 1; text-shadow: 0 3px 0 rgba(14,165,233,.14); }
.upgrade-face-chance { color: #243247; font-size: 31px; font-weight: 1000; line-height: 1.05; margin-top: 3px; }
.upgrade-face-mult { color: #159edc; font-size: 13px; font-weight: 1000; margin-top: 4px; }
.upgrade-face-caption { color: #7b91a4; font-size: 8px; font-weight: 950; letter-spacing: 1.3px; margin-top: 4px; }
.upgrade-wheel-pointer {
    position: absolute; z-index: 5; top: -3px; left: 50%; transform: translateX(-50%);
    width: 0; height: 0; border-left: 9px solid transparent; border-right: 9px solid transparent;
    border-top: 17px solid #138fc8; filter: drop-shadow(0 2px 2px rgba(0,0,0,.18));
}
.upgrade-wheel-ring.spinning { will-change: transform; }
.upgrade-wheel-ring.won { box-shadow: 0 0 0 5px rgba(34,197,94,.18), 0 8px 25px rgba(34,197,94,.22); }
.upgrade-wheel-ring.lost { box-shadow: 0 0 0 5px rgba(239,68,68,.12), 0 8px 22px rgba(14,165,233,.18); }
.upgrade-controls-grid { display: grid; grid-template-columns: 1fr; gap: 10px; }
.upgrade-control-card {
    min-width: 0; padding: 11px; border-radius: 19px;
    background: rgba(255,255,255,.82); border: 2px solid rgba(28,120,226,.34);
    box-shadow: 0 6px 18px rgba(26,114,215,.10);
}
.upgrade-control-label { color: #335d8c; font-size: 11px; font-weight: 950; letter-spacing: 1.3px; text-transform: uppercase; margin-bottom: 7px; }
.upgrade-value-row { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
.upgrade-step-btn {
    width: 36px; height: 36px; flex: 0 0 36px; border-radius: 12px; border: 2px solid rgba(26,114,215,.25);
    background: linear-gradient(145deg,#ffffff,#ddebfa); color: #0a2b51; font-size: 21px; font-weight: 1000;
    box-shadow: 0 3px 8px rgba(26,114,215,.10);
}
.upgrade-step-btn:active, .upgrade-mini-btn:active { transform: scale(.94); }
.upgrade-bet-input {
    width: 100%; min-width: 0; padding: 4px 0; margin: 0; border: 0 !important; background: transparent !important;
    box-shadow: none !important; color: #26364a !important; font-size: 22px !important; font-weight: 1000 !important;
}
.upgrade-chance-number { min-width: 0; flex: 1; text-align: center; color: #26364a; font-size: 22px; font-weight: 1000; }
.upgrade-mini-actions { display: grid; grid-template-columns: repeat(3,1fr); gap: 6px; margin-top: 9px; }
.upgrade-mini-btn {
    min-width: 0; padding: 8px 3px; border-radius: 11px; border: 2px solid rgba(26,114,215,.25);
    background: linear-gradient(145deg,#ffffff,#dfecfb); color: #5b6472; font-size: 12px; font-weight: 1000;
    transition: transform .12s;
}
.upgrade-range-card {
    padding: 13px 15px; border-radius: 18px; background: rgba(255,255,255,.86);
    border: 2px solid rgba(56,189,248,.3); box-shadow: 0 6px 18px rgba(14,165,233,.08);
}
#upgrade-slider {
    width: 100%; height: 10px; margin: 3px 0 2px; appearance: none; -webkit-appearance: none;
    border-radius: 10px; background: linear-gradient(90deg,#37bdf2 47%,#e7f4fb 47%); outline: none; cursor: pointer;
}
#upgrade-slider::-webkit-slider-thumb {
    appearance: none; -webkit-appearance: none; width: 27px; height: 27px; border-radius: 50%;
    background: radial-gradient(circle at 35% 30%,#ffffff,#dff6ff 70%); border: 3px solid #38bdf8;
    box-shadow: 0 3px 9px rgba(14,165,233,.3);
}
#upgrade-slider::-moz-range-thumb {
    width: 21px; height: 21px; border-radius: 50%; background: #e8f8ff; border: 3px solid #38bdf8;
    box-shadow: 0 3px 9px rgba(14,165,233,.3);
}
.upgrade-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.upgrade-stat {
    padding: 12px 8px; border-radius: 17px; text-align: center; background: rgba(255,255,255,.84);
    border: 2px solid rgba(28,120,226,.30); box-shadow: 0 6px 18px rgba(26,114,215,.08);
}
.upgrade-stat-label { color: #335d8c; font-size: 10px; font-weight: 950; letter-spacing: 1.1px; text-transform: uppercase; }
.upgrade-stat-value { color: #26364a; font-size: 23px; font-weight: 1000; line-height: 1.2; margin-top: 2px; }
.upgrade-result { min-height: 18px; text-align: center; font-size: 13px; font-weight: 950; color: #52708a; }
.upgrade-result.win { color: #16a34a; }
.upgrade-result.lose { color: #e11d48; }
.upgrade-action { background: linear-gradient(135deg,#40c2f4,#248fe0) !important; box-shadow: 0 8px 22px rgba(37,153,220,.28) !important; }
.upgrade-action:disabled { opacity: .6; }
@media (max-width: 360px) {
    .upgrade-wheel-wrap { width: 205px; height: 205px; flex-basis: 205px; }
    .upgrade-wheel-stage { min-height: 245px; }
    .upgrade-control-card { padding: 9px; }
    .upgrade-step-btn { width: 32px; height: 34px; flex-basis: 32px; }
    .upgrade-bet-input, .upgrade-chance-number { font-size: 19px !important; }
}

#upgrade-bet.upgrade-bet-input {
    width: 0 !important; min-width: 0 !important; width: 100% !important; flex: 1 1 auto !important;
    min-height: 48px !important; padding: 2px 3px !important; margin: 0 !important;
    border: 0 !important; border-radius: 8px !important; background: transparent !important;
    box-shadow: none !important; color: #26364a !important; text-align: center !important;
    font-size: 30px !important; font-weight: 1000 !important; line-height: 1.1 !important;
}
#upgrade-stake-card .upgrade-value-row { min-width: 0; gap: 8px; }
#upgrade-stake-card .upgrade-step-btn { flex: 0 0 40px; width: 40px; height: 42px; }



/* ===== UPDATE: 3D ROULETTE + ANIMATED TOWER ===== */
.roulette-stage {
    perspective: 1100px;
    overflow: hidden;
    background: radial-gradient(circle at 50% 28%, #f3f8fd 0%, #bfd9f7 58%, #68a6ec 100%);
    border-color: rgba(22,99,186, .48);
    box-shadow: 0 14px 30px rgba(17,77,145, .2), inset 0 2px 0 rgba(255,255,255,.9);
}
.roulette-wheel-wrapper {
    width: 290px;
    height: 290px;
    margin-top: 8px;
    isolation: isolate;
    transform-style: preserve-3d;
    filter: drop-shadow(0 17px 13px rgba(7,34,64, .27));
}
.roulette-wheel-wrapper::before {
    content: "";
    position: absolute;
    z-index: 0;
    inset: -7px;
    border-radius: 50%;
    background: conic-gradient(from 20deg, #abcdf4, #1355a1, #96c1f2, #2073d2, #b6d3f5, #104887, #96c1f2);
    box-shadow: inset 0 3px 5px rgba(255,255,255,.9), inset 0 -7px 9px rgba(10,43,81,.46), 0 0 0 3px #cde1f8;
}
.roulette-wheel-wrapper::after {
    content: "";
    position: absolute;
    z-index: 2;
    inset: 3px;
    border-radius: 50%;
    border: 2px solid rgba(198,221,248,.72);
    box-shadow: inset 0 0 0 2px rgba(9,41,78,.2);
    pointer-events: none;
}
#roulette-canvas {
    position: relative;
    z-index: 1;
    display: block;
    margin: 10px;
    width: 270px;
    height: 270px;
    border: 6px solid #2a7ad5;
    border-radius: 50%;
    box-shadow: inset 0 5px 8px rgba(255,255,255,.22), inset 0 -8px 12px rgba(0,0,0,.24), 0 7px 0 #0e3e75, 0 12px 20px rgba(5,23,44,.25);
    transition: transform 5.25s cubic-bezier(.13,.76,.12,1);
    transform: translateZ(12px) rotate(0deg);
    will-change: transform;
}
.roulette-pointer {
    top: -2px;
    z-index: 30;
    border-left-width: 13px;
    border-right-width: 13px;
    border-top-width: 25px;
    border-top-color: #4490e7;
    filter: drop-shadow(0 3px 2px rgba(8,36,67,.55));
}
.roulette-opt-btn { box-shadow: 0 7px 0 rgba(16,69,130,.13), 0 10px 18px rgba(15,64,121,.09); transform: translateZ(0); }
.roulette-opt-btn.selected { transform: translateY(-2px); box-shadow: 0 8px 0 rgba(16,69,130,.12), 0 0 0 2px rgba(28,121,227,.14), 0 12px 20px rgba(15,64,121,.15) !important; }
.roulette-num-btn { box-shadow: inset 0 2px 0 rgba(255,255,255,.18), 0 3px 0 rgba(0,0,0,.16); }
.roulette-num-btn.selected { transform: translateY(-2px) scale(1.06); }
.roulette-odds-info {
    padding: 11px 13px;
    border-radius: 14px;
    background: linear-gradient(145deg, rgba(255,255,255,.94), rgba(219,233,250,.95));
    border: 1.5px solid rgba(35,119,217,.32);
    color: #2b4e77;
    font-size: 11px;
    font-weight: 850;
    line-height: 1.45;
    text-align: center;
    box-shadow: inset 0 1px 0 #ffffff, 0 5px 13px rgba(18,80,150,.08);
}
.roulette-odds-info strong { color: #125198; font-size: 13px; }

.tower-content { background: radial-gradient(ellipse at 50% 0%, rgba(255,255,255,.4), transparent 65%); }
.tower-hero {
    display: flex;
    align-items: center;
    gap: 11px;
    margin: 2px 0 13px;
    padding: 12px 13px;
    border-radius: 17px;
    background: linear-gradient(135deg, #dceafa, #96c1f2 58%, #6da8ec);
    border: 1.5px solid rgba(25,108,202,.35);
    box-shadow: 0 7px 17px rgba(19,85,161,.12), inset 0 1px 0 #ffffff;
}
.tower-hero-badge {
    width: 43px; height: 43px; flex: 0 0 43px;
    display: grid; place-items: center;
    border-radius: 13px;
    font-size: 25px;
    background: linear-gradient(145deg, #ffffff, #579cea);
    box-shadow: inset 0 2px 3px rgba(255,255,255,.95), 0 4px 0 #206cc5, 0 7px 11px rgba(14,62,116,.15);
}
.tower-hero strong { display:block; color:#0e3d72; font-size:13px; font-weight:1000; letter-spacing:.5px; }
.tower-hero span { display:block; color:#396598; font-size:10px; font-weight:800; margin-top:3px; }
.tower-progress { display:grid; grid-template-columns:repeat(5,1fr); gap:7px; margin:0 0 12px; }
.tower-step {
    height:8px; border-radius:20px;
    background:linear-gradient(180deg,#b1d1f5,#9cbee5);
    box-shadow:inset 0 1px 2px rgba(16,57,105,.14);
    transition:background .25s, box-shadow .25s, transform .25s;
}
.tower-step.current { background:linear-gradient(90deg,#2a81e4,#1c79e3); box-shadow:0 0 12px rgba(28,121,227,.65); transform:scaleY(1.35); }
.tower-step.passed { background:linear-gradient(90deg,#86efac,#16a34a); box-shadow:0 0 9px rgba(22,163,74,.35); }
.tower-container {
    gap: 9px;
    padding: 14px 10px;
    border: 2px solid rgba(31,105,191,.42);
    background: radial-gradient(ellipse at 50% 0%, #deebfa 0%, #b0d0f5 55%, #8bb8ed 100%);
    box-shadow: inset 0 5px 13px rgba(18,81,153,.12), 0 10px 18px rgba(14,63,120,.1);
    perspective: 850px;
}
.tower-row {
    min-height: 66px;
    padding: 8px 9px;
    border-radius: 15px;
    background: linear-gradient(145deg, #f2f7fd 0%, #b2d1f5 100%);
    border: 1.5px solid rgba(37,100,174,.27);
    border-bottom: 4px solid #4381c8;
    box-shadow: 0 4px 0 rgba(15,64,121,.1), inset 0 1px 0 #ffffff;
    transform: rotateX(2deg);
}
.tower-row.active-row {
    border-color: #207be2;
    border-bottom-color: #165fb3;
    background: linear-gradient(145deg, #ddebfa, #b3d2f5);
    box-shadow: 0 0 0 2px rgba(28,121,227,.13), 0 8px 17px rgba(21,92,174,.2), inset 0 1px 0 #ffffff;
    transform: translateZ(7px) scale(1.015);
}
.tower-row.passed-row { opacity:1; background:linear-gradient(145deg,#f0fff1,#d9f5d7); border-color:#8bcf91; border-bottom-color:#439951; }
.tower-floor-tag { width:39px; flex:0 0 39px; color:#275c9a; font-size:9px; font-weight:1000; text-align:center; line-height:1.15; }
.tower-floor-tag small { display:block; font-size:8px; color:#6489b3; margin-top:3px; }
.tower-cells { gap:7px; }
.tower-cell {
    position:relative;
    max-width:54px;
    border-radius:12px;
    border:1px solid rgba(255,255,255,.9);
    border-bottom:5px solid #2369ba;
    background:linear-gradient(145deg,#f3f8fd 0%,#a5c9f3 58%,#4f97e9 100%);
    box-shadow:inset 0 2px 0 rgba(255,255,255,.95), inset 0 -3px 5px rgba(16,70,132,.12), 0 5px 0 rgba(16,70,132,.13), 0 8px 12px rgba(17,71,133,.12);
    overflow:visible;
    transform:translateY(0) translateZ(0);
}
.tower-cell::before {
    content:""; position:absolute; left:7px; right:7px; top:5px; height:3px; border-radius:8px;
    background:rgba(255,255,255,.8); pointer-events:none;
}
.tower-cell:not(:disabled):hover { transform:translateY(-3px) rotateX(5deg); filter:brightness(1.04); }
.tower-cell:not(:disabled):active { transform:translateY(3px) scale(.94); border-bottom-width:2px; }
.tower-cell-question { color:#155daf; font-size:22px; line-height:1; font-weight:1000; text-shadow:0 2px 0 rgba(255,255,255,.8); }
.tower-cell.reveal-safe {
    background:radial-gradient(circle at 50% 20%,#e9f2fc 0%,#a5c9f3 55%,#559bea 100%) !important;
    border:1.5px solid #b9d5f6 !important; border-bottom:5px solid #1766c0 !important;
    box-shadow:0 0 0 2px rgba(28,121,227,.15),0 0 23px rgba(63,141,231,.58),0 6px 0 rgba(16,70,131,.12) !important;
    animation:towerSafeReveal .52s cubic-bezier(.2,1.5,.4,1) both;
}
.tower-cell.reveal-bomb {
    background:radial-gradient(circle at 50% 20%,#ebf3fc 0%,#fecaca 54%,#ef4444 100%) !important;
    border:1.5px solid #dae9fa !important; border-bottom:5px solid #a91f1f !important;
    box-shadow:0 0 18px rgba(220,38,38,.3),0 6px 0 rgba(110,25,25,.12) !important;
    animation:towerBombReveal .42s cubic-bezier(.2,1.3,.4,1) both;
}
.tower-cell.picked { z-index:2; transform:translateY(-5px) scale(1.08); }
.tower-cell-art { display:grid; place-items:center; width:100%; height:100%; min-height:30px; pointer-events:none; }
.tower-cell-art svg { display:block; width:38px; height:38px; overflow:visible; filter:drop-shadow(0 4px 4px rgba(11,51,97,.25)); }
.tower-cell.reveal-bomb .tower-cell-art svg { filter:drop-shadow(0 4px 4px rgba(120,0,0,.28)); }
@keyframes towerSafeReveal { 0% { opacity:0; transform:rotateY(90deg) scale(.55); } 65% { transform:rotateY(-8deg) scale(1.12); } 100% { opacity:1; transform:rotateY(0) scale(1); } }
@keyframes towerBombReveal { 0% { opacity:0; transform:rotateX(80deg) scale(.5); } 65% { transform:rotateX(-10deg) scale(1.12); } 100% { opacity:1; transform:rotateX(0) scale(1); } }
.tower-mult { width:48px; padding:6px 4px; border-radius:9px; color:#124f94; background:linear-gradient(145deg,#dfecfb,#8dbcf1); border:1px solid rgba(25,96,177,.2); box-shadow:inset 0 1px 0 #ffffff; }
.prize-small-name { margin-top:4px; color:#1f4c80; font-size:9px; font-weight:900; line-height:1.15; overflow-wrap:anywhere; }
@media (max-width:360px) {
    .roulette-wheel-wrapper { width:270px; height:270px; }
    #roulette-canvas { width:250px; height:250px; }
    .tower-row { padding:7px 6px; gap:6px; }
    .tower-cell-art svg { width:33px; height:33px; }
}



/* ===== FINAL POLISH: CLOUD BRAND, FIXED POINTER, 3D CASES ===== */
.logo-icon {
    width: 48px;
    height: 44px;
    flex: 0 0 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: visible;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    font-size: initial;
    perspective: 180px;
    animation: logoCloudFloat 3.4s ease-in-out infinite;
}
.logo-cloud-art {
    display: block;
    width: 53px;
    height: 47px;
    overflow: visible;
    filter: drop-shadow(0 5px 3px rgba(38,117,177, .25)) drop-shadow(0 2px 7px rgba(28,121,227, .22));
    transform-style: preserve-3d;
}
@keyframes logoCloudFloat {
    0%,100% { transform: translateY(0) rotate(-2deg); }
    50% { transform: translateY(-3px) rotate(2deg); }
}

/* Стрелка закреплена по центру; вращается только колесо. */
.roulette-pointer {
    position: absolute !important;
    left: 50% !important;
    top: -2px !important;
    transform: translateX(-50%) !important;
    transform-origin: 50% 0 !important;
    animation: none !important;
    transition: none !important;
    z-index: 40 !important;
    border-left: 13px solid transparent !important;
    border-right: 13px solid transparent !important;
    border-top: 25px solid #4490e7 !important;
    filter: drop-shadow(0 3px 2px rgba(8,36,67,.55)) drop-shadow(0 0 4px rgba(255,255,255,.65));
    pointer-events: none;
}
.roulette-stage.spinning .roulette-pointer {
    animation: none !important;
    transform: translateX(-50%) !important;
}

/* Объёмная подача карточек и открытия кейсов. */
.case-card {
    transform-style: preserve-3d;
    perspective: 900px;
    box-shadow: 0 13px 22px rgba(18,79,149, .16), inset 0 1px 0 rgba(255,255,255,.95);
}
.case-card::before {
    content: "";
    position: absolute;
    z-index: 2;
    top: -55%;
    left: -75%;
    width: 55%;
    height: 210%;
    pointer-events: none;
    opacity: 0;
    transform: rotate(24deg) translateX(-40%);
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.72), transparent);
}
.case-card:hover::before { opacity: 1; animation: caseCardShine .85s ease-out; }
.case-card-image {
    position: relative;
    z-index: 1;
    transform: translateZ(18px);
    animation: caseImageFloat 3.2s ease-in-out infinite;
}
.case-card-name, .case-card-price { position: relative; z-index: 3; transform: translateZ(10px); }
@keyframes caseCardShine {
    from { transform: rotate(24deg) translateX(-40%); }
    to { transform: rotate(24deg) translateX(390%); }
}
@keyframes caseImageFloat {
    0%,100% { transform: translateY(0) translateZ(18px) rotate(-1deg); }
    50% { transform: translateY(-5px) translateZ(24px) rotate(1deg); }
}
.case-detail-card {
    position: relative;
    overflow: hidden;
    transform-style: preserve-3d;
    perspective: 1100px;
    animation: caseDetailEnter .48s cubic-bezier(.2,.85,.25,1) both;
}
.case-detail-card::before {
    content: "";
    position: absolute;
    z-index: 0;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    background: radial-gradient(circle at 50% 12%, rgba(109,168,236,.22), transparent 42%);
}
.case-detail-card > * { position: relative; z-index: 1; }
@keyframes caseDetailEnter {
    0% { opacity: 0; transform: perspective(1100px) rotateX(9deg) translateY(12px) scale(.97); }
    100% { opacity: 1; transform: perspective(1100px) rotateX(0) translateY(0) scale(1); }
}
.case-big-image {
    transform-style: preserve-3d;
    transform: translateZ(25px);
    animation: casePrizeFloat 3.4s ease-in-out infinite;
}
@keyframes casePrizeFloat {
    0%,100% { transform: translateY(0) translateZ(25px) rotateY(-2deg) scale(1); }
    50% { transform: translateY(-7px) translateZ(36px) rotateY(2deg) scale(1.025); }
}
.case-detail-card.opening {
    border-color: rgba(28,121,227,.85);
    box-shadow: 0 18px 45px rgba(26,114,215,.3), inset 0 0 0 2px rgba(255,255,255,.55);
}
.case-detail-card.opening .case-big-image {
    animation: caseChestShake .42s ease-in-out infinite alternate;
    filter: drop-shadow(0 18px 28px rgba(28,121,227,.45));
}
@keyframes caseChestShake {
    from { transform: translateY(0) translateZ(30px) rotateY(-4deg) rotateZ(-1deg) scale(1); }
    to { transform: translateY(-5px) translateZ(45px) rotateY(4deg) rotateZ(1deg) scale(1.045); }
}
.case-detail-card.opening .roulette-wrap {
    border-color: #1c79e3;
    box-shadow: 0 0 0 2px rgba(28,121,227,.14), 0 0 22px rgba(28,121,227,.32), inset 0 1px 0 #ffffff;
    animation: caseReelGlow .7s ease-in-out infinite alternate;
}
@keyframes caseReelGlow {
    from { box-shadow: 0 0 8px rgba(28,121,227,.16), inset 0 1px 0 #ffffff; }
    to { box-shadow: 0 0 24px rgba(28,121,227,.42), inset 0 1px 0 #ffffff; }
}
.roulette-prize {
    box-shadow: inset 0 1px 0 rgba(255,255,255,.95), 0 5px 9px rgba(17,73,137,.12);
    transform: perspective(600px) translateZ(8px);
}
@media (prefers-reduced-motion: reduce) {
    .logo-icon, .case-card-image, .case-big-image, .case-detail-card,
    .case-detail-card.opening .roulette-wrap { animation: none !important; }
}



/* ===== CASES PREMIUM 3D POLISH + ROULETTE SELECTION FIX ===== */
.case-grid { gap:16px; }
.case-card {
    border:2px solid rgba(134,183,240,.95);
    background:linear-gradient(150deg,#f7fafe 0%,#cadff8 48%,#75adee 100%);
    box-shadow:0 5px 0 #3a82d4, 0 13px 26px rgba(14,63,118,.19), inset 0 2px 0 #ffffff;
    transform:translateZ(0);
}
.case-card:active { transform:translateY(4px) scale(.985); box-shadow:0 1px 0 #3a82d4, 0 5px 12px rgba(14,63,118,.16); }
.case-card-image { filter:drop-shadow(0 13px 10px rgba(12,53,100,.28)); }
.case-card-price { background:linear-gradient(135deg,#d9ffe2,#a7f3bd); border-color:#6bc987; color:#087b38; box-shadow:inset 0 1px 0 #ffffff; }
.case-detail-card {
    background:radial-gradient(ellipse at 50% 0%,#f6f9fd 0%,#d6e6f9 52%,#9fc6f3 100%);
    border:2px solid #61a1eb;
    box-shadow:0 7px 0 #3b82d4,0 19px 42px rgba(13,60,113,.22),inset 0 2px 0 #ffffff;
}
#roulettes-container { perspective:1200px; gap:12px; }
.roulette-wrap {
    height:102px;
    border:3px solid #4992e5;
    border-radius:20px;
    overflow:hidden;
    position:relative;
    isolation:isolate;
    background:linear-gradient(180deg,#f8fbfe 0%,#dbe9fa 46%,#a6caf4 100%);
    box-shadow:inset 0 5px 12px rgba(15,65,122,.12),inset 0 -5px 10px rgba(15,65,122,.08),0 7px 0 #2d75c9,0 12px 20px rgba(13,56,105,.16);
    transform:rotateX(2deg) translateZ(0);
}
.roulette-wrap::before,.roulette-wrap::after {
    content:"";position:absolute;left:0;right:0;height:13px;z-index:4;pointer-events:none;
}
.roulette-wrap::before { top:0;background:linear-gradient(180deg,rgba(255,255,255,.78),transparent); }
.roulette-wrap::after { bottom:0;background:linear-gradient(0deg,rgba(20,89,168,.12),transparent); }
.roulette-strip { gap:9px; padding:0 8px; align-items:center; transform-style:preserve-3d; }
.roulette-prize {
    flex:0 0 80px;
    height:82px;
    border-radius:15px;
    border:1.5px solid rgba(69,139,219,.52);
    background:linear-gradient(145deg,#f9fbfe 0%,#d0e3f9 57%,#8ebcf1 100%);
    box-shadow:inset 0 2px 0 rgba(255,255,255,.98),inset 0 -4px 7px rgba(19,82,155,.1),0 5px 0 #4c89cf,0 8px 11px rgba(13,56,105,.14);
    transform:perspective(650px) rotateX(5deg) translateZ(8px);
    transition:filter .2s,transform .2s;
}
.roulette-prize img { width:43px !important;height:43px !important;object-fit:contain;filter:drop-shadow(0 4px 4px rgba(10,45,86,.22)); }
.roulette-prize .prize-small-name { max-width:72px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:9px;font-weight:950;color:#0c3769; }
.roulette-marker {
    left:50%;width:5px;top:0;bottom:0;z-index:8;
    background:linear-gradient(90deg,#13539c,#1c78e2,#aecff5,#1868c3);
    box-shadow:0 0 0 1px rgba(255,255,255,.85),0 0 13px rgba(28,121,227,.8);
}
.roulette-marker::before {
    content:"";position:absolute;top:0;left:50%;transform:translateX(-50%);
    width:0;height:0;border-left:10px solid transparent;border-right:10px solid transparent;
    border-top:15px solid #1a70d2;filter:drop-shadow(0 2px 2px rgba(10,45,84,.35));
}
#case-button {
    position:relative;overflow:hidden;
    border:1px solid rgba(255,255,255,.7);
    border-bottom:6px solid #1660b5;
    background:linear-gradient(180deg,#7bb1ee 0%,#2f84e5 48%,#1b76df 100%);
    box-shadow:inset 0 2px 0 rgba(255,255,255,.85),0 8px 18px rgba(20,86,161,.25);
    text-shadow:0 1px 1px rgba(14,60,113,.24);
    transition:transform .14s,filter .2s,box-shadow .2s;
}
#case-button::after {
    content:"";position:absolute;left:-45%;top:-80%;width:35%;height:260%;
    transform:rotate(25deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.48),transparent);
    animation:caseButtonShine 3.2s ease-in-out infinite;
}
#case-button:active { transform:translateY(4px) scale(.99);border-bottom-width:2px;filter:brightness(1.04); }
#case-button:disabled::after { animation:none; }
@keyframes caseButtonShine { 0%,55% { left:-45%; } 100% { left:125%; } }
.case-detail-card.opening #case-button { animation:caseButtonPulse .55s ease-in-out infinite alternate; }
@keyframes caseButtonPulse { from { filter:saturate(1);box-shadow:inset 0 2px 0 #ffffff,0 7px 16px rgba(20,86,161,.2); } to { filter:saturate(1.25) brightness(1.06);box-shadow:inset 0 2px 0 #ffffff,0 0 23px rgba(45,131,229,.65); } }
.prize-small { background:linear-gradient(145deg,#fbfcfe,#cadff8);box-shadow:inset 0 2px 0 #ffffff,0 4px 0 #71a5e1,0 7px 12px rgba(14,64,121,.09); }
.prize-small img { filter:drop-shadow(0 4px 4px rgba(12,52,98,.2)); }
@media (prefers-reduced-motion: reduce) {
    #case-button::after { animation:none !important; }
    .case-detail-card.opening #case-button { animation:none !important; }
}



/* =====================================================
   TUCHA GAMES — DARK GOLD THEME
   Только оформление: игровая логика и API не изменены.
   ===================================================== */
html, body {
    background: #5f9ee7 !important;
    color: #082648 !important;
}
body {
    background:
        radial-gradient(ellipse at 50% -12%, rgba(207,227,249,.72) 0%, transparent 48%),
        linear-gradient(180deg, #77afee 0%, #599be6 52%, #4a8edc 100%) !important;
}
body::before {
    background: radial-gradient(circle, rgba(223,236,251,.42), transparent 70%) !important;
}
header {
    background: rgba(78,146,224, .91) !important;
    border-bottom-color: rgba(16,72,135, .22) !important;
    box-shadow: 0 5px 18px rgba(12,53,99, .08);
}
.logo { color: #0a2b50 !important; }
.logo-text small { color: #124e92 !important; }
.balance {
    background: linear-gradient(145deg, #e2eefb, #b3d2f5) !important;
    border-color: rgba(19,82,155, .35) !important;
    color: #0a2b50 !important;
    box-shadow: 0 4px 12px rgba(12,53,99, .13) !important;
}
.balance-icon { color: #165fb2 !important; }

.panel,
.roulette-stage,
.roulette-nav-tabs,
.upgrade-control-card,
.upgrade-mode-switch,
.dice-info-box {
    background-color: rgba(207,227,249, .88) !important;
    border-color: rgba(18,81,152, .27) !important;
    box-shadow: 0 9px 24px rgba(12,54,101, .12) !important;
}
.game-screen {
    background:
        radial-gradient(ellipse at 50% 0%, rgba(215,231,250,.55), transparent 48%),
        linear-gradient(180deg, #5e9fe9 0%, #5193df 100%) !important;
}
.game-top-bar {
    background: rgba(83,149,225, .94) !important;
    border-bottom-color: rgba(15,68,129, .2) !important;
}
.game-back-btn { color: #0b2e57 !important; }

.games-header,
.crash-players-status,
.case-card-name,
.case-detail-title { color: #082648 !important; }
.game-card {
    background: linear-gradient(145deg, #e2eefb, #a0c6f1) !important;
    border-color: rgba(223,236,251, .9) !important;
    box-shadow: 0 9px 22px rgba(12,53,99, .18) !important;
}
.primary:not(.green):not(.red) {
    background: linear-gradient(135deg, #2076d9 0%, #1661b6 100%) !important;
    box-shadow: 0 7px 19px rgba(13,58,109, .25) !important;
}
.primary.gold {
    background: linear-gradient(135deg, #4792e8, #1868c3) !important;
}
.btn-crash-blue {
    background: linear-gradient(180deg, #3e8de7, #1661b6) !important;
    box-shadow: 0 8px 22px rgba(13,58,109, .28) !important;
}
.crash-players-status {
    background: rgba(215,231,250, .62) !important;
}
.mines-content .grid,
.tower-container {
    background: rgba(207,227,249, .72) !important;
    border-color: rgba(18,79,148, .28) !important;
    box-shadow: inset 0 2px 10px rgba(12,55,105, .08) !important;
}
.cell:not(.revealed-safe):not(.revealed-gold):not(.bomb),
.tower-cell:not(.safe):not(.bomb) {
    background: linear-gradient(145deg, #e9f2fc, #8fbcf0) !important;
    border-bottom-color: #1e68bc !important;
    box-shadow: 0 5px 12px rgba(13,56,106, .16) !important;
}
.tower-row {
    background: rgba(225,237,251, .9) !important;
    border-color: rgba(18,79,148, .2) !important;
}
.dice-result-wrapper {
    background: linear-gradient(145deg, #eaf2fc, #8fbcf0) !important;
    border-color: rgba(18,79,148, .38) !important;
    box-shadow: 0 9px 22px rgba(12,53,99, .14) !important;
}
.dice-result-val { color: #082648 !important; }
.roulette-stage {
    background: linear-gradient(145deg, rgba(225,237,251,.96), rgba(157,196,241,.92)) !important;
}
.roulette-nav-tabs {
    background: rgba(207,227,249, .86) !important;
}
.roulette-tab-btn { color: #1c4b82 !important; }
.roulette-tab-btn.active {
    background: linear-gradient(135deg, #2076d9, #1661b6) !important;
}
.roulette-opt-btn:not(.red-opt):not(.black-opt):not(.green-opt) {
    background: linear-gradient(145deg, #eaf2fc, #aecdf0) !important;
    color: #0c2c51 !important;
}
label, .range-row, .dice-info-label { color: #1a4372 !important; }
input[type="number"] {
    background: #e6f0fb !important;
    color: #082648 !important;
    border-color: rgba(18,79,148, .35) !important;
    box-shadow: inset 0 2px 6px rgba(10,45,85, .06) !important;
}
input[type="range"] { accent-color: #165fb3 !important; }
.case-card {
    border-color: rgba(34,109,194, .48) !important;
    background: linear-gradient(150deg, #e2eefb 0%, #afd0f5 52%, #72a9e8 100%) !important;
    box-shadow: 0 5px 0 #2b6fbd, 0 13px 25px rgba(10,46,88, .17), inset 0 2px 0 #eaf2fc !important;
}
.case-detail-card {
    background: radial-gradient(ellipse at 50% 0%, #eaf2fc 0%, #b1d1f5 55%, #82b2e9 100%) !important;
    border-color: #4588d4 !important;
    box-shadow: 0 7px 0 #256ab9, 0 18px 38px rgba(10,46,88, .2), inset 0 2px 0 #eaf2fc !important;
}
.case-back { color: #124e92 !important; }
.upgrade-control-card,
.upgrade-gift-panel,
.upgrade-range-card {
    background: rgba(225,237,251, .92) !important;
    border-color: rgba(28,88,157, .28) !important;
    box-shadow: 0 6px 18px rgba(12,53,99, .1) !important;
}
.upgrade-control-label { color: #1a4c86 !important; }
.upgrade-step-btn,
.upgrade-mini-btn {
    background: linear-gradient(145deg, #eaf2fc, #a7c9f0) !important;
    border-color: rgba(28,88,157, .28) !important;
    color: #103763 !important;
}
.upgrade-bet-input,
.upgrade-chance-number { color: #082648 !important; }
.upgrade-gift-heading { color: #273648 !important; }



/* =====================================================
   DARKER GOLD + STRONGER 3D DEPTH — VISUAL ONLY
   ===================================================== */
html, body { background:#2d6eb9 !important; }
body {
  background:
    radial-gradient(ellipse at 50% -12%, rgba(162,200,243,.48) 0%, transparent 43%),
    radial-gradient(ellipse at 50% 45%, rgba(120,175,238,.18), transparent 68%),
    linear-gradient(180deg,#4b8cd6 0%,#367ac9 48%,#2564ad 100%) !important;
  color:#071e38 !important;
}
header,.game-top-bar {
  background:linear-gradient(180deg,rgba(57,127,207,.98),rgba(31,95,169,.97)) !important;
  border-bottom:1px solid rgba(157,197,242,.45) !important;
  box-shadow:0 5px 0 rgba(13,58,110,.18),0 11px 24px rgba(8,37,70,.22),inset 0 1px 0 rgba(192,218,247,.55) !important;
}
.panel,.roulette-stage,.roulette-nav-tabs,.upgrade-control-card,.upgrade-mode-switch,.dice-info-box {
  background:linear-gradient(145deg,rgba(197,220,247,.97),rgba(119,171,231,.96)) !important;
  border:1px solid rgba(17,74,139,.35) !important;
  box-shadow:0 4px 0 rgba(25,80,143,.34),0 12px 25px rgba(8,37,71,.2),inset 0 2px 0 rgba(232,241,252,.82),inset 0 -2px 5px rgba(16,72,137,.1) !important;
}
.game-screen {
  background:radial-gradient(ellipse at 50% 0%,rgba(169,204,244,.34),transparent 46%),linear-gradient(180deg,#4687d1 0%,#2e70bc 100%) !important;
}
.game-card {
  background:linear-gradient(145deg,#cee2f9 0%,#8ebbf0 58%,#5e98db 100%) !important;
  border:1px solid rgba(197,220,247,.95) !important;
  box-shadow:0 4px 0 #2462a9,0 10px 0 rgba(14,61,114,.12),0 17px 25px rgba(7,32,61,.24),inset 0 2px 0 #e7f1fc,inset 0 -3px 8px rgba(15,67,127,.12) !important;
  transform:translateY(0); transition:transform .18s ease,box-shadow .18s ease,filter .18s ease;
}
.game-card:active { transform:translateY(5px) scale(.985) !important;box-shadow:0 1px 0 #2462a9,0 5px 10px rgba(7,32,61,.2),inset 0 2px 0 #e7f1fc !important; }
.primary:not(.green):not(.red),.btn-crash-blue,.roulette-tab-btn.active {
  background:linear-gradient(180deg,#67a5ec 0%,#2d7dd9 48%,#1459a7 100%) !important;
  border:1px solid rgba(182,211,245,.72) !important;
  box-shadow:0 4px 0 #0f437f,0 8px 15px rgba(9,38,72,.28),inset 0 2px 0 rgba(215,231,250,.7),inset 0 -3px 5px rgba(11,49,93,.22) !important;
  text-shadow:0 1px 1px rgba(9,41,77,.2);
  transition:transform .14s ease,filter .14s ease,box-shadow .14s ease;
}
.primary:not(.green):not(.red):active,.btn-crash-blue:active {
  transform:translateY(4px) !important;
  box-shadow:0 0 0 #0f437f,0 3px 7px rgba(9,38,72,.22),inset 0 2px 4px rgba(11,49,93,.2) !important;
}
.primary.gold { background:linear-gradient(180deg,#96c1f2,#2f81df 52%,#1459a7) !important; }
.balance {
  background:linear-gradient(145deg,#d9e8fa,#79ace7) !important;
  border-color:#2b6fbd !important;
  box-shadow:0 3px 0 #1f5fa8,0 7px 13px rgba(7,33,63,.2),inset 0 2px 0 #ffffff !important;
}
.mines-content .grid,.tower-container {
  background:linear-gradient(145deg,rgba(31,91,160,.28),rgba(167,203,244,.38)) !important;
  border:1px solid rgba(14,63,120,.32) !important;
  box-shadow:inset 0 5px 14px rgba(8,36,68,.2),0 3px 0 rgba(174,207,245,.35) !important;
}
.cell:not(.revealed-safe):not(.revealed-gold):not(.bomb),.tower-cell:not(.safe):not(.bomb) {
  background:linear-gradient(145deg,#d4e5f9 0%,#7cafe9 58%,#4381c8 100%) !important;
  border:1px solid rgba(209,228,249,.9) !important;
  border-bottom:4px solid #1e599d !important;
  box-shadow:0 4px 0 rgba(13,59,112,.38),0 7px 12px rgba(7,33,63,.18),inset 0 2px 0 #ebf3fc,inset 0 -3px 6px rgba(13,58,110,.12) !important;
}
.dice-result-wrapper,.roulette-opt-btn:not(.red-opt):not(.black-opt):not(.green-opt) {
  box-shadow:0 4px 0 rgba(17,71,133,.32),0 9px 17px rgba(7,33,62,.17),inset 0 2px 0 #eaf2fc !important;
}
.case-card,.case-detail-card {
  box-shadow:0 5px 0 #1a5395,0 13px 25px rgba(7,34,64,.27),inset 0 2px 0 #eaf2fc,inset 0 -4px 9px rgba(14,60,113,.13) !important;
}
.upgrade-control-card,.upgrade-gift-panel,.upgrade-range-card {
  background:linear-gradient(145deg,#cee2f9,#83b2e7) !important;
  box-shadow:0 4px 0 rgba(25,80,143,.3),0 10px 19px rgba(8,37,71,.17),inset 0 2px 0 #ffffff !important;
}
.upgrade-wheel-stage { filter:drop-shadow(0 12px 13px rgba(8,37,71,.25)); }
.upgrade-wheel-ring { box-shadow:0 7px 0 rgba(11,48,90,.45),0 13px 22px rgba(7,32,60,.3),inset 0 3px 0 rgba(255,255,255,.65) !important; }
.roulette-wheel-wrapper { filter:drop-shadow(0 12px 13px rgba(6,27,52,.38)); }
.roulette-wheel-wrapper::before { box-shadow:0 5px 0 rgba(8,37,71,.55),0 10px 18px rgba(6,26,49,.3),inset 0 2px 0 rgba(255,255,255,.65) !important; }
input[type="number"],.upgrade-bet-input {
  background:linear-gradient(180deg,#e9f2fc,#9bbfe8) !important;
  box-shadow:inset 0 3px 7px rgba(9,39,74,.16),0 2px 0 rgba(222,235,250,.8) !important;
}
@media (hover:hover) {
  .game-card:hover { transform:translateY(-3px);filter:brightness(1.035);box-shadow:0 6px 0 #2462a9,0 13px 0 rgba(14,61,114,.1),0 22px 29px rgba(7,32,61,.25),inset 0 2px 0 #e7f1fc !important; }
  .primary:not(.green):not(.red):hover,.btn-crash-blue:hover { filter:brightness(1.08);transform:translateY(-1px); }
}


/* =====================================================
   CENTER LIGHT / GOLDEN EDGES — FINAL VISUAL PASS
   Только фон и глубина оформления; логика не меняется.
   ===================================================== */
html, body {
  background: #2e70bd !important;
}
body {
  background:
    radial-gradient(ellipse 78% 62% at 50% 23%,
      rgba(210,228,249,.98) 0%,
      rgba(168,203,244,.96) 24%,
      rgba(118,174,238,.94) 49%,
      rgba(57,126,205,.92) 76%,
      rgba(24,86,157,.98) 115%),
    linear-gradient(135deg,#1f5fa8 0%,#4b8cd6 48%,#1d599e 100%) !important;
  background-attachment: fixed !important;
}
body::before {
  background:
    radial-gradient(ellipse at 50% 24%,
      rgba(231,241,252,.56) 0%,
      rgba(200,222,248,.26) 32%,
      transparent 72%) !important;
  pointer-events: none;
}
.game-screen {
  background:
    radial-gradient(ellipse 82% 58% at 50% 18%,
      #bdd8f6 0%,
      #7fb3ef 42%,
      rgba(61,127,204,.96) 76%,
      #2461a8 120%) !important;
}
header, .game-top-bar {
  background: linear-gradient(180deg,
    rgba(72,136,210,.98) 0%,
    rgba(33,97,171,.98) 100%) !important;
  border-bottom-color: rgba(174,207,244,.62) !important;
  box-shadow:
    0 5px 0 rgba(12,55,105,.25),
    0 12px 25px rgba(9,40,75,.25),
    inset 0 2px 0 rgba(207,227,249,.55) !important;
}
.panel, .roulette-stage, .roulette-nav-tabs,
.upgrade-control-card, .upgrade-mode-switch, .dice-info-box,
.upgrade-gift-panel, .upgrade-range-card {
  background: linear-gradient(145deg,
    rgba(227,238,251,.99) 0%,
    rgba(178,209,245,.98) 55%,
    rgba(112,167,230,.98) 100%) !important;
  box-shadow:
    0 5px 0 rgba(21,76,139,.3),
    0 13px 27px rgba(8,38,72,.2),
    inset 0 2px 0 rgba(246,249,253,.95),
    inset 0 -3px 7px rgba(15,68,129,.12) !important;
}
.game-card, .case-card, .case-detail-card {
  box-shadow:
    0 5px 0 #1b5394,
    0 11px 0 rgba(14,61,114,.13),
    0 19px 30px rgba(7,32,61,.27),
    inset 0 2px 0 rgba(241,247,253,.98),
    inset 0 -4px 9px rgba(15,67,127,.15) !important;
}


/* PROMO CODES */
.promo-card { background:linear-gradient(145deg,#e6f0fc,#a0c7f3); border:2px solid rgba(19,82,155,.25); border-radius:22px; padding:18px; box-shadow:0 9px 22px rgba(12,53,99,.12); }
.promo-input { width:100%; padding:16px; border:2px solid rgba(24,101,190,.35); border-radius:14px; background:#f6f9fd; color:#082648; font-size:18px; font-weight:950; text-align:center; text-transform:uppercase; letter-spacing:1px; }
.promo-status { min-height:22px; margin-top:10px; text-align:center; font-size:13px; font-weight:900; }
.admin-promo-row { display:flex;justify-content:space-between;align-items:center;gap:10px;background:#e2eefb;border:1px solid #8ab6e9;border-radius:12px;padding:10px;margin-top:8px;font-size:12px; }


/* FIX: all text/number/date inputs must accept keyboard and pointer input */
input, textarea, select, button { -webkit-user-select: auto; user-select: auto; }
input:not([type="range"]), textarea, select { pointer-events:auto !important; position:relative; z-index:2; touch-action:manipulation; caret-color:#082648; }
input[type="text"], input[type="number"], input[type="date"], textarea { -webkit-appearance:none; appearance:none; }
input:focus, textarea:focus, select:focus { outline:2px solid rgba(37,99,235,.28) !important; outline-offset:1px; }


/* ===== UPGRADE REDESIGN V5: compact controls, instant feedback, fixed pointer ===== */
.upgrade-content{gap:10px;padding:12px 13px 24px}
.upgrade-wheel-stage{min-height:250px;padding:12px 8px;border-radius:24px;background:radial-gradient(circle at 50% 38%,#ffffff 0%,#f3f8fd 58%,#b8d5f6 100%);border-color:rgba(26,114,215,.32)}
.upgrade-wheel-stage::before{width:260px;height:260px;border:1px dashed rgba(26,114,215,.32)}
.upgrade-wheel-stage::after{width:238px;height:238px;border:1px solid rgba(26,114,215,.2)}
.upgrade-wheel-wrap{width:218px;height:218px;flex-basis:218px}
.upgrade-wheel-ring{background:conic-gradient(from 0deg,#1c78e2 0%,#3386e5 var(--upgrade-chance,47%),#f7f7f7 var(--upgrade-chance,47%) 100%);border:5px solid #ffffff;box-shadow:0 8px 22px rgba(15,67,127,.2),inset 0 0 0 2px rgba(255,255,255,.65)}
.upgrade-wheel-ring::before{background:repeating-conic-gradient(rgba(17,57,102,.28) 0deg 1deg,transparent 1deg 8deg)}
.upgrade-wheel-face{inset:25px;background:radial-gradient(circle at 50% 25%,#ffffff 0%,#f4f8fd 75%,#cbe0f8 100%);border-color:#ffffff;box-shadow:inset 0 0 0 1px rgba(26,114,215,.2),0 4px 16px rgba(15,67,127,.12)}
.upgrade-face-arrow{color:#196dcc;font-size:36px}
.upgrade-face-chance{color:#1a2029;font-size:30px}
.upgrade-face-mult{color:#1663ba}
.upgrade-face-caption{color:#5a7695}
.upgrade-wheel-pointer{top:-5px;border-left-width:10px;border-right-width:10px;border-top:19px solid #1a72d7;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}
.upgrade-controls-grid{grid-template-columns:1fr 1fr;gap:9px}
.upgrade-control-card{padding:10px 9px;border-radius:17px;border:1px solid rgba(45,75,110,.15);background:rgba(255,255,255,.88);box-shadow:0 4px 13px rgba(8,35,65,.07)}
.upgrade-control-label{font-size:10px;letter-spacing:1px;margin-bottom:5px}
.upgrade-step-btn{width:34px;height:36px;flex-basis:34px;border-radius:11px;background:linear-gradient(145deg,#ffffff,#e7eef5);border:1px solid #cfd9e5;color:#333333;font-size:20px}
.upgrade-bet-input{font-size:22px!important;min-height:40px!important}
.upgrade-chance-number{font-size:21px}
.upgrade-mini-actions{gap:5px;margin-top:7px}
.upgrade-mini-btn{padding:7px 2px;border-radius:10px;background:linear-gradient(145deg,#ffffff,#e7eef5);border:1px solid #cfd9e5;color:#303030}
.upgrade-range-card{padding:12px 14px;border-radius:16px;background:rgba(255,255,255,.9);border:1px solid rgba(45,75,110,.16);box-shadow:0 4px 13px rgba(8,35,65,.06)}
#upgrade-slider{height:9px;background:linear-gradient(90deg,#1c78e2 47%,#e7e7e7 47%)}
#upgrade-slider::-webkit-slider-thumb{width:26px;height:26px;background:radial-gradient(circle at 35% 30%,#ffffff,#88b9f0 75%);border:2px solid #1a72d7;box-shadow:0 3px 9px rgba(13,56,106,.24)}
#upgrade-slider::-moz-range-thumb{width:21px;height:21px;background:#88b9f0;border:2px solid #1a72d7}
.upgrade-stats{gap:9px}
.upgrade-stat{padding:10px 7px;border-radius:16px;background:rgba(255,255,255,.9);border:1px solid rgba(45,75,110,.16);box-shadow:0 4px 13px rgba(8,35,65,.06)}
.upgrade-stat-label{font-size:10px}
.upgrade-stat-value{font-size:23px}
.upgrade-action{background:linear-gradient(135deg,#418ee7,#1a72d7)!important;color:#05182e!important;box-shadow:0 7px 18px rgba(21,90,169,.22)!important;border-radius:15px!important}
@keyframes upgradePreviewSpin{to{transform:rotate(360deg)}}
.upgrade-wheel-ring.preview-spinning{animation:upgradePreviewSpin .85s linear infinite;will-change:transform}
@media(max-width:360px){.upgrade-wheel-wrap{width:200px;height:200px;flex-basis:200px}.upgrade-wheel-stage{min-height:230px}.upgrade-control-card{padding:8px 7px}.upgrade-step-btn{width:30px;flex-basis:30px}.upgrade-bet-input,.upgrade-chance-number{font-size:18px!important}}


/* ===== v13: колесо удачи, 6 кнопок меню ===== */
nav button { font-size: 9px; padding-left: 2px; padding-right: 2px; }
.fw-stage { position: relative; width: 300px; max-width: 100%; margin: 0 auto 14px; }
.fw-pointer { position: absolute; top: -8px; left: 50%; transform: translateX(-50%); width: 0; height: 0; z-index: 2;
    border-left: 14px solid transparent; border-right: 14px solid transparent; border-top: 28px solid #dc2626; filter: drop-shadow(0 2px 3px rgba(0,0,0,.35)); }
#wheel-canvas { display: block; width: 100%; height: auto; border-radius: 50%; box-shadow: 0 8px 22px rgba(24,105,198,.35); transition: transform 4.6s cubic-bezier(.12,.7,.1,1); }
.fw-result { min-height: 24px; margin-bottom: 10px; font-weight: 950; color: #15803d; }
.fw-prizes { display: grid; grid-template-columns: repeat(auto-fill, minmax(78px, 1fr)); gap: 8px; }
.fw-prize { background: #f4f8fd; border: 2px solid rgba(28,121,227,.25); border-radius: 12px; padding: 8px 4px; text-align: center; font-size: 12px; font-weight: 900; }
.fw-prize img { width: 34px; height: 34px; object-fit: contain; display: block; margin: 0 auto 4px; }
.admin-stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.admin-stat { background: #ffffff; border-radius: 12px; padding: 10px; border: 2px solid rgba(28,120,226,.3); }
.admin-stat small { display: block; font-size: 10px; color: #164c8b; font-weight: 800; }
.admin-stat b { font-size: 17px; }

/* ===== PvP ДЖЕКПОТ ===== */
#screen-pvp { background: radial-gradient(ellipse 90% 60% at 50% 0%, #2066b6 0%, #103765 55%, #1e1b4b 100%) !important; }
#screen-pvp .game-top-bar { background: rgba(30,27,75,.85) !important; border-bottom: 2px solid rgba(149,192,241,.3) !important; }
#screen-pvp .game-back-btn { color: #95c0f1 !important; }
.pv-wrap { width: 100%; max-width: 560px; margin: 0 auto; padding: 12px 12px 30px; display: flex; flex-direction: column; gap: 12px; }
.pv-status { min-height: 38px; display: flex; align-items: center; justify-content: center; text-align: center; padding: 8px 12px; border-radius: 16px;
    font-weight: 900; font-size: 14px; color: #95c0f1; background: rgba(255,255,255,.08); border: 2px solid rgba(149,192,241,.25); }
.pv-status.win { background: rgba(34,197,94,.2); color: #bbf7d0; border-color: #4ade80; }
.pv-status.lose { background: rgba(239,68,68,.2); color: #fecaca; border-color: #f87171; }
.pv-wheelbox { position: relative; width: 300px; height: 300px; margin: 6px auto 0; max-width: 100%; }
.pv-wheelbox canvas { display: block; border-radius: 50%; will-change: transform; box-shadow: 0 10px 30px rgba(0,0,0,.45); }
.pv-pointer { position: absolute; left: 50%; top: -8px; margin-left: -14px; z-index: 5; width: 0; height: 0;
    border-left: 14px solid transparent; border-right: 14px solid transparent; border-top: 26px solid #95c0f1; filter: drop-shadow(0 3px 3px rgba(0,0,0,.5)); }
.pv-center { position: absolute; left: 50%; top: 50%; transform: translate(-50%,-50%); width: 104px; height: 104px; border-radius: 50%; z-index: 4;
    background: radial-gradient(circle at 35% 30%, #1d5495, #1e1b4b); border: 4px solid #95c0f1; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.pv-center small { font-size: 9px; font-weight: 900; letter-spacing: 1px; color: #c4b5fd; }
.pv-center b { font-size: 20px; font-weight: 950; color: #95c0f1; }
.pv-timer { text-align: center; font-size: 17px; font-weight: 950; color: #ffffff; min-height: 24px; }
.pv-bet { background: rgba(255,255,255,.08); border: 2px solid rgba(149,192,241,.25); border-radius: 20px; padding: 10px 12px; }
.pv-bet-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
.pv-bet-top span { font-size: 11px; font-weight: 900; letter-spacing: 1px; color: #c4b5fd; }
.pv-chips { display: flex; gap: 6px; }
.pv-chips button { border: 2px solid #95c0f1; background: transparent; color: #95c0f1; border-radius: 999px; padding: 4px 10px; font-weight: 900; font-size: 12px; }
.pv-bet-row { display: flex; gap: 8px; align-items: center; }
.pv-bet-row input { flex: 1; min-width: 0; border: 2px solid #3f8de7; border-radius: 14px; padding: 10px 12px; font-size: 18px; font-weight: 900; color: #ffffff; background: rgba(0,0,0,.25); }
.pv-bet-row button { border: 2px solid #3f8de7; background: rgba(63,141,231,.25); border-radius: 14px; padding: 10px 12px; font-weight: 900; color: #ddd6fe; }
.pv-bet button:disabled, .pv-bet input:disabled { opacity: .5; }
.pv-go { border: none; border-radius: 20px; padding: 16px 10px; font-size: 17px; font-weight: 950; color: #061b34; width: 100%;
    background: linear-gradient(180deg, #95c0f1, #1c79e3); box-shadow: 0 6px 0 #1459a8, 0 14px 22px rgba(28,121,227,.3); }
.pv-go:active { transform: translateY(4px); box-shadow: 0 2px 0 rgba(0,0,0,.3); }
.pv-go:disabled { opacity: .5; pointer-events: none; }
.pv-box { background: rgba(255,255,255,.08); border: 2px solid rgba(149,192,241,.2); border-radius: 18px; padding: 10px 12px; }
.pv-box-title { font-size: 11px; font-weight: 900; letter-spacing: 1px; color: #c4b5fd; margin-bottom: 6px; text-transform: uppercase; }
.pv-list { display: flex; flex-direction: column; gap: 6px; }
.pv-row { display: flex; align-items: center; gap: 8px; padding: 7px 10px; border-radius: 12px; background: rgba(0,0,0,.22); color: #ffffff; font-weight: 800; font-size: 14px; }
.pv-row.me { outline: 2px solid #95c0f1; }
.pv-row.won { background: rgba(34,197,94,.3); outline: 2px solid #4ade80; }
.pv-dot { width: 14px; height: 14px; border-radius: 50%; flex: 0 0 14px; border: 2px solid #ffffff; }
.pv-row .n { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pv-row .a { color: #95c0f1; font-weight: 950; }
.pv-row .p { color: #c4b5fd; font-size: 12px; min-width: 44px; text-align: right; }
.pv-empty { color: #93bff1; font-size: 13px; font-weight: 800; text-align: center; padding: 6px; }
.pv-note { text-align: center; font-size: 11px; font-weight: 800; color: #93bff1; }


/* ===== TUCHA GAMES: FRESH BRIGHT LAVENDER / CORAL THEME ===== */
:root { color-scheme: light; }
html, body { background:#f1efff !important; color:#292344 !important; }
body::before { background:radial-gradient(circle,rgba(255,255,255,.95),transparent 72%) !important; }
header { background:rgba(250,249,255,.94) !important; border-bottom:1px solid #ddd7f6 !important; box-shadow:0 5px 22px rgba(51,88,130,.07) !important; }
.logo { color:#33265f !important; }
.logo-icon { background:linear-gradient(135deg,#65a4ec,#4b94e8) !important; box-shadow:0 6px 18px rgba(101,164,236,.25) !important; }
.logo-text small { color:#4b94e8 !important; }
.balance { border:1px solid #ded8f5 !important; box-shadow:0 4px 12px rgba(92,72,160,.09) !important; color:#30264f !important; }
.balance-icon { color:#65a4ec !important; filter:none !important; }
.panel,.promo-card,.case-detail-card { background:rgba(255,255,255,.94) !important; border:1px solid #e2dcf7 !important; box-shadow:0 10px 28px rgba(73,55,130,.08) !important; }
.games-header { color:#30264f !important; }
.game-card { box-shadow:0 9px 24px rgba(73,55,130,.12) !important; border-color:#ffffff !important; }
.primary { background:linear-gradient(135deg,#8060e8,#60a1eb) !important; box-shadow:0 7px 18px rgba(87,136,194,.22) !important; }
.primary.green { background:linear-gradient(135deg,#12b981,#0d9f83) !important; box-shadow:0 7px 18px rgba(16,185,129,.2) !important; }
.primary.gold { background:linear-gradient(135deg,#65a4ec,#4b94e8) !important; box-shadow:0 7px 18px rgba(101,164,236,.23) !important; }
.primary.red { background:linear-gradient(135deg,#f05270,#dc3158) !important; }
.game-screen { background:#f1efff !important; }
.game-top-bar { background:rgba(250,249,255,.94) !important; border-bottom:1px solid #ded8f5 !important; }
.game-back-btn { color:#426ea1 !important; }
#main-nav { background:rgba(250,249,255,.97) !important; border-top:1px solid #ded8f5 !important; box-shadow:0 -6px 22px rgba(73,55,130,.07) !important; }
#main-nav button { color:#8b82a9 !important; }
#main-nav button.active { color:#528ed2 !important; }
input[type="number"],input[type="text"],input[type="search"],input:not([type]),textarea,select { border-color:#d9d1f2 !important; background:#ffffff !important; color:#30264f !important; }
label,.range-row,.dice-info-label { color:#655b82 !important; }
input[type="range"] { accent-color:#65a4ec !important; background:#ded7f6 !important; }
.dice-result-wrapper,.dice-info-box,.roulette-stage { background:linear-gradient(145deg,#ffffff,#f3f8fd) !important; border-color:#ded7f6 !important; box-shadow:0 10px 24px rgba(73,55,130,.09) !important; }
.dice-result-val,.roulette-status-badge { color:#30264f !important; }
.dice-result-sub,.dice-info-value { color:#65a4ec !important; }
.roulette-nav-tabs { border-color:#ded7f6 !important; background:#f5f9fd !important; }
.roulette-tab-btn { color:#756b91 !important; }
.roulette-tab-btn.active { background:linear-gradient(135deg,#65a4ec,#4b94e8) !important; }
.roulette-opt-btn.selected:not(.red-opt):not(.black-opt):not(.green-opt) { background:linear-gradient(145deg,#ecf3fc,#ddebfa) !important; color:#345377 !important; }
.roulette-opt-btn.selected { border-color:#93bff1 !important; box-shadow:0 0 0 2px rgba(101,164,236,.14),0 8px 18px rgba(73,55,130,.12) !important; }
.roulette-pointer { border-top-color:#65a4ec !important; }
/* Roulette itself deliberately remains classic red / black / green. */
.mines-content .grid,.tower-container { border-color:#ded8f5 !important; box-shadow:inset 0 2px 10px rgba(73,55,130,.06) !important; }
.cell,.tower-cell { background:linear-gradient(145deg,#ffffff,#eee9ff) !important; border-bottom-color:#93bff1 !important; box-shadow:0 5px 13px rgba(73,55,130,.12) !important; }
.cell.revealed-gold { background:linear-gradient(135deg,#d9fbe9,#8de8bd) !important; border-color:#34c98b !important; border-bottom-color:#159b68 !important; box-shadow:0 0 16px rgba(22,163,112,.22) !important; }
.tower-row { border-color:#e3def3 !important; }
.tower-row.active-row { border-color:#7aaeea !important; box-shadow:0 0 14px rgba(101,164,236,.16) !important; }
.tower-mult { color:#5893d6 !important; }
.crash-players-status { color:#30264f !important; }
.history-pill { box-shadow:0 4px 10px rgba(73,55,130,.08) !important; }
.promo-input,.case-quantity-selector button { border-color:#d9d1f2 !important; }
.inventory-item { border-color:#e2dcf7 !important; background:#ffffff !important; box-shadow:0 6px 16px rgba(73,55,130,.07) !important; }
.sell-all-btn { border:0; border-radius:11px; padding:8px 11px; background:linear-gradient(135deg,#ef6685,#468cdc); color:#ffffff; font-size:11px; font-weight:950; box-shadow:0 4px 12px rgba(70,140,220,.18); }
.sell-all-btn:disabled { opacity:.42; box-shadow:none; }


/* Inline legacy accent cleanup: keep every screen in the new palette. */
#avatar { background:linear-gradient(135deg,#65a4ec,#4b94e8) !important; border-color:#ffffff !important; box-shadow:0 8px 22px rgba(101,164,236,.2) !important; }
[style*="#d97706"], [style*="#eab308"], [style*="#9c841a"], [style*="#80621b"], [style*="#5c4a00"] { color:#5582b6 !important; }
[style*="background:#fff6cc"], [style*="background: #fff6cc"], [style*="background:#fff4c2"], [style*="background:#fffdf3"] { background:#f1f7fd !important; }
[style*="border:1px solid #f1d36b"], [style*="border: 1px solid #f1d36b"] { border-color:#d9d1f2 !important; }

/* PvP: bright, clean interface; no gift, star or chat controls. */
#screen-pvp { background:linear-gradient(180deg,#f5f9fd 0%,#eeebff 100%) !important; }
#screen-pvp .game-top-bar { background:rgba(250,249,255,.96) !important; border-bottom:1px solid #ded8f5 !important; }
#screen-pvp .game-back-btn { color:#4877ae !important; }
.pv-wrap { max-width:560px; gap:12px; padding:14px 14px 32px; }
.pv-headline { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:2px 2px 4px; }
.pv-kicker { color:#8da4bf; font-size:9px; font-weight:950; letter-spacing:1.8px; }
.pv-title { color:#30264f; font-size:22px; font-weight:950; letter-spacing:-.5px; }
.pv-round-pill { background:#ffffff; border:1px solid #ded8f5; border-radius:14px; padding:9px 12px; color:#798fa9; font-size:10px; font-weight:950; box-shadow:0 4px 12px rgba(73,55,130,.06); }
.pv-round-pill b { color:#528ed2; font-size:14px; margin-left:4px; }
.pv-status { min-height:34px; background:#ffffff !important; border:1px solid #ded8f5 !important; border-radius:13px; color:#54708f !important; font-size:12px; box-shadow:0 4px 12px rgba(73,55,130,.05); }
.pv-status.win { background:#e7fbf1 !important; color:#12845d !important; border-color:#a8e8cc !important; }
.pv-status.lose { background:#fff0f2 !important; color:#c23d5b !important; border-color:#f6c3ce !important; }
.pv-wheel-card { padding:15px 10px 12px; border:1px solid #e0daf4; border-radius:23px; background:linear-gradient(145deg,#ffffff,#f5f9fd); box-shadow:0 10px 26px rgba(73,55,130,.09); }
.pv-wheelbox { width:min(300px,78vw); height:min(300px,78vw); margin:0 auto; }
.pv-wheelbox canvas { width:100% !important; height:100% !important; border-radius:50%; box-shadow:0 10px 25px rgba(40,31,72,.2),0 0 0 7px #ffffff,0 0 0 10px #b9d4f4; }
.pv-pointer { border-top-color:#65a4ec; filter:drop-shadow(0 3px 4px rgba(42,70,103,.25)); }
.pv-center { width:98px; height:98px; background:radial-gradient(circle at 35% 28%,#ffffff,#e9e2ff 70%,#cee2f9); border:4px solid #ffffff; box-shadow:0 3px 16px rgba(73,55,130,.22),inset 0 0 0 1px #b4d0f1; }
.pv-center small { color:#7994b4; font-size:8px; }
.pv-center b { color:#385d87; font-size:19px; }
.pv-timer { color:#46678d; font-size:15px; padding-top:10px; }
.pv-bet,.pv-box { background:#ffffff !important; border:1px solid #e0daf4 !important; border-radius:19px; box-shadow:0 7px 20px rgba(73,55,130,.06); padding:13px; }
.pv-bet-top,.pv-box-heading { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px; }
.pv-bet-top span,.pv-box-heading span:first-child { color:#75658f; font-size:10px; font-weight:950; letter-spacing:.8px; }
.pv-min-label,.pv-box-heading span:last-child { color:#9aabbf; font-size:9px; font-weight:900; }
.pv-chips { display:grid; grid-template-columns:repeat(6,minmax(0,1fr)); gap:6px; margin-bottom:9px; }
.pv-chips button { min-width:0; padding:9px 2px; border:1px solid #dce7f5; border-radius:11px; background:#f5f9fd; color:#4977ad; font-size:11px; font-weight:950; }
.pv-chips button:active { transform:scale(.96); background:#e7f1fc; }
.pv-bet-row input { background:#f8f6ff !important; border:1px solid #d5e3f2 !important; color:#30264f !important; border-radius:13px; padding:11px 12px; }
.pv-bet-row .pv-adjust { background:#eee9ff; border:1px solid #d1e1f4; color:#4877ae; border-radius:12px; min-width:42px; }
.pv-go { color:#ffffff; border-radius:16px; padding:16px 12px; font-size:16px; background:linear-gradient(135deg,#65a4ec,#5b94d6); box-shadow:0 6px 0 #477fc0,0 12px 22px rgba(101,164,236,.2); }
.pv-go:active { transform:translateY(3px); }
.pv-go:disabled { background:linear-gradient(135deg,#aec0d4,#9fb1c5); box-shadow:none; }
.pv-box-title { color:#75658f !important; }
.pv-row { background:#f5f8fc !important; color:#30264f !important; border:1px solid #e8f0f8; border-radius:12px; }
.pv-row.me { outline:2px solid #93bff1; }
.pv-row.won { background:#e6f9ef !important; outline:2px solid #6bd5a3; }
.pv-row .a { color:#548bca !important; }
.pv-row .p { color:#8ca0b7 !important; }
.pv-empty { color:#8da1b7 !important; }



/* ==========================================================
   TUCHA GAMES — SUNNY YELLOW THEME (NOT GOLD)
   Global visual override: bright lemon, white, charcoal, coral.
   Roulette wheel segments remain their original red/black/green.
   ========================================================== */
:root { color-scheme: light; }
html, body { background:#bfd9f7 !important; color:#292929 !important; }
body::before { background:radial-gradient(circle,rgba(255,255,255,.92),rgba(117,173,237,.32) 58%,transparent 74%) !important; }
#main-header { background:rgba(225,237,251,.96) !important; border-bottom:2px solid #5fa0eb !important; }
.logo { color:#252525 !important; }
.logo-icon { background:linear-gradient(145deg,#7bb1ee,#4491e8) !important; box-shadow:0 5px 16px rgba(23,100,189,.22) !important; }
.logo-text small { color:#1663ba !important; }
.balance { border:2px solid #4e96e9 !important; box-shadow:0 4px 12px rgba(22,97,182,.12) !important; color:#292929 !important; }
.balance-icon { color:#1765be !important; filter:none !important; }
main { color:#292929 !important; }
.games-header { color:#292929 !important; }
.panel,.promo-card,.case-detail-card { background:rgba(255,255,255,.94) !important; border:2px solid #6da9ed !important; box-shadow:0 9px 24px rgba(20,87,164,.10) !important; }
.game-card { background:#ffffff !important; border:3px solid #ffffff !important; box-shadow:0 7px 18px rgba(19,83,156,.15) !important; }
.game-card img { object-fit:cover !important; }
.pvp-game-card { background:#ffffff !important; border:3px solid #ffffff !important; }
.pvp-game-card img { width:100%; height:100%; object-fit:cover; border-radius:16px; }
.game-screen { background:#bfd9f7 !important; color:#292929 !important; }
.game-top-bar { background:rgba(200,222,248,.97) !important; border-bottom:2px solid #6ba7ec !important; }
.game-back-btn { color:#303030 !important; }
.primary.gold,.primary:not(.green):not(.red) { background:linear-gradient(180deg,#66a5ec,#3c8ce7) !important; color:#292929 !important; box-shadow:0 5px 0 #1c79e3,0 9px 18px rgba(22,97,182,.16) !important; }
.primary.green { background:linear-gradient(135deg,#32c978,#19a96a) !important; }
.primary.red { background:linear-gradient(135deg,#f05a62,#d9384d) !important; }
#main-nav { background:rgba(229,239,251,.98) !important; border-top:2px solid #6da8ec !important; box-shadow:0 -5px 18px rgba(19,83,156,.10) !important; }
#main-nav button { color:#4b6077 !important; }
#main-nav button.active { color:#155cae !important; }
/* Yellow cards and controls throughout cases, inventory, profile and promo. */
.case-card,.inventory-item { background:#ffffff !important; border:2px solid #6da8ec !important; box-shadow:0 6px 16px rgba(19,83,156,.10) !important; }
.case-card-name,.case-detail-title,.inventory-item-name { color:#292929 !important; }
.case-detail-card { border-color:#6da8ec !important; }
.case-back { color:#0e3d73 !important; }
.promo-card { background:linear-gradient(145deg,#e4effb,#b1d1f5) !important; border-color:#6ba7ec !important; }
.promo-input { background:#ffffff !important; border-color:#5097e9 !important; color:#292929 !important; }
#tab-profile .panel { background:#ffffff !important; border-color:#6da8ec !important; }
#tab-profile [style*="background:#fff4c2"],#tab-profile [style*="background: #fff4c2"],#tab-profile [style*="background:#fffdf3"] { background:#cee2f8 !important; }
#tab-profile [style*="color:#d97706"],#tab-profile [style*="color: #d97706"] { color:#1355a0 !important; }
/* Replace old gold gradients and outlines across game mode panels. */
.grid,.tower-container,.mines-content .panel,.dice-panel,.upgrade-panel { border-color:#6da8ec !important; box-shadow:0 6px 18px rgba(19,83,156,.08) !important; }
.cell { background:linear-gradient(145deg,#ffffff,#afd0f5) !important; border-bottom-color:#2f84e5 !important; box-shadow:0 5px 12px rgba(20,90,169,.13) !important; }
.cell.revealed-gold { background:linear-gradient(135deg,#7bb1ee,#4b94e8) !important; border-color:#257ee4 !important; box-shadow:0 0 14px rgba(24,106,199,.25) !important; }
/* PvP screen follows the app's yellow theme; wheel itself keeps red/blue game sectors. */
#screen-pvp { background:linear-gradient(180deg,#bfd9f7 0%,#e5effb 100%) !important; }
#screen-pvp .game-top-bar { background:rgba(229,239,251,.97) !important; border-bottom:2px solid #6ba7ec !important; }
#screen-pvp .game-back-btn { color:#292929 !important; }
.pv-title { color:#292929 !important; }
.pv-round-pill { border-color:#6ba7ec !important; color:#445b77 !important; }
.pv-round-pill b { color:#1355a0 !important; }
.pv-wheel-card { background:linear-gradient(145deg,#ffffff,#eaf2fc) !important; border-color:#6ba7ec !important; box-shadow:0 9px 24px rgba(19,83,156,.10) !important; }
.pv-wheelbox canvas { box-shadow:0 10px 24px rgba(0,0,0,.18),0 0 0 7px #ffffff,0 0 0 10px #4f97e9 !important; }
.pv-pointer { border-top-color:#ef5350 !important; }
.pv-center { background:radial-gradient(circle at 35% 28%,#ffffff,#aacdf4 75%,#5ea0eb) !important; border-color:#ffffff !important; }
.pv-center small { color:#194a81 !important; }
.pv-center b { color:#292929 !important; }
.pv-bet,.pv-box { background:#ffffff !important; border-color:#6ba7ec !important; }
.pv-chips button { background:#d8e8fa !important; border-color:#5097e9 !important; color:#0b305a !important; }
.pv-bet-row input { background:#f1f7fd !important; border-color:#5097e9 !important; color:#292929 !important; }
.pv-bet-row .pv-adjust { background:#abcdf4 !important; border-color:#5097e9 !important; color:#0b2f59 !important; }
.pv-go { background:linear-gradient(180deg,#60a1eb,#398ae6) !important; color:#292929 !important; box-shadow:0 5px 0 #1b76de,0 10px 18px rgba(22,97,182,.15) !important; }
.pv-box-title,.pv-box-heading span:first-child { color:#204066 !important; }
.pv-row { background:#edf4fc !important; color:#292929 !important; border-color:#a5c8f0 !important; }
.pv-row.me { outline-color:#247de3 !important; }
.pv-row .a { color:#124e92 !important; }
.pv-empty { color:#3a608b !important; }
/* Yellow theme for common inline legacy panels, including admin/profile cards. */
[style*="background:#fff6cc"],[style*="background: #fff6cc"],[style*="background:#fff4c2"],[style*="background: #fff4c2"],[style*="background:#fffdf3"],[style*="background: #fffdf3"] { background:#d5e6f9 !important; }
[style*="border:1px solid #f1d36b"],[style*="border: 1px solid #f1d36b"] { border-color:#6ba7ec !important; }
@media (prefers-reduced-motion:reduce) { *,*::before,*::after { animation-duration:.01ms !important; transition-duration:.01ms !important; } }

</style>


<style>
/* === v20: скорость апгрейда + PvP аватарки === */
.upgrade-speed{display:flex;align-items:center;gap:6px;margin:10px 0}
.upgrade-speed span{font-size:10px;font-weight:950;letter-spacing:.8px;color:#75658f}
.upgrade-speed button{flex:1;border:2px solid #5097e9;background:#d8e8fa;color:#0b305a;border-radius:12px;padding:8px 4px;font-weight:900;font-size:12px}
.upgrade-speed button.active{background:linear-gradient(180deg,#60a1eb,#398ae6);color:#292929;box-shadow:0 3px 0 #1869c6}
.pv-wheelbox{font-size:min(300px,78vw)}
#pv-spin{position:absolute;inset:0;will-change:transform}
#pv-avs{position:absolute;inset:0;pointer-events:none}
.pv-av{position:absolute;border-radius:50%;border:2px solid #ffffff;overflow:hidden;display:flex;align-items:center;justify-content:center;color:#ffffff;font-weight:950;box-shadow:0 2px 6px rgba(0,0,0,.35);will-change:transform}
.pv-av img{width:100%;height:100%;object-fit:cover;display:block}
.pv-av.me{z-index:4;border-color:#599dea;box-shadow:0 0 0 3px #599dea,0 0 14px 5px rgba(42,129,228,.85);animation:pvPulse 1.4s ease-in-out infinite}
.pv-av.dim{opacity:.45}
@keyframes pvPulse{50%{box-shadow:0 0 0 3px #ffffff,0 0 20px 8px rgba(42,129,228,.95)}}
</style>
<style>
/* === v21: Dice зелёный/красный, быстрые ставки, тосты === */
#dice-slider{-webkit-appearance:none;appearance:none;width:100%;height:18px;margin:0;border-radius:999px;border:3px solid #ffffff;box-shadow:0 3px 10px rgba(0,0,0,.18);
 background:linear-gradient(90deg,#4ade80 0,#16a34a var(--dfill,50%),#f87171 var(--dfill,50%),#dc2626 100%) !important}
#dice-slider::-webkit-slider-thumb{-webkit-appearance:none;width:32px;height:32px;border-radius:50%;background:#ffffff;border:5px solid #1c79e3;box-shadow:0 3px 9px rgba(0,0,0,.35);cursor:pointer}
#dice-slider::-moz-range-thumb{width:24px;height:24px;border-radius:50%;background:#ffffff;border:5px solid #1c79e3;box-shadow:0 3px 9px rgba(0,0,0,.35)}
.dice-slider-wrap{position:relative;margin:34px 0 8px !important}
.dice-marker{position:absolute;top:-26px;left:50%;transform:translateX(-50%);padding:2px 7px;border-radius:9px;background:#64748b;color:#ffffff;font-size:11px;font-weight:950;pointer-events:none;transition:left .05s linear;opacity:0}
.dice-marker::after{content:"";position:absolute;left:50%;bottom:-5px;margin-left:-5px;border:5px solid transparent;border-top-color:inherit;border-bottom:0;border-top-color:#64748b}
.dice-marker.show{opacity:1}.dice-marker.win{background:#16a34a}.dice-marker.win::after{border-top-color:#16a34a}.dice-marker.lose{background:#dc2626}.dice-marker.lose::after{border-top-color:#dc2626}
.dice-zones{display:flex;font-size:11px;font-weight:950;margin:2px 0 14px;letter-spacing:.3px}
.dice-zones span{white-space:nowrap}.dice-zones .zg{color:#16a34a}.dice-zones .zr{color:#dc2626;margin-left:auto}
.qb{display:flex;gap:6px;margin:0 0 8px}
.qb button{flex:1;border:2px solid #5097e9;background:#d8e8fa;color:#0b305a;border-radius:11px;padding:7px 2px;font-weight:950;font-size:12px}
.qb button:active{transform:scale(.95)}
#tg-toast{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 14px);transform:translate(-50%,-90px);z-index:9999;max-width:88vw;padding:11px 16px;border-radius:14px;background:#1f2937;color:#ffffff;font-weight:900;font-size:14px;box-shadow:0 8px 24px rgba(0,0,0,.35);transition:transform .25s ease;text-align:center;pointer-events:none}
#tg-toast.on{transform:translate(-50%,0)}
</style>
<style>
/* === v22: стикеры и огонёк в PvP === */
.pv-wheel-card{position:relative}
.pv-emos{display:flex;gap:6px;overflow-x:auto;padding:10px 2px 2px;justify-content:center;flex-wrap:wrap}
.pv-emos button{border:2px solid #5097e9;background:#d8e8fa;border-radius:14px;width:42px;height:42px;font-size:22px;padding:0;line-height:1}
.pv-emos button:active{transform:scale(.88)}
.pv-emo{position:absolute;z-index:9;font-size:30px;pointer-events:none;animation:pvEmo 1.7s ease-out forwards}
@keyframes pvEmo{0%{opacity:0;transform:translate(-50%,-30%) scale(.4)}15%{opacity:1;transform:translate(-50%,-110%) scale(1.3)}100%{opacity:0;transform:translate(-50%,-280%) scale(1)}}
#pv-flame{position:absolute;z-index:8;width:40px;height:40px;margin:-20px 0 0 -20px;border:0;border-radius:50%;font-size:24px;padding:0;background:radial-gradient(circle,#b8d5f6,#4d96e9 70%);box-shadow:0 0 16px #2a81e4;animation:pvFlame .45s ease-in-out infinite alternate}
@keyframes pvFlame{to{transform:scale(1.2) rotate(10deg)}}
.pv-boost{text-align:center;font-weight:950;color:#1b74da;min-height:20px;font-size:14px;margin-top:6px}
</style>
<style id="mines-v4">
/* ===== MINES v4: яркие облака и грозы ===== */
#screen-mines.game-screen{background:radial-gradient(circle at 12% 6%,rgba(255,255,255,.55) 0 54px,transparent 56px),radial-gradient(circle at 90% 20%,rgba(255,255,255,.35) 0 84px,transparent 86px),radial-gradient(circle at 8% 78%,rgba(255,255,255,.22) 0 110px,transparent 112px),linear-gradient(180deg,#38b6ff 0%,#6f86ff 52%,#7bb1ee 100%) !important;color:#ffffff}
#screen-mines *{box-sizing:border-box}
.mx-top{position:sticky;top:0;z-index:20;display:flex;align-items:center;justify-content:space-between;padding:10px 16px;padding-top:max(10px,env(safe-area-inset-top));background:rgba(40,60,160,.35);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border-bottom:1px solid rgba(255,255,255,.25)}
.mx-backbtn{background:none;border:0;color:#ffffff;font-size:17px;font-weight:950;padding:8px 0;text-shadow:0 2px 6px rgba(0,0,0,.25)}
.mx-bal{display:flex;align-items:center;gap:6px;padding:6px 13px;border-radius:999px;background:#ffffff;color:#2b2d57;font-weight:950;font-size:15px;box-shadow:0 4px 12px rgba(0,0,0,.18)}
.mx-bal i{font-style:normal;color:#3487e6}
.mx-wrap{padding:14px 14px 40px;display:flex;flex-direction:column;gap:12px;max-width:520px;width:100%;margin:0 auto}
.mx-board{display:grid;grid-template-columns:repeat(5,1fr);gap:9px;padding:12px;border-radius:26px;background:rgba(255,255,255,.2);border:2px solid rgba(255,255,255,.5);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);box-shadow:0 14px 34px rgba(30,40,140,.3);transition:border-color .3s,box-shadow .3s,filter .35s}
.mx-board.mx-idle{filter:blur(2px) saturate(.8)}
.mx-board.mx-lose{border-color:#ff5a6e;box-shadow:0 0 0 3px rgba(255,90,110,.35),0 0 34px rgba(255,90,110,.6)}
.mx-board.mx-won{border-color:#43e08b;box-shadow:0 0 0 3px rgba(67,224,139,.35),0 0 34px rgba(67,224,139,.6)}
.mx-board.mx-shake{animation:mxBoardShake .5s}
@keyframes mxBoardShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}
.mx-cell{position:relative;aspect-ratio:1;border:0;padding:0;background:none;perspective:700px;cursor:pointer;-webkit-tap-highlight-color:transparent}
.mx-cell:disabled{cursor:default}
.mx-inner{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .5s cubic-bezier(.3,1.35,.5,1)}
.mx-cell.nt .mx-inner{transition:none}
.mx-cell.open .mx-inner{transform:rotateY(180deg)}
.mx-front,.mx-back{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;border-radius:16px;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.mx-front{background:linear-gradient(160deg,#ffffff,#cdeaff);box-shadow:0 5px 0 #78b4e6,0 9px 14px rgba(20,40,120,.25),inset 0 2px 0 #ffffff;transition:filter .15s}
.mx-cell:not(:disabled):active .mx-front{transform:translateY(4px);box-shadow:0 1px 0 #78b4e6,0 3px 6px rgba(20,40,120,.25)}
.mx-cell:not(:disabled):hover .mx-front{filter:brightness(1.06) saturate(1.2)}
.mx-back{transform:rotateY(180deg)}
.mx-cell.safe .mx-back{background:linear-gradient(160deg,#c9ffe0,#3fdc86);box-shadow:0 5px 0 #1ea35d,0 9px 14px rgba(0,80,40,.25),inset 0 2px 0 rgba(255,255,255,.8)}
.mx-cell.safe .mx-back svg{filter:drop-shadow(0 3px 5px rgba(0,0,0,.25))}
.mx-cell.mine .mx-back{background:linear-gradient(160deg,#7a5cff,#2e1a78);box-shadow:0 5px 0 #1b0f4f,0 9px 14px rgba(8,37,71,.35),inset 0 2px 0 rgba(255,255,255,.3)}
.mx-cell.mine .mx-back svg{filter:drop-shadow(0 0 7px rgba(96,161,235,.8))}
.mx-cell.dim .mx-back{opacity:.55}
.mx-cell.glow .mx-back{box-shadow:0 0 0 3px #ffffff,0 0 26px rgba(255,255,255,.9),0 5px 0 #1ea35d}
.mx-cell.hit .mx-back{opacity:1;box-shadow:0 0 0 3px #ff5a6e,0 0 28px rgba(255,90,110,.95),0 5px 0 #1b0f4f;animation:mxShake .45s}
.mx-cell.pending .mx-front{animation:mxPulse .5s ease-in-out infinite alternate}
.mx-cell.mx-in{animation:mxIn .55s cubic-bezier(.3,1.3,.5,1) both}
@keyframes mxIn{from{transform:perspective(500px) rotateX(85deg) scale(.6);opacity:0}to{transform:none;opacity:1}}
@keyframes mxPulse{from{filter:brightness(1)}to{filter:brightness(1.12) drop-shadow(0 0 10px #ffffff)}}
@keyframes mxShake{0%,100%{transform:rotateY(180deg) translateX(0)}25%{transform:rotateY(180deg) translateX(-5px)}75%{transform:rotateY(180deg) translateX(5px)}}
.mx-spark{position:absolute;left:50%;top:50%;width:9px;height:9px;border-radius:50%;background:#ffffff;box-shadow:0 0 10px #76aeee,0 0 4px #ffffff;pointer-events:none;animation:mxSpark .8s ease-out forwards;z-index:3}
@keyframes mxSpark{from{transform:translate(-50%,-50%) scale(1);opacity:1}to{transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(.2);opacity:0}}
.mx-ladder{display:flex;gap:7px;overflow-x:auto;padding:8px;background:rgba(255,255,255,.22);border:1px solid rgba(255,255,255,.45);border-radius:18px;position:relative;scrollbar-width:none}
.mx-ladder::-webkit-scrollbar{display:none}
.mx-step{flex:0 0 auto;display:flex;align-items:center;gap:7px;padding:6px 11px;border-radius:12px;background:rgba(255,255,255,.28);color:#ffffff;transition:background .25s,transform .25s}
.mx-step .mx-dot{width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#d5e6f9,#3487e6)}
.mx-step div{display:flex;flex-direction:column;line-height:1.15}
.mx-step em{font-style:normal;font-size:10px;font-weight:800;opacity:.9}
.mx-step b{font-size:12.5px;font-weight:950}
.mx-step.past{opacity:.6}
.mx-step.on{background:linear-gradient(180deg,#76aeee,#3889e6);color:#092a50;transform:scale(1.08);box-shadow:0 5px 14px rgba(45,131,229,.5)}
.mx-info{text-align:center;padding:8px 12px;border-radius:14px;background:rgba(255,255,255,.2);color:#ffffff;font-size:13px;font-weight:900;text-shadow:0 1px 4px rgba(0,0,0,.2)}
.mx-info.win{background:linear-gradient(180deg,#43e08b,#19b863)}
.mx-info.lose{background:linear-gradient(180deg,#ff6b7d,#e23b55)}
.mx-btn{position:relative;height:56px;border:0;border-radius:18px;background:linear-gradient(180deg,#76aeee,#3889e6);color:#092a50;font-size:17px;font-weight:950;box-shadow:0 5px 0 #1663ba,0 12px 22px rgba(0,0,0,.2);transition:transform .08s,box-shadow .08s;width:100%}
.mx-btn:active{transform:translateY(4px);box-shadow:0 1px 0 #1663ba,0 4px 8px rgba(0,0,0,.2)}
.mx-btn:disabled{opacity:.6}
.mx-btn.green{background:linear-gradient(180deg,#5df0a0,#19c26b);color:#ffffff;text-shadow:0 2px 4px rgba(0,80,40,.4);box-shadow:0 5px 0 #0e8a4b,0 12px 22px rgba(0,0,0,.2)}
.mx-btn.loading{color:transparent;text-shadow:none}
.mx-btn.loading::after{content:"";position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px 0 0 -11px;border:3px solid rgba(9,42,80,.3);border-top-color:#092a50;border-radius:50%;animation:mxSpin .7s linear infinite}
@keyframes mxSpin{to{transform:rotate(360deg)}}
.mx-hint{text-align:center;color:rgba(255,255,255,.85);font-size:11px;font-weight:800}
.mx-hist-h{display:flex;justify-content:space-between;color:#ffffff;font-size:11px;font-weight:950;letter-spacing:.08em;margin-top:6px;opacity:.9}
.mx-hist{display:flex;flex-direction:column;gap:8px}
.mx-row{display:flex;justify-content:space-between;align-items:center;padding:11px 14px;border-radius:16px;background:rgba(255,255,255,.93);box-shadow:0 4px 12px rgba(30,40,140,.15)}
.mx-row b{display:block;color:#2b2d57;font-size:14px}
.mx-row small{color:#8a8fc0;font-size:11px;font-weight:800}
.mx-row .up{color:#14b866;font-weight:950;font-size:16px}
.mx-row .dn{color:#e23b55;font-weight:950;font-size:16px}
.mx-empty{text-align:center;color:rgba(255,255,255,.85);font-size:12px;font-weight:800;padding:14px}
.mx-toast{position:fixed;left:50%;top:max(70px,calc(env(safe-area-inset-top) + 58px));transform:translate(-50%,-20px);opacity:0;pointer-events:none;z-index:300;display:flex;align-items:center;gap:10px;padding:10px 16px;border-radius:16px;background:#ffffff;box-shadow:0 12px 30px rgba(0,0,0,.28);transition:transform .3s,opacity .3s}
.mx-toast.on{transform:translate(-50%,0);opacity:1}
.mx-toast .ok{display:flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:8px;background:#19c26b;color:#ffffff;font-weight:900}
.mx-toast b{display:block;color:#2b2d57;font-size:14px}
.mx-toast small{color:#8a8fc0;font-size:11px;font-weight:700}
.mx-win{position:fixed;inset:0;z-index:350;display:flex;align-items:center;justify-content:center;background:rgba(30,20,90,.55);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);opacity:0;pointer-events:none;transition:opacity .25s}
.mx-win.on{opacity:1;pointer-events:auto}
.mx-win-card{position:relative;width:min(84vw,320px);padding:22px 18px 20px;border-radius:28px;text-align:center;color:#ffffff;background:linear-gradient(160deg,#5298e9,#3487e6 55%,#5298e9);box-shadow:0 20px 60px rgba(28,120,226,.5),inset 0 2px 0 rgba(255,255,255,.5);transform:scale(.7);transition:transform .45s cubic-bezier(.3,1.5,.5,1)}
.mx-win.on .mx-win-card{transform:scale(1)}
.mx-win-t{font-size:22px;font-weight:950;text-shadow:0 2px 6px rgba(0,0,0,.25)}
.mx-win-ic{font-size:66px;margin:6px 0;filter:drop-shadow(0 6px 10px rgba(0,0,0,.25));animation:mxFloat 1.6s ease-in-out infinite}
.mx-win-amt{font-size:36px;font-weight:950;text-shadow:0 3px 8px rgba(0,0,0,.25)}
.mx-win-sub{margin-top:4px;font-size:12px;font-weight:800;opacity:.95}
.mx-win-x{position:absolute;top:10px;right:10px;width:28px;height:28px;border:0;border-radius:50%;background:rgba(0,0,0,.2);color:#ffffff;font-size:18px;font-weight:900;line-height:1}
@keyframes mxFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
.mx-conf{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.mx-conf i{position:absolute;top:-14px;width:8px;height:14px;border-radius:2px;animation:mxFall 2s linear infinite}
@keyframes mxFall{to{transform:translateY(105vh) rotate(720deg)}}
.mx-sheet-wrap{position:fixed;inset:0;z-index:320;display:none;align-items:flex-end;background:rgba(30,20,90,.45);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}
.mx-sheet-wrap.open{display:flex}
.mx-sheet{position:relative;width:100%;max-width:520px;margin:0 auto;background:#ffffff;color:#2b2d57;border-radius:30px 30px 0 0;padding:20px 16px calc(18px + env(safe-area-inset-bottom,0px));box-shadow:0 -10px 40px rgba(30,20,120,.35);animation:mxUp .28s ease-out;display:flex;flex-direction:column;gap:12px}
@keyframes mxUp{from{transform:translateY(100%)}to{transform:none}}
.mx-sheet-t{text-align:center;font-size:19px;font-weight:950;color:#2b2d57}
.mx-x{position:absolute;top:14px;right:14px;width:30px;height:30px;border:0;border-radius:50%;background:#eef1ff;color:#7a80c0;font-size:20px;font-weight:900;line-height:1}
.mx-bet-box{display:flex;align-items:center;justify-content:center;gap:8px;height:84px;border-radius:20px;background:linear-gradient(180deg,#f1f6ff,#e6efff);border:2px solid #cfe0ff}
.mx-bet-box i{font-style:normal;font-size:30px;font-weight:950;color:#3487e6}
#mx-bet{width:60% !important;max-width:200px;height:auto !important;padding:0 !important;margin:0 !important;border:0 !important;background:transparent !important;color:#2b2d57 !important;font-size:36px !important;font-weight:950 !important;text-align:center;outline:none;box-shadow:none !important}
.mx-chips{display:flex;gap:8px}
.mx-chips button{flex:1;height:38px;border:2px solid #dfe6ff;border-radius:12px;background:#ffffff;color:#5560c8;font-size:12px;font-weight:950}
.mx-chips button:active{transform:scale(.95);background:#eef1ff}
.mx-mines-box{padding:12px;border-radius:20px;background:#f6f4ff;border:2px solid #e3defc}
.mx-mines-head{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.mx-mines-head b{display:block;color:#2b2d57;font-size:14px;font-weight:950}
.mx-mines-head small{display:block;color:#8a8fc0;font-size:11px;font-weight:700}
.mx-bomb{font-size:26px}
.mx-slider-row{display:flex;align-items:center;gap:12px}
.mx-badge{min-width:34px;text-align:center;padding:4px 9px;border-radius:11px;background:linear-gradient(180deg,#76aeee,#3889e6);color:#092a50;font-weight:950;font-size:14px}
#mx-slider{-webkit-appearance:none;appearance:none;flex:1;width:auto !important;height:8px !important;margin:0 !important;padding:0 !important;border:0 !important;border-radius:8px;background:linear-gradient(90deg,#7a6cff var(--p,13%),#dcd8f7 var(--p,13%)) !important;outline:none}
#mx-slider::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;border-radius:50%;background:#ffffff;border:5px solid #7a6cff;box-shadow:0 3px 8px rgba(60,40,160,.4)}
#mx-slider::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:#ffffff;border:5px solid #7a6cff}
</style>
<style id="mines-v5">
/* ===== MINES v5: поля 3/5/7/10, баннер, ожидание хода ===== */
#screen-mines .mx-board{grid-template-columns:repeat(var(--n,5),minmax(0,1fr))}
#screen-mines .mx-board.mx-wait .mx-cell{pointer-events:none}
#screen-mines .mx-board[data-n="3"]{gap:13px;padding:15px;border-radius:30px}
#screen-mines .mx-board[data-n="3"] .mx-front,#screen-mines .mx-board[data-n="3"] .mx-back{border-radius:24px}
#screen-mines .mx-board[data-n="7"]{gap:6px;padding:10px;border-radius:24px}
#screen-mines .mx-board[data-n="7"] .mx-front,#screen-mines .mx-board[data-n="7"] .mx-back{border-radius:12px}
#screen-mines .mx-board[data-n="7"] .mx-front{box-shadow:0 4px 0 #78b4e6,0 7px 10px rgba(20,40,120,.22),inset 0 2px 0 #ffffff}
#screen-mines .mx-board[data-n="7"] .mx-cell.safe .mx-back{box-shadow:0 4px 0 #1ea35d,0 7px 10px rgba(0,80,40,.22),inset 0 2px 0 rgba(255,255,255,.8)}
#screen-mines .mx-board[data-n="7"] .mx-cell.mine .mx-back{box-shadow:0 4px 0 #1b0f4f,0 7px 10px rgba(8,37,71,.3),inset 0 2px 0 rgba(255,255,255,.3)}
#screen-mines .mx-board[data-n="10"]{gap:4px;padding:8px;border-radius:22px}
#screen-mines .mx-board[data-n="10"] .mx-front,#screen-mines .mx-board[data-n="10"] .mx-back{border-radius:8px}
#screen-mines .mx-board[data-n="10"] .mx-front{box-shadow:0 3px 0 #78b4e6,0 5px 7px rgba(20,40,120,.2),inset 0 1px 0 #ffffff}
#screen-mines .mx-board[data-n="10"] .mx-cell.safe .mx-back{box-shadow:0 3px 0 #1ea35d,0 5px 7px rgba(0,80,40,.2),inset 0 1px 0 rgba(255,255,255,.8)}
#screen-mines .mx-board[data-n="10"] .mx-cell.mine .mx-back{box-shadow:0 3px 0 #1b0f4f,0 5px 7px rgba(8,37,71,.3),inset 0 1px 0 rgba(255,255,255,.3)}
#screen-mines .mx-board[data-n="10"] .mx-cell:not(:disabled):active .mx-front{transform:translateY(2px)}
#screen-mines .mx-board[data-n="10"] .mx-front svg{width:62%;height:62%}
.mx-banner{display:block;width:100%;aspect-ratio:2138/560;object-fit:cover;border-radius:22px;box-shadow:0 8px 22px rgba(30,40,140,.28)}
.hub-hero.hub-banner{display:block;padding:0;min-height:0;aspect-ratio:2138/735;background:#1a72d7;border-radius:24px;box-shadow:0 12px 28px rgba(25,109,204,.42)}
.hub-hero.hub-banner::before{display:none}
.hub-hero.hub-banner img{display:block;width:100%;height:100%;object-fit:cover;border-radius:24px}
.mx-size-box{padding:12px;border-radius:20px;background:#f6f4ff;border:2px solid #e3defc}
.mx-sizes{display:flex;gap:8px}
.mx-sizes button{flex:1;height:44px;border:2px solid #dfe6ff;border-radius:13px;background:#ffffff;color:#5560c8;font-size:14px;font-weight:950;transition:transform .08s}
.mx-sizes button:active{transform:scale(.95)}
.mx-sizes button.on{background:linear-gradient(180deg,#76aeee,#3889e6);border-color:#3889e6;color:#092a50;box-shadow:0 3px 0 #1663ba}
#screen-mines .mx-sheet{max-height:92vh;overflow-y:auto}
</style>

<style id="v4-hub-admin">
/* ===== ГЛАВНЫЙ ЭКРАН ===== */
.hub-hero,.hub-pvp{position:relative;display:flex;align-items:center;justify-content:space-between;gap:10px;border-radius:26px;padding:18px;margin:0 0 14px;overflow:hidden;cursor:pointer;transition:transform .15s,box-shadow .15s}
.hub-hero:active,.hub-pvp:active{transform:scale(.975)}
.hub-hero{min-height:165px;background:linear-gradient(135deg,#38b6ff,#7a6cff 55%,#7bb1ee);box-shadow:0 14px 30px rgba(110,90,255,.38)}
.hub-pvp{min-height:112px;background:linear-gradient(135deg,#5298e9,#60a1eb 60%,#60a1eb);box-shadow:0 14px 30px rgba(99,162,235,.32)}
.hub-hero::before,.hub-pvp::before{content:"";position:absolute;right:-30px;top:-40px;width:150px;height:150px;border-radius:50%;background:rgba(255,255,255,.18)}
.hub-txt{position:relative;z-index:1;max-width:62%}
.hub-txt h3{margin:8px 0 4px;font-size:27px;font-weight:950;color:#ffffff !important;text-shadow:0 3px 8px rgba(0,0,0,.25);letter-spacing:.02em}
.hub-txt p{margin:0 0 10px;font-size:12px;font-weight:800;color:rgba(255,255,255,.95) !important;line-height:1.35}
.hub-badge{display:inline-block;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,.28);color:#ffffff;font-size:11px;font-weight:950}
.hub-badge.live{background:rgba(40,220,120,.9)}
.hub-play{display:inline-block;padding:9px 16px;border-radius:14px;background:linear-gradient(180deg,#76aeee,#3889e6);color:#092a50;font-size:13px;font-weight:950;box-shadow:0 4px 0 #1663ba}
.hub-art{position:relative;z-index:1;display:grid;grid-template-columns:repeat(2,56px);gap:8px}
.hub-art i{width:56px;height:56px;border-radius:16px;background:linear-gradient(160deg,#ffffff,#cdeaff);box-shadow:0 4px 0 #78b4e6,0 8px 14px rgba(20,40,120,.25);display:flex;align-items:center;justify-content:center;font-style:normal;font-size:28px;transform:rotate(var(--r));animation:hubFloat 3s ease-in-out infinite}
.hub-art i:nth-child(2){animation-delay:.4s}.hub-art i:nth-child(3){animation-delay:.8s}.hub-art i:nth-child(4){animation-delay:1.2s}
@keyframes hubFloat{0%,100%{transform:rotate(var(--r)) translateY(0)}50%{transform:rotate(var(--r)) translateY(-5px)}}
.hub-ic{position:relative;z-index:1;font-size:54px;filter:drop-shadow(0 6px 10px rgba(0,0,0,.25));animation:hubFloat 3s ease-in-out infinite;--r:0deg}
.hub-sub{margin:4px 2px 10px;font-size:13px;font-weight:950;letter-spacing:.06em;color:#7a6cff;text-transform:uppercase}
.game-card.soon{position:relative;filter:grayscale(.7) brightness(.97);opacity:.78}
.game-card.soon::after{content:"СКОРО";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-8deg);padding:6px 14px;border-radius:999px;background:rgba(40,30,110,.85);color:#ffffff;font-size:13px;font-weight:950;letter-spacing:.08em;box-shadow:0 4px 12px rgba(0,0,0,.3)}
.soon-cover{margin:30px 6px;padding:34px 20px;border-radius:26px;text-align:center;background:linear-gradient(160deg,#ffffff,#eef1ff);box-shadow:0 12px 30px rgba(110,90,255,.2)}
.soon-ic{font-size:60px;animation:hubFloat 3s ease-in-out infinite;--r:0deg}
.soon-cover b{display:block;font-size:20px;font-weight:950;color:#2b2d57;margin:8px 0 6px}
.soon-cover p{margin:0;font-size:13px;font-weight:700;color:#8a8fc0}
/* ===== АДМИНКА ===== */
.adm{position:fixed;inset:0;z-index:999;flex-direction:column;background:#12142b;color:#e8ebff}
.adm *{box-sizing:border-box}
.adm-top{display:flex;justify-content:space-between;align-items:center;padding:14px 16px;padding-top:max(14px,env(safe-area-inset-top));background:linear-gradient(135deg,#2a2f6b,#4a3d9a)}
.adm-top b{font-size:19px;font-weight:950;color:#5298e9}
.adm-top button{width:34px;height:34px;border:0;border-radius:50%;background:rgba(255,255,255,.18);color:#ffffff;font-size:16px;font-weight:900}
.adm-tabs{display:flex;gap:6px;padding:10px 12px;overflow-x:auto;background:#181b3a;scrollbar-width:none}
.adm-tabs::-webkit-scrollbar{display:none}
.adm-tabs button{flex:0 0 auto;padding:9px 14px;border:0;border-radius:12px;background:#22264d;color:#aab1d6;font-size:13px;font-weight:900}
.adm-tabs button.on{background:linear-gradient(180deg,#76aeee,#3889e6);color:#082341}
.adm-pane{display:none;flex:1;overflow-y:auto;padding:14px}
.adm-pane.on{display:block}
.adm .admin-stat-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.adm .admin-stat{background:#1d2142;border:1px solid #2d3360;border-radius:16px;padding:12px;color:#ffffff}
.adm .admin-stat small{display:block;font-size:11px;color:#8d95c4;font-weight:800}
.adm .admin-stat b{font-size:20px;font-weight:950}
.adm .admin-stat.g b{color:#4be08a}.adm .admin-stat.r b{color:#ff7a8a}.adm .admin-stat.y b{color:#5298e9}.adm .admin-stat.b b{color:#6fb8ff}
.adm-h{margin:16px 0 8px;font-size:13px;font-weight:950;color:#5298e9;letter-spacing:.05em;text-transform:uppercase}
.adm-card{background:#1d2142;border:1px solid #2d3360;border-radius:16px;padding:12px;color:#d6dbff;font-size:12px;font-weight:700}
.adm input,.adm select{width:100%;padding:12px;border:1px solid #343a70;border-radius:12px;background:#12142b;color:#ffffff;font-weight:800;font-size:14px}
.adm label{font-size:11px;color:#8d95c4;font-weight:800}
.adm-row2{display:flex;gap:8px;margin-bottom:10px}
.adm-row2 select{flex:0 0 40%}
.adm-list{display:grid;gap:8px}
.adm-btn{width:100%;padding:12px;border:0;border-radius:12px;background:#3b4190;color:#ffffff;font-weight:950;font-size:13px}
.adm-btn.green{background:linear-gradient(180deg,#43e08b,#19b863)}
.adm-btn.red{background:linear-gradient(180deg,#ff6b7d,#e23b55)}
.adm-p{display:flex;justify-content:space-between;align-items:center;gap:8px;background:#1d2142;border:1px solid #2d3360;border-radius:16px;padding:10px 12px}
.adm-p.ban{border-color:#e23b55}
.adm-av{width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#7a6cff,#38b6ff);display:flex;align-items:center;justify-content:center;font-weight:950;color:#ffffff;flex:0 0 auto}
.adm-pi{flex:1;min-width:0}
.adm-pi b{display:block;color:#ffffff;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.adm-pi small{color:#8d95c4;font-size:11px}
.adm-pb{font-weight:950;color:#4be08a;font-size:14px;margin-right:4px}
.adm-mini{padding:7px 10px;border:0;border-radius:10px;background:#3b4190;color:#ffffff;font-size:12px;font-weight:900}
.adm-quick{display:flex;gap:6px;margin-bottom:10px}
.adm-quick button{flex:1;padding:9px 0;border:0;border-radius:10px;font-weight:950;font-size:13px;color:#ffffff;background:#16a34a}
.adm-quick button.m{background:#dc2626}
.adm-g{margin-bottom:10px}
.adm-g table{width:100%;border-collapse:collapse;font-size:12px}
.adm-g td{padding:5px 0;border-bottom:1px solid #2d3360}
.adm-g td:last-child{text-align:right;font-weight:900}
.adm-g .gt{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:15px;font-weight:950;color:#ffffff}
.adm .admin-promo-row{background:#1d2142;border:1px solid #2d3360;color:#d6dbff}

/* ===== КЕЙСЫ (v23) ===== */
.cs-sub{margin:-2px 2px 14px;color:#0a2b51;font-size:12px;font-weight:800;line-height:1.4}
.cs-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.cs-card{position:relative;padding:14px 8px 12px;border-radius:22px;text-align:center;background:linear-gradient(160deg,#ffffff,#dfecfb);border:2px solid #6da8ec;box-shadow:0 6px 16px rgba(19,83,156,.14);cursor:pointer;transition:transform .15s}
.cs-card:active{transform:scale(.97)}
.cs-ic{height:92px;display:flex;align-items:center;justify-content:center;font-size:58px;filter:drop-shadow(0 8px 8px rgba(12,53,100,.28));animation:hubFloat 3s ease-in-out infinite;--r:0deg}
.cs-name{margin-top:6px;font-size:15px;font-weight:950;color:#05182d}
.cs-price{display:inline-block;margin-top:6px;padding:4px 14px;border-radius:999px;background:linear-gradient(135deg,#d9ffe2,#a7f3bd);border:1px solid #6bc987;color:#087b38;font-size:13px;font-weight:950}
.cs-range{margin-top:5px;font-size:10px;font-weight:850;color:#19569c}
.cs-preview{display:flex;justify-content:center;gap:8px;margin:6px 0 4px;min-height:96px}
.cs-preview .cs-tile{width:84px;height:92px;border-radius:20px;background:linear-gradient(160deg,#ffffff,#bfd9f7);border:2px solid #5097e9;box-shadow:0 8px 18px rgba(19,83,156,.25)}
.cs-preview .cs-tile:nth-child(1){transform:rotate(-9deg) translateY(10px)}
.cs-preview .cs-tile:nth-child(3){transform:rotate(9deg) translateY(10px)}
.cs-preview .cs-tile:nth-child(2){transform:translateY(-4px)}
.cs-title{font-size:27px;line-height:1.05;font-weight:1000;color:#05182d;margin:10px 2px 12px}
.cs-title small{display:block;margin-top:5px;font-size:13px;font-weight:900;color:#16a34a}
.cs-tile{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:8px 4px;box-sizing:border-box;border-radius:16px;background:#ffffff;border:2px solid #6da8ec;box-shadow:0 4px 10px rgba(19,83,156,.12)}
.cs-tile img{width:42px;height:42px;object-fit:contain}
.cs-tile b{font-size:15px;font-weight:1000;color:#05182d;line-height:1}
.cs-tile i{font-style:normal;font-size:9px;font-weight:900;color:#19569c}
.cs-coin{width:42px;height:42px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 35% 30%,#aacdf4,#1a74da 70%);color:#0d396c;font-size:22px;font-weight:1000;box-shadow:inset 0 -3px 0 rgba(16,71,133,.3),0 3px 6px rgba(16,71,133,.25)}
.cs-prizes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:14px}
.cs-prizes .cs-tile{height:92px}
.cs-ctrl{display:flex;gap:8px;align-items:center;margin-bottom:10px}
.cs-qty{flex:1;display:flex;padding:4px;border-radius:999px;background:rgba(255,255,255,.9);border:2px solid #6da8ec}
.cs-qty button{flex:1;border:0;padding:10px 0;border-radius:999px;background:transparent;color:#355780;font-size:13px;font-weight:950}
.cs-qty button.active{background:linear-gradient(135deg,#34d37a,#16a34a);color:#ffffff;box-shadow:0 3px 8px rgba(22,163,74,.3)}
.cs-turbo{border:2px solid #6da8ec;background:rgba(255,255,255,.9);color:#355780;padding:13px 14px;border-radius:999px;font-size:13px;font-weight:950;white-space:nowrap}
.cs-turbo.active{background:#b1d1f5;border-color:#1a74da;color:#0d396c}
.cs-open{width:100%;font-size:16px;font-weight:1000}
.cs-open:disabled{opacity:.6}
.cs-msg{min-height:18px;margin:2px 0 8px;text-align:center;font-size:12px;font-weight:900;color:#e11d48}
.cs-reel{position:relative;overflow:hidden;height:104px;margin-bottom:14px;border-radius:18px;background:rgba(255,255,255,.7);border:2px solid #6da8ec}
.cs-reel-track{display:flex;gap:8px;padding:6px;will-change:transform}
.cs-reel-track .cs-tile{flex:0 0 84px;height:88px}
.cs-reel-mark{position:absolute;z-index:3;left:50%;top:0;bottom:0;width:3px;margin-left:-1.5px;background:#16a34a;box-shadow:0 0 8px rgba(22,163,74,.7)}
.cs-modal{position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(3,14,26,.55)}
.cs-modal.active{display:flex}
.cs-modal-box{width:100%;max-width:380px;max-height:86vh;overflow:auto;padding:18px 14px;border-radius:26px;background:linear-gradient(160deg,#ffffff,#dfecfb);border:2px solid #6da8ec;box-shadow:0 20px 50px rgba(0,0,0,.35);animation:csPop .3s ease-out}
.cs-modal-head{text-align:center;font-size:20px;font-weight:1000;color:#05182d;margin-bottom:12px}
.cs-modal-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.cs-modal-grid .cs-tile{height:84px;animation:csPop .35s ease-out both}
.cs-modal-grid.one{grid-template-columns:1fr}
.cs-modal-grid.one .cs-tile{height:130px}
.cs-modal-total{margin:14px 0;text-align:center;font-size:16px;font-weight:1000;color:#16a34a}
.cs-modal-btns{display:grid;grid-template-columns:1fr 1fr;gap:8px}
@keyframes csPop{from{transform:scale(.6);opacity:0}to{transform:scale(1);opacity:1}}
</style>
<style>
/* ===== v24: уровни игр ===== */
.lvl-panel{margin:0 2px 12px;padding:12px 14px;border-radius:18px;background:#ffffff;border:2px solid rgba(122,108,255,.18);box-shadow:0 5px 14px rgba(73,55,130,.10)}
.lvl-row{display:flex;justify-content:space-between;align-items:center;font-size:15px;font-weight:950;color:#05182d}
.lvl-row span{font-size:13px;color:#7a6cff}
.lvl-bar{height:9px;border-radius:99px;background:#ece9ff;margin:9px 0 6px;overflow:hidden}
.lvl-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#7a6cff,#1c79e3);transition:width .4s}
.lvl-next{font-size:12px;font-weight:850;color:#8d86b8}
.game-card{position:relative}
.game-card.locked{filter:grayscale(.75) brightness(.96);opacity:.82}
.game-card.locked::after{content:attr(data-lock);position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:6px 12px;border-radius:999px;background:rgba(40,30,110,.9);color:#ffffff;font-size:12px;font-weight:950;white-space:nowrap;box-shadow:0 4px 12px rgba(0,0,0,.3)}
#lvl-profile{margin-top:4px;font-size:13px;font-weight:900;color:#7a6cff}
</style>
<style>
/* ===== v25: кейсы — картинки, рулетка в стиле референса ===== */
.cs-ic img{max-height:92px;max-width:100%;object-fit:contain;display:block;margin:0 auto}
.cs-stage{position:relative;margin:4px -6px 8px;padding:6px 0 4px}
.cs-pointer{position:absolute;left:50%;top:-2px;transform:translateX(-50%);z-index:20;width:0;height:0;border-left:11px solid transparent;border-right:11px solid transparent;border-top:15px solid #16a34a;filter:drop-shadow(0 3px 3px rgba(22,163,74,.45))}
.cs-reel2{position:relative;overflow:hidden;height:150px;border-radius:26px;background:radial-gradient(120% 140% at 50% 0%,#cee2f9 0%,#88b9f0 55%,#60a1eb 100%);border:3px solid #ffffff;box-shadow:inset 0 0 0 2px #5097e9,0 8px 20px rgba(14,61,115,.18)}
.cs-reel2::before,.cs-reel2::after{content:"";position:absolute;top:0;bottom:0;width:60px;z-index:15;pointer-events:none}
.cs-reel2::before{left:0;background:linear-gradient(90deg,rgba(136,185,240,.95),rgba(136,185,240,0))}
.cs-reel2::after{right:0;background:linear-gradient(270deg,rgba(136,185,240,.95),rgba(136,185,240,0))}
.cs-reel2 .cs-reel-track{position:absolute;left:0;top:0;bottom:0;display:flex;align-items:center;gap:12px;padding:0 8px;will-change:transform}
.cs-reel2 .cs-tile{flex:0 0 92px;height:116px;border-radius:22px;background:linear-gradient(160deg,#ffffff,#bfd9f7);border:2px solid #5097e9;box-shadow:0 8px 16px rgba(12,53,100,.22);will-change:transform}
.cs-reel2 .cs-tile.cs-win{box-shadow:0 0 0 4px #16a34a,0 0 26px rgba(22,163,74,.75);animation:csWin .5s ease-out both}
@keyframes csWin{0%{filter:brightness(1)}50%{filter:brightness(1.25)}100%{filter:brightness(1)}}
.cs-head{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;margin:6px 2px 12px}
.cs-head .cs-title{margin:0}
.cs-caseimg{width:96px;height:96px;object-fit:contain;filter:drop-shadow(0 8px 8px rgba(12,53,100,.3));flex:0 0 auto}
.cs-prizes .cs-tile{position:relative;height:100px}
.cs-prizes .cs-tile em{position:absolute;right:6px;top:5px;font-style:normal;font-size:10px;font-weight:950;color:#19569c;background:rgba(255,255,255,.85);padding:1px 6px;border-radius:99px}
</style>
<style>
/* === v25: тёмный 3D PvP === */
.hub-pvp-banner{background:#0a2a8a !important;box-shadow:0 14px 30px rgba(20,80,255,.45),0 0 0 2px rgba(120,180,255,.35) !important}
#screen-pvp{background:radial-gradient(ellipse 100% 55% at 50% 0%,#12307a 0%,#0a1638 50%,#060b1f 100%) !important}
#screen-pvp .game-top-bar{background:rgba(6,11,31,.92) !important;border-bottom:1px solid rgba(90,150,255,.35) !important;box-shadow:0 6px 18px rgba(0,0,0,.5)}
#screen-pvp .game-back-btn{color:#9cc8ff !important}
#screen-pvp .pv-kicker{color:#5ea2ff !important;text-shadow:0 0 10px rgba(60,140,255,.7)}
#screen-pvp .pv-title{color:#ffffff !important;text-shadow:0 3px 0 #0b2a7a,0 6px 16px rgba(30,100,255,.6)}
#screen-pvp .pv-round-pill,#screen-pvp .pv-status{background:linear-gradient(180deg,#152a63,#0b1740) !important;border:1px solid #2f5bc4 !important;color:#bcd6ff !important;box-shadow:0 5px 0 #050c26,0 10px 20px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.12)}
#screen-pvp .pv-round-pill b{color:#7cb8ff !important}
#screen-pvp .pv-status.win{background:linear-gradient(180deg,#0f5a3b,#093a27) !important;color:#9ff5c8 !important;border-color:#2fd48a !important}
#screen-pvp .pv-status.lose{background:linear-gradient(180deg,#14355a,#0a203a) !important;color:#ffb9c8 !important;border-color:#e0476b !important}
#screen-pvp .pv-wheel-card{background:linear-gradient(160deg,#16306e 0%,#0a1740 55%,#070f2c 100%) !important;border:1px solid #3a68d6 !important;border-radius:26px;box-shadow:0 8px 0 #040a22,0 18px 34px rgba(0,0,0,.6),inset 0 2px 0 rgba(255,255,255,.14),inset 0 -20px 40px rgba(0,0,0,.35)}
#screen-pvp .pv-wheelbox{perspective:900px}
#screen-pvp .pv-wheelbox canvas{box-shadow:0 14px 0 #050c28,0 24px 36px rgba(0,0,0,.7),0 0 0 6px #1d3f9e,0 0 0 9px #4d8dff,0 0 28px 10px rgba(60,130,255,.45) !important}
#screen-pvp .pv-pointer{border-top-color:#7cc4ff !important;filter:drop-shadow(0 0 8px #3b8bff) drop-shadow(0 4px 3px rgba(0,0,0,.6)) !important}
#screen-pvp .pv-center{background:radial-gradient(circle at 35% 28%,#3b6fe0,#12328a 62%,#0a1c55) !important;border:4px solid #7cb8ff !important;box-shadow:0 6px 0 #050c28,0 10px 22px rgba(0,0,0,.65),inset 0 2px 0 rgba(255,255,255,.35),inset 0 -8px 14px rgba(0,0,0,.4) !important}
#screen-pvp .pv-center small{color:#a9ceff !important}
#screen-pvp .pv-center b{color:#ffffff !important;text-shadow:0 2px 6px rgba(0,0,0,.6)}
#screen-pvp .pv-timer{color:#d6e6ff !important;text-shadow:0 2px 8px rgba(60,130,255,.6)}
#screen-pvp .pv-boost{color:#60a1eb !important}
#screen-pvp .pv-bet,#screen-pvp .pv-box{background:linear-gradient(180deg,#112456,#0a1738) !important;border:1px solid #2c54b8 !important;border-radius:20px;box-shadow:0 6px 0 #040a22,0 14px 26px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.1)}
#screen-pvp .pv-bet-top span,#screen-pvp .pv-box-heading span:first-child,#screen-pvp .pv-box-title{color:#8fbaff !important}
#screen-pvp .pv-min-label,#screen-pvp .pv-box-heading span:last-child{color:#5f86c9 !important}
#screen-pvp .pv-chips button,#screen-pvp .pv-bet-row .pv-adjust,#screen-pvp .pv-emos button{background:linear-gradient(180deg,#2450b5,#173a8a) !important;border:1px solid #5b95ff !important;color:#ffffff !important;box-shadow:0 3px 0 #0a1c55,0 6px 10px rgba(0,0,0,.4);border-radius:12px}
#screen-pvp .pv-chips button:active,#screen-pvp .pv-bet-row .pv-adjust:active,#screen-pvp .pv-emos button:active{transform:translateY(3px);box-shadow:0 0 0 #0a1c55}
#screen-pvp .pv-bet-row input{background:#050d26 !important;border:1px solid #3a68d6 !important;color:#ffffff !important;box-shadow:inset 0 3px 8px rgba(0,0,0,.6)}
#screen-pvp .pv-go{color:#ffffff !important;background:linear-gradient(180deg,#4d9bff,#1f5ce0 55%,#1745b8) !important;border-radius:18px;text-shadow:0 2px 0 rgba(0,0,0,.35);box-shadow:0 7px 0 #0b2a7a,0 16px 26px rgba(20,90,255,.5),inset 0 2px 0 rgba(255,255,255,.4) !important}
#screen-pvp .pv-go:active{transform:translateY(5px);box-shadow:0 2px 0 #0b2a7a,0 6px 12px rgba(20,90,255,.4) !important}
#screen-pvp .pv-go:disabled{background:linear-gradient(180deg,#44557f,#2d3a5c) !important;box-shadow:0 5px 0 #121a33 !important}
#screen-pvp .pv-note{color:#7ea6e8 !important}
#screen-pvp .pv-row{background:linear-gradient(180deg,#14295f,#0c1a43) !important;border:1px solid #284a9e !important;color:#e4efff !important;box-shadow:0 3px 0 #050c26}
#screen-pvp .pv-row .a{color:#7bb1ee !important}
#screen-pvp .pv-row .p{color:#8fb4f5 !important}
#screen-pvp .pv-row.me{outline:2px solid #5ea2ff !important}
#screen-pvp .pv-row.won{background:linear-gradient(180deg,#0f5a3b,#093a27) !important;outline:2px solid #2fd48a !important}
#screen-pvp .pv-empty{color:#6f93d6 !important}
.pv-av{border-color:#cfe3ff !important}
/* вагер */
.promo-wager-tag{display:inline-block;margin-top:4px;padding:2px 8px;border-radius:8px;background:#1d4ed8;color:#ffffff;font-weight:900;font-size:11px}
.wager-box{margin-top:10px;padding:10px 12px;border-radius:14px;background:linear-gradient(180deg,#e8f1ff,#cfe0ff);border:2px solid #7aa7ff;color:#12327a;font-weight:900;font-size:13px;display:none}
.wager-box.on{display:block}
.wager-bar{height:8px;border-radius:99px;background:#ffffff;margin-top:6px;overflow:hidden}
.wager-bar i{display:block;height:100%;background:linear-gradient(90deg,#3b82f6,#1d4ed8);border-radius:99px;transition:width .3s}
</style>
<style>
/* === v27: Мины — умеренный фон, без размытия, сундуки с анимацией открытия === */
#screen-mines.game-screen{background:radial-gradient(circle at 14% 8%,rgba(255,255,255,.16) 0 60px,transparent 62px),radial-gradient(circle at 90% 22%,rgba(255,255,255,.10) 0 90px,transparent 92px),radial-gradient(circle at 8% 80%,rgba(255,255,255,.08) 0 120px,transparent 122px),linear-gradient(180deg,#2d6cba 0%,#2f56a8 55%,#35408f 100%) !important}
.mx-top{background:rgba(24,44,110,.85) !important;-webkit-backdrop-filter:none !important;backdrop-filter:none !important;border-bottom:1px solid rgba(255,255,255,.2) !important}
#screen-mines .mx-board{background:rgba(255,255,255,.12) !important;border:2px solid rgba(255,255,255,.35) !important;-webkit-backdrop-filter:none !important;backdrop-filter:none !important;box-shadow:0 12px 28px rgba(10,20,80,.4) !important}
.mx-board.mx-idle{filter:none !important}
.mx-ladder,.mx-info{background:rgba(255,255,255,.14) !important;border-color:rgba(255,255,255,.3) !important}
.mx-win,.mx-sheet-wrap{-webkit-backdrop-filter:none !important;backdrop-filter:none !important}
/* клетка = сундук */
.mx-front{background:linear-gradient(160deg,#6ea8ff,#3f6fe0) !important;box-shadow:0 5px 0 #1f3f99,0 9px 14px rgba(10,20,80,.35),inset 0 2px 0 rgba(255,255,255,.5) !important;overflow:visible}
#screen-mines .mx-board[data-n="3"] .mx-front{box-shadow:0 6px 0 #1f3f99,0 10px 16px rgba(10,20,80,.35),inset 0 2px 0 rgba(255,255,255,.5) !important}
#screen-mines .mx-board[data-n="7"] .mx-front{box-shadow:0 4px 0 #1f3f99,0 7px 10px rgba(10,20,80,.3),inset 0 2px 0 rgba(255,255,255,.45) !important}
#screen-mines .mx-board[data-n="10"] .mx-front{box-shadow:0 3px 0 #1f3f99,0 5px 7px rgba(10,20,80,.3),inset 0 1px 0 rgba(255,255,255,.45) !important}
.mx-cell:not(:disabled):active .mx-front{box-shadow:0 1px 0 #1f3f99,0 3px 6px rgba(10,20,80,.3) !important}
.mx-chest{position:relative;width:78%;height:78%;perspective:260px}
.mx-chest svg{position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(0 3px 3px rgba(0,0,0,.35))}
.mx-lid{transform-origin:50% 50%;transition:transform .5s cubic-bezier(.3,1.3,.5,1),opacity .25s ease .35s}
.mx-body{transition:opacity .3s ease .45s}
.mx-burst{position:absolute;left:50%;top:42%;width:140%;height:140%;margin:-70% 0 0 -70%;border-radius:50%;background:radial-gradient(circle,rgba(161,199,243,.95) 0,rgba(81,152,233,.55) 35%,transparent 68%);opacity:0;transform:scale(.2);pointer-events:none;z-index:0}
.mx-cell.pending .mx-chest{animation:mxWobble .35s ease-in-out infinite alternate}
@keyframes mxWobble{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
/* без переворота: сундук открывается, под ним — награда */
.mx-inner,.mx-cell.open .mx-inner{transform:none !important;transition:none !important}
.mx-front,.mx-back{backface-visibility:visible !important;-webkit-backface-visibility:visible !important}
.mx-back{transform:scale(.4) !important;opacity:0;transition:transform .45s cubic-bezier(.3,1.6,.5,1) .3s,opacity .2s ease .3s}
.mx-cell.open .mx-back{transform:none !important;opacity:1}
.mx-cell.open.dim .mx-back{opacity:.6}
.mx-cell.open .mx-front{opacity:0;transform:scale(.85);transition:opacity .25s ease .4s,transform .3s ease .4s;pointer-events:none}
.mx-cell.open .mx-lid{transform:rotateX(78deg) translateY(-8%);opacity:0}
.mx-cell.open .mx-body{opacity:.2}
.mx-cell.open .mx-burst{animation:mxBurst .7s ease-out .1s forwards}
@keyframes mxBurst{0%{opacity:0;transform:scale(.2)}35%{opacity:1}100%{opacity:0;transform:scale(1.5)}}
.mx-cell.nt .mx-back,.mx-cell.nt .mx-front,.mx-cell.nt .mx-lid,.mx-cell.nt .mx-body{transition:none !important}
.mx-cell.nt .mx-burst{animation:none !important}
.mx-cell.hit .mx-back{animation:mxShake2 .45s .35s !important}
@keyframes mxShake2{0%,100%{translate:0}25%{translate:-5px}75%{translate:5px}}
.mx-cell.mine .mx-back{background:linear-gradient(160deg,#ff7a7a,#8a1a30) !important;box-shadow:0 5px 0 #4f0c1c,0 9px 14px rgba(4,18,35,.4),inset 0 2px 0 rgba(255,255,255,.35) !important}
.mx-cell.open:not(.nt){animation:mxPop .6s cubic-bezier(.3,1.5,.5,1) 0s 1 both !important}
@keyframes mxPop{0%{transform:scale(1)}30%{transform:scale(1.12)}100%{transform:scale(1)}}
.mx-cell.open::after{content:"";position:absolute;inset:0;border-radius:16px;border:3px solid rgba(255,255,255,.85);pointer-events:none;animation:mxRing .7s ease-out .35s forwards;opacity:0;z-index:2}
.mx-cell.safe::after{border-color:#6dffae}
.mx-cell.mine::after{border-color:#ff8a8a}
.mx-cell.dim::after,.mx-cell.nt::after{display:none}
@keyframes mxRing{0%{transform:scale(.9);opacity:1}100%{transform:scale(1.5);opacity:0}}
.mx-cell.safe .mx-back svg{animation:mxGem .6s cubic-bezier(.3,1.6,.5,1) .4s both}
@keyframes mxGem{from{transform:scale(.2) rotate(-40deg);opacity:0}to{transform:scale(1) rotate(0);opacity:1}}
.mx-cell.mine .mx-back svg{animation:mxBoom .5s ease-out .4s both}
@keyframes mxBoom{0%{transform:scale(.3)}60%{transform:scale(1.35)}100%{transform:scale(1)}}
.mx-cell.nt .mx-back svg{animation:none}

/* ===== UPGRADE v2 + LOGO v2 (override) ===== */
#screen-upgrade .upg-stage{position:relative;width:min(92%,340px);aspect-ratio:1;margin:8px auto 4px;border-radius:50%;background:radial-gradient(circle at 50% 36%,#101c2a 0%,#090f15 68%,#05070b 100%);box-shadow:0 18px 40px rgba(6,28,53,.35),inset 0 0 0 2px rgba(63,141,231,.18);transition:box-shadow .35s}
#screen-upgrade .upg-stage:has(.upg-rotor.won){box-shadow:0 0 0 3px #22c55e,0 0 44px rgba(34,197,94,.5)}
#screen-upgrade .upg-stage:has(.upg-rotor.lost){box-shadow:0 0 0 3px #ef4444,0 0 36px rgba(239,68,68,.4)}
.upg-svg,.upg-rotor{position:absolute;inset:0;width:100%;height:100%}
.upg-rotor{transform-origin:50% 50%;will-change:transform;pointer-events:none;filter:drop-shadow(0 3px 5px rgba(0,0,0,.55))}
@keyframes upgSpin{to{transform:rotate(360deg)}}
.upg-rotor.preview-spinning{animation:upgSpin .85s linear infinite}
.upg-face{position:absolute;inset:19%;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:2px}
.upg-emblem{width:24%;height:auto;margin-bottom:2px}
.upg-chance{color:#e3eefb;font-size:clamp(32px,11vw,46px);font-weight:1000;line-height:1}
.upg-mult{color:#3f8de7;font-size:15px;font-weight:950}
.upg-caption{color:#6b87a8;font-size:10px;font-weight:900;letter-spacing:1.2px}
#screen-upgrade .upgrade-content{gap:11px}
#upgrade-button{background:linear-gradient(135deg,#4f97e9,#1a72d7)!important;color:#041426!important;box-shadow:0 8px 22px rgba(21,90,169,.35)!important}
@media (prefers-reduced-motion:reduce){.upg-rotor.preview-spinning{animation-duration:2s}}
.logo-icon{width:46px!important;height:46px!important;border-radius:15px!important;background:linear-gradient(145deg,#08182b,#060a10)!important;box-shadow:0 6px 16px rgba(8,37,71,.35),inset 0 0 0 2px rgba(63,141,231,.55)!important;display:grid;place-items:center}
.logo-icon .logo-cloud-art{width:36px!important;height:36px!important}
.logo-text{font-size:21px!important;font-weight:1000!important;letter-spacing:1px!important;line-height:1;background:linear-gradient(180deg,#061d37,#1457a3);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent!important}
.logo-text small{-webkit-text-fill-color:#165fb2!important;font-size:10px!important;letter-spacing:3.4px!important;margin-top:3px!important}
</style>
<style id="tucha-v26">
/* ===== TUCHA SKY v26: свежая лавандово-небесная тема вместо жёлтой ===== */
:root{--bg1:#f1f3f7;--bg2:#e6eaf0;--ink:#23264d;--acc:#3390ec;--acc2:#5ab0ff;--line:#e3e7ee;--ok:#19c37d;--bad:#ff6b81;--gold:#1c78e2}
html,body{background:linear-gradient(180deg,var(--bg1),var(--bg2)) fixed!important;color:var(--ink)!important}
body::before{background:radial-gradient(circle,rgba(51,144,236,.16),transparent 70%)!important}
header{background:rgba(250,250,255,.88)!important;border-bottom:1px solid var(--line)!important}
.balance{border:2px solid var(--line)!important;box-shadow:0 4px 14px rgba(51,144,236,.14)!important;transition:transform .15s}
.balance:active{transform:scale(.95)}
.balance-icon{color:var(--gold)!important}
.logo-icon{background:linear-gradient(145deg,#3390ec,#5ab0ff)!important;box-shadow:0 6px 16px rgba(51,144,236,.4),inset 0 0 0 2px rgba(255,255,255,.55)!important;animation:tvFloat 3.2s ease-in-out infinite}
.logo-text{background:linear-gradient(180deg,#1f6fc5,#3390ec)!important;-webkit-background-clip:text!important;background-clip:text!important}
.logo-text small{-webkit-text-fill-color:#3390ec!important}
.panel,.grid,.tower-container,.mines-content .panel,.dice-panel,.upgrade-panel{border-color:var(--line)!important;box-shadow:0 8px 22px rgba(51,144,236,.1)!important}
body .game-screen{background:linear-gradient(180deg,var(--bg1),var(--bg2))!important;color:var(--ink)!important}
body .game-top-bar{background:rgba(250,250,255,.94)!important;border-bottom:1px solid var(--line)!important}
.game-back-btn{color:var(--acc)!important}
.game-card,.hub-hero.hub-banner{border-color:#ffffff!important;box-shadow:0 10px 26px rgba(51,144,236,.18)!important;transition:transform .18s,box-shadow .18s}
.hub-hero.hub-banner{background:#3390ec!important}
nav button.active{color:var(--acc)!important;filter:drop-shadow(0 2px 6px rgba(51,144,236,.35))!important}
nav button{transition:transform .15s,color .15s}nav button.active .nav-icon{animation:tvPop .35s}
.tab.active{animation:tvIn .3s ease-out}
.game-card:hover,.case-card:hover{transform:translateY(-3px)}
button:active{transition:transform .08s}
@keyframes tvIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes tvPop{0%{transform:scale(.7)}60%{transform:scale(1.25)}100%{transform:scale(1)}}
@keyframes tvFloat{50%{transform:translateY(-3px)}}
@keyframes tvShine{from{background-position:-200% 0}to{background-position:200% 0}}
@keyframes tvShake{20%,60%{transform:translateX(-5px)}40%,80%{transform:translateX(5px)}}
@keyframes tvBounce{0%{transform:scale(.3) rotate(-12deg)}60%{transform:scale(1.18) rotate(4deg)}100%{transform:none}}
/* Мины: приятные эффекты открытия */
#screen-mines .mx-cell.safe .mx-back{animation:tvBounce .45s cubic-bezier(.3,1.5,.5,1)}
#screen-mines .mx-cell.mine .mx-back{animation:tvShake .45s}
#screen-mines .mx-cell:not(:disabled) .mx-front{transition:transform .12s,filter .15s}
#screen-mines .mx-cell:not(:disabled):hover .mx-front{filter:brightness(1.08);transform:translateY(-2px)}
/* PvP: светлый дизайн */
body #screen-pvp{background:linear-gradient(180deg,#eef1f5,#e6eaf0)!important}
body #screen-pvp .game-top-bar{background:rgba(250,250,255,.95)!important;border-bottom:1px solid var(--line)!important;box-shadow:none!important}
body #screen-pvp .game-back-btn{color:var(--acc)!important}
body #screen-pvp .pv-kicker{color:var(--acc)!important;text-shadow:none!important}
body #screen-pvp .pv-title{color:var(--ink)!important;text-shadow:none!important}
body #screen-pvp .pv-round-pill,body #screen-pvp .pv-status{background:#ffffff!important;border:1px solid var(--line)!important;color:#4b4f8a!important;box-shadow:0 4px 12px rgba(51,144,236,.1)!important}
body #screen-pvp .pv-round-pill b{color:var(--acc)!important}
body #screen-pvp .pv-status.win{background:#e6fbf1!important;color:#0c8a55!important;border-color:#8fe3bd!important}
body #screen-pvp .pv-status.lose{background:#fff0f2!important;color:#d6405a!important;border-color:#ffb3bf!important}
body #screen-pvp .pv-wheel-card{background:linear-gradient(160deg,#ffffff,#eef3fa)!important;border:1px solid var(--line)!important;box-shadow:0 12px 30px rgba(51,144,236,.16)!important}
body #screen-pvp .pv-wheelbox canvas{box-shadow:0 8px 24px rgba(51,144,236,.3),0 0 0 6px #ffffff,0 0 0 9px #a8cdf3!important}
body #screen-pvp .pv-pointer{border-top-color:var(--acc)!important;filter:drop-shadow(0 3px 4px rgba(51,144,236,.5))!important}
body #screen-pvp .pv-center{background:radial-gradient(circle at 35% 28%,#ffffff,#e6f0fb)!important;border:4px solid #ffffff!important;box-shadow:0 6px 18px rgba(51,144,236,.3)!important}
body #screen-pvp .pv-center small{color:#7a7fb8!important}
body #screen-pvp .pv-center b{color:var(--ink)!important;text-shadow:none!important}
body #screen-pvp .pv-timer{color:#4b4f8a!important;text-shadow:none!important}
body #screen-pvp .pv-boost{color:#186ac7!important}
body #screen-pvp .pv-bet,body #screen-pvp .pv-box{background:#ffffff!important;border:1px solid var(--line)!important;box-shadow:0 6px 18px rgba(51,144,236,.1)!important}
body #screen-pvp .pv-bet-top span,body #screen-pvp .pv-box-heading span:first-child,body #screen-pvp .pv-box-title{color:var(--acc)!important}
body #screen-pvp .pv-min-label,body #screen-pvp .pv-box-heading span:last-child{color:#9a9ed0!important}
body #screen-pvp .pv-chips button,body #screen-pvp .pv-bet-row .pv-adjust,body #screen-pvp .pv-emos button{background:#eaf3ff!important;border:1px solid #bcd8f8!important;color:#1f6fc5!important;box-shadow:0 3px 0 #cfe3fa!important}
body #screen-pvp .pv-bet-row input{background:#f7f8ff!important;border:1px solid var(--line)!important;color:var(--ink)!important;box-shadow:none!important}
body #screen-pvp .pv-go{background:linear-gradient(180deg,#5aa9f5,#3390ec)!important;color:#ffffff!important;box-shadow:0 6px 0 #1f6fc5,0 14px 22px rgba(51,144,236,.35)!important}
body #screen-pvp .pv-go:not(:disabled){background-image:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.35) 50%,transparent 70%),linear-gradient(180deg,#5aa9f5,#3390ec)!important;background-size:200% 100%,100% 100%!important;animation:tvShine 2.6s linear infinite}
body #screen-pvp .pv-go:disabled{background:#c9cbe6!important;box-shadow:0 5px 0 #aeb1d4!important}
body #screen-pvp .pv-note{color:#7a7fb8!important}
body #screen-pvp .pv-row{background:#f7f8ff!important;border:1px solid var(--line)!important;color:var(--ink)!important;box-shadow:none!important}
body #screen-pvp .pv-row .a{color:#1766c1!important}body #screen-pvp .pv-row .p{color:#7a7fb8!important}
body #screen-pvp .pv-row.me{outline:2px solid var(--acc)!important}
body #screen-pvp .pv-row.won{background:#e6fbf1!important;outline:2px solid var(--ok)!important}
body #screen-pvp .pv-empty{color:#9a9ed0!important}
#pv-cancel{display:none;width:100%;margin-top:-4px;padding:13px;border:2px solid #ffb3bf;border-radius:16px;background:#fff0f2;color:#d6405a;font-weight:900;font-size:14px;transition:transform .1s}
#pv-cancel:active{transform:scale(.97)}#pv-cancel.on{display:block;animation:tvIn .25s}
</style>

<style id="tucha-v27">
/* ===== v27: светлый стиль как на референсе (голубой + белые карточки + узор) ===== */
:root{--acc:#3390ec;--acc2:#5ab0ff;--line:#e3e7ee;--ink:#14161a}
html,body{background-color:#eef1f5!important;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' fill='none' stroke='%23c7ccd6' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round' opacity='.55'%3E%3Ccircle cx='28' cy='30' r='11'/%3E%3Cpath d='M92 22l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z'/%3E%3Crect x='136' y='20' width='24' height='24' rx='6'/%3E%3Cpath d='M20 92h26M33 79v26'/%3E%3Cpath d='M84 96q12-16 24 0t24 0'/%3E%3Ccircle cx='156' cy='100' r='8'/%3E%3Cpath d='M30 150l12-14 12 14z'/%3E%3Crect x='86' y='136' width='22' height='22' rx='11'/%3E%3Cpath d='M140 140l18 18M158 140l-18 18'/%3E%3C/svg%3E")!important;background-attachment:fixed!important}
body::before{display:none!important}
body .game-screen{background-color:#eef1f5!important;background-image:inherit!important}
body #screen-pvp{background:#eef1f5!important}
body .game-top-bar,header{background:rgba(255,255,255,.9)!important}
/* Нижнее меню — плавающая «таблетка» */
nav{left:12px!important;right:12px!important;bottom:calc(10px + env(safe-area-inset-bottom))!important;padding:7px!important;border:0!important;border-radius:28px!important;background:rgba(255,255,255,.94)!important;box-shadow:0 10px 30px rgba(30,45,80,.16)!important}
nav button{border-radius:22px!important;padding:7px 2px!important;color:#7d8696!important}
nav button.active{color:var(--acc)!important;background:#eaf3ff!important;filter:none!important}
.primary{background:linear-gradient(180deg,#4aa3f5,#3390ec)!important;box-shadow:0 8px 20px rgba(51,144,236,.32)!important;border-radius:999px!important}
/* ===== АПГРЕЙД ===== */
#screen-upgrade .game-back-btn{font-size:26px!important;font-weight:900!important;color:#000000!important;padding:0!important}
#screen-upgrade .upgrade-content{padding:8px 14px 120px}
#screen-upgrade .upg-stage{background:radial-gradient(circle at 50% 40%,#1c1d22,#0b0c0f 70%)!important;box-shadow:0 14px 34px rgba(20,25,40,.35),inset 0 0 0 3px #26272d!important}
#screen-upgrade circle[stroke="#2c2411"]{stroke:#17181c}
#screen-upgrade #upg-arc{stroke:#3390ec;stroke-linecap:round;filter:drop-shadow(0 0 6px rgba(51,144,236,.8))}
#screen-upgrade circle[fill="#15110a"]{fill:#0d0e11;stroke:rgba(255,255,255,.06)}
#screen-upgrade #upg-ticks *{stroke:#3a3c45;fill:#3a3c45}
#screen-upgrade .upg-rotor polygon{fill:#ffffff;stroke:#ffffff}
#screen-upgrade .upg-emblem{display:none}
#screen-upgrade .upg-chance{color:#ffffff;font-size:clamp(40px,14vw,58px);letter-spacing:-1px}
#screen-upgrade .upg-mult{color:#8fc6ff;font-size:14px}
#screen-upgrade .upg-caption{color:#ff6b5e;font-size:11px}
#screen-upgrade .upgrade-mode-switch{background:#ffffff!important;border:0!important;border-radius:999px!important;box-shadow:0 4px 14px rgba(30,45,80,.07)}
#screen-upgrade .upgrade-mode-btn{border-radius:999px!important;color:#7d8696!important}
#screen-upgrade .upgrade-mode-btn.active{background:var(--acc)!important;color:#ffffff!important;box-shadow:0 4px 12px rgba(51,144,236,.35)!important}
#screen-upgrade .upgrade-control-card,#screen-upgrade .upgrade-gift-panel,#screen-upgrade .upgrade-range-card,#screen-upgrade .upgrade-stat,#screen-upgrade .upgrade-result{background:#ffffff!important;border:0!important;border-radius:24px!important;box-shadow:0 6px 20px rgba(30,45,80,.07)!important}
#screen-upgrade .upgrade-control-label,#screen-upgrade .upgrade-range-label,#screen-upgrade .upgrade-stat-label{color:#8a93a3!important;font-weight:700!important}
#screen-upgrade .upgrade-range-label b{color:var(--ink)!important}
#screen-upgrade .upgrade-step-btn,#screen-upgrade .upgrade-mini-btn{background:#eef1f5!important;border:0!important;border-radius:999px!important;color:#2b2f38!important;font-weight:800!important}
#screen-upgrade .upgrade-bet-input{color:var(--ink)!important}
#screen-upgrade .upgrade-gift-choice{border-color:#e6eaf0!important;background:#f6f8fb!important;border-radius:18px!important}
#screen-upgrade .upgrade-gift-choice.selected{border-color:var(--acc)!important;background:#eaf3ff!important}
#screen-upgrade input[type=range]{accent-color:var(--acc)}
#screen-upgrade .upgrade-speed button{border-radius:999px!important}
#screen-upgrade .upgrade-speed button.active{background:var(--acc)!important;color:#ffffff!important}
#screen-upgrade .upgrade-action{position:relative;padding:18px!important;font-size:16px!important;letter-spacing:.3px}
#screen-upgrade .upgrade-action:not(:disabled){background-image:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.35) 50%,transparent 70%),linear-gradient(180deg,#4aa3f5,#3390ec)!important;background-size:200% 100%,100% 100%!important;animation:tvShine 2.8s linear infinite}
</style>


<style id="tucha-redesign-2026">
:root{
  --app-bg:#f5f6f8;--surface:#ffffff;--surface-soft:#f0f1f3;--ink:#171a21;
  --muted:#858b96;--line:#e4e6ea;--blue:#35a9e8;--blue-dark:#168bd0;
  --green:#20b878;--shadow:0 8px 24px rgba(25,35,55,.07);
}
html,body{background:var(--app-bg)!important;color:var(--ink)!important}
body::before{display:none!important}
#main-header{
 position:fixed!important;left:0;right:0;top:0;width:100%;height:calc(62px + env(safe-area-inset-top,0px));
 padding:calc(8px + env(safe-area-inset-top,0px)) 14px 8px!important;
 display:flex;align-items:center;justify-content:space-between;gap:10px;
 background:rgba(255,255,255,.96)!important;border:0!important;
 border-bottom:1px solid var(--line)!important;box-shadow:0 3px 14px rgba(20,30,50,.04);
 backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);
}
.top-profile,.top-balance{height:44px;display:flex;align-items:center;border:1px solid var(--line);background:#ffffff;border-radius:24px;box-shadow:0 2px 8px rgba(20,30,50,.04)}
.top-profile{min-width:0;max-width:62%;gap:9px;padding:4px 13px 4px 5px;color:var(--ink);cursor:pointer}
.top-avatar{width:34px;height:34px;flex:0 0 34px;border-radius:50%;overflow:hidden;display:grid;place-items:center;background:#e9edf2;font-size:18px}
.top-avatar img{width:100%;height:100%;object-fit:cover;border-radius:50%}
.top-username{font-size:14px;font-weight:850;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.top-balance{gap:8px;padding:4px 5px 4px 10px;color:var(--ink);font-size:15px;font-weight:900;cursor:pointer}
.dollar-coin{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(145deg,#6ee7b7,#16a56d);color:#ffffff;font-size:17px;font-weight:1000;box-shadow:inset 0 1px 2px #ffffff80,0 2px 5px #16a56d35}
.balance-plus{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:#1a72d7;color:#151515;font-size:23px;font-weight:800;line-height:1}
#main-content{padding-top:78px!important}
main{background:transparent!important}
.games-header{color:var(--ink)!important;font-size:25px!important}
.hub-sub{color:var(--muted)!important}
.panel,.case-card,.case-detail-card,.dice-result-wrapper,.roulette-stage,.promo-card,.inventory-item{
 background:#ffffff!important;border:1px solid var(--line)!important;box-shadow:var(--shadow)!important;color:var(--ink)!important
}
.primary,.primary.green,.primary.gold,.primary.red{
 background:linear-gradient(180deg,#43b4ef,#299bdc)!important;color:#ffffff!important;
 border:0!important;box-shadow:0 5px 0 #1682bd,0 8px 18px rgba(41,155,220,.18)!important;
 text-shadow:none!important
}
.primary:active{transform:translateY(2px)!important;box-shadow:0 2px 0 #1682bd!important}
input[type="number"],.promo-input{background:#f5f6f8!important;border:1px solid var(--line)!important;color:var(--ink)!important}
.balance{background:#ffffff!important;border:1px solid var(--line)!important;box-shadow:none!important;color:var(--ink)!important}
.balance-icon{color:#16a56d!important;filter:none!important}
.game-screen{
 top:calc(62px + env(safe-area-inset-top,0px))!important;bottom:0!important;height:auto!important;
 background:var(--app-bg)!important;color:var(--ink)!important;z-index:150!important
}
.game-screen .panel,.game-screen .game-top-bar,.game-screen .roulette-stage,
.game-screen .dice-result-wrapper{color:var(--ink)!important}
.game-screen .game-top-bar{padding-top:8px!important}
.game-screen input[type="number"]{background:#f5f6f8!important;border:1px solid var(--line)!important;color:var(--ink)!important}
.game-top-bar,.mx-top{
 position:sticky!important;top:0!important;padding-top:8px!important;background:rgba(255,255,255,.96)!important;
 color:var(--ink)!important;border-bottom:1px solid var(--line)!important;box-shadow:0 2px 10px #17203308!important;
 backdrop-filter:blur(12px)!important
}
.game-back-btn,.mx-backbtn{color:#242a34!important}
.game-top-bar .balance,.mx-bal{display:none!important}
.crash-sky{background:linear-gradient(180deg,#dff2ff,#f5f6f8)!important}
.crash-circle-val{color:#168bd0!important;text-shadow:none!important}
.crash-circle-sub{color:#4e6d83!important;text-shadow:none!important}
#screen-mines.game-screen{
 background:#f5f6f8!important;overflow-y:auto!important
}
#screen-mines .mx-wrap{max-width:520px;padding:12px 16px 34px!important;gap:13px!important}
#screen-mines .mx-banner{display:none!important}
#screen-mines .mx-board{
 background:#ffffff!important;border:0!important;border-radius:24px!important;padding:10px!important;
 gap:9px!important;box-shadow:0 6px 22px rgba(20,30,50,.055)!important;filter:none!important
}
#screen-mines .mx-front{
 background:#eff0f2!important;border:0!important;border-radius:17px!important;
 box-shadow:none!important;overflow:hidden!important
}
#screen-mines .mx-front .mx-chest{opacity:0;transform:scale(.7)}
#screen-mines .mx-cell.pending .mx-front .mx-chest{opacity:1;transform:scale(1)}
#screen-mines .mx-back{
 border-radius:17px!important;box-shadow:none!important;background:#e4f5ff!important
}
#screen-mines .mx-cell.safe .mx-back{
 background:linear-gradient(145deg,#e2f7ee,#b9efd5)!important;
 box-shadow:inset 0 0 0 1px #9ee4c1!important
}
#screen-mines .mx-cell.mine .mx-back{
 background:linear-gradient(145deg,#ffe4e5,#ffc4c8)!important;
 box-shadow:inset 0 0 0 1px #ffb1b8!important
}
#screen-mines .mx-cell.safe .mx-back .mx-chest{width:76%;height:76%}
#screen-mines .mx-cell.safe .mx-back .mx-body{opacity:1}
#screen-mines .mx-cell.safe .mx-back .mx-lid{animation:mxChestOpen .55s cubic-bezier(.2,1.5,.4,1) .12s both}
@keyframes mxChestOpen{0%{transform:rotateX(0)}70%{transform:rotateX(92deg) translateY(-10%)}100%{transform:rotateX(78deg) translateY(-8%)}}
.mx-bomb-gif{font-size:clamp(21px,5vw,34px);line-height:1;filter:drop-shadow(0 3px 3px #a33a3a30);animation:mxBombReveal .55s cubic-bezier(.2,1.6,.4,1) both}
@keyframes mxBombReveal{0%{transform:scale(.15) rotate(-45deg);opacity:0}65%{transform:scale(1.25) rotate(12deg);opacity:1}100%{transform:scale(1) rotate(0)}}
#screen-mines .mx-ladder{background:#ffffff!important;border:1px solid var(--line)!important;border-radius:16px!important;padding:7px!important}
#screen-mines .mx-step{background:#f0f1f3!important;color:#737b87!important}
#screen-mines .mx-step.on{background:#e0f2ff!important;color:#087fbd!important;box-shadow:none!important;transform:none!important}
#screen-mines .mx-step .mx-dot{background:linear-gradient(145deg,#8bd5ff,#269de0)!important}
#screen-mines .mx-info{background:#ffffff!important;color:#4d5663!important;text-shadow:none!important;border:1px solid var(--line)!important}
#screen-mines .mx-info.win{background:#e7f8ef!important;color:#168653!important}
#screen-mines .mx-info.lose{background:#fff0f0!important;color:#d43b4c!important}
#screen-mines .mx-btn{
 background:linear-gradient(180deg,#43b4ef,#299bdc)!important;color:#ffffff!important;
 border-radius:18px!important;box-shadow:0 5px 0 #1682bd,0 8px 18px rgba(41,155,220,.16)!important
}
#screen-mines .mx-btn.green{background:linear-gradient(180deg,#36ce8b,#19ad70)!important;box-shadow:0 5px 0 #118556!important}
#screen-mines .mx-hint,#screen-mines .mx-hist-h{color:#89919c!important;text-shadow:none!important}
#screen-mines .mx-row{background:#ffffff!important;border:1px solid var(--line)!important;box-shadow:none!important}
#screen-mines .mx-row b{color:var(--ink)!important}
#screen-mines .mx-row small{color:var(--muted)!important}
#screen-mines .mx-sheet{border-radius:26px 26px 0 0!important;background:#ffffff!important;color:var(--ink)!important;box-shadow:0 -10px 35px #17203318!important}
#screen-mines .mx-sheet-t,#screen-mines .mx-mines-head b{color:var(--ink)!important}
#screen-mines .mx-bet-box,#screen-mines .mx-size-box,#screen-mines .mx-mines-box{background:#f5f6f8!important;border:1px solid var(--line)!important}
#screen-mines .mx-bet-box i{color:#159c6a!important}
#screen-mines #mx-bet{color:var(--ink)!important}
#screen-mines .mx-chips button,#screen-mines .mx-sizes button{background:#ffffff!important;border:1px solid var(--line)!important;color:#596270!important}
#screen-mines .mx-sizes button.on{background:#e1f3ff!important;border-color:#52b7ed!important;color:#087fbd!important;box-shadow:none!important}
#screen-mines .mx-badge{background:#dff2ff!important;color:#087fbd!important}
#screen-mines #mx-slider{accent-color:#299bdc!important}
#screen-mines .mx-win-card{background:linear-gradient(160deg,#43b4ef,#168bd0)!important;box-shadow:0 20px 60px #168bd044!important}
#screen-mines .mx-win-ic{font-size:62px}
#screen-mines .mx-board[data-n="3"]{gap:10px!important;padding:10px!important}
#screen-mines .mx-board[data-n="7"]{gap:6px!important;padding:8px!important}
#screen-mines .mx-board[data-n="10"]{gap:4px!important;padding:6px!important}
#screen-mines .mx-board[data-n="7"] .mx-front,#screen-mines .mx-board[data-n="10"] .mx-front,
#screen-mines .mx-board[data-n="7"] .mx-back,#screen-mines .mx-board[data-n="10"] .mx-back{border-radius:10px!important}
#screen-cases .cs-sub{color:var(--muted)!important}
#screen-cases .cs-card,.cs-card{background:#ffffff!important;border:1px solid var(--line)!important;box-shadow:var(--shadow)!important}
.cs-card{border-radius:22px!important}
.cs-price{background:#e6f6ee!important;color:#138b5c!important;border:1px solid #c9eddb!important}
#cs-detail{color:var(--ink)!important}
#cs-reel{background:#f0f1f3!important;border:1px solid var(--line)!important;border-radius:20px!important}
.cs-tile{background:#ffffff!important;border:1px solid #e7e9ed!important;box-shadow:0 5px 12px #17203312!important}
#cs-open{background:linear-gradient(180deg,#43b4ef,#299bdc)!important;color:#ffffff!important;box-shadow:0 5px 0 #1682bd!important}
#cs-modal .cs-modal-card{background:#ffffff!important;color:var(--ink)!important}
.profile-level-panel{margin:14px 0 4px!important;text-align:left}
#tab-profile .panel{color:var(--ink)!important}
#tab-profile #lvl-profile{color:#7a8491!important;font-size:13px;font-weight:800;margin-top:7px}
#tab-profile .balance{color:var(--ink)!important}
nav#main-nav{background:rgba(255,255,255,.97)!important;border-top:1px solid var(--line)!important;box-shadow:0 -5px 20px #1720330a!important}
nav#main-nav button{color:#89919c!important}
nav#main-nav button.active{color:#168bd0!important}
@media(max-width:380px){
 .top-username{font-size:12px}
 .top-profile{max-width:58%}
 #screen-mines .mx-board{gap:6px!important;padding:8px!important}
 #screen-mines .mx-front,#screen-mines .mx-back{border-radius:13px!important}
}
</style>


<style id="tucha-mines-screenshot-layout">
/* Mines: clean 5x5 starting grid, matching the supplied reference image. */
#screen-mines .mx-wrap{width:100%!important;max-width:520px!important;padding:12px 26px 34px!important;gap:12px!important}
#screen-mines .mx-board{
  width:100%!important;display:grid!important;grid-template-columns:repeat(var(--n,5),minmax(0,1fr))!important;
  gap:10px!important;padding:0!important;margin:0!important;border:0!important;border-radius:0!important;
  background:transparent!important;box-shadow:none!important;filter:none!important;backdrop-filter:none!important;
}
#screen-mines .mx-cell{width:100%!important;aspect-ratio:1/1!important;min-width:0!important;}
#screen-mines .mx-front{
  background:#f0f0f0!important;border:0!important;border-radius:20px!important;
  box-shadow:none!important;overflow:hidden!important;transform:none;
}
#screen-mines .mx-cell:not(:disabled):active .mx-front{transform:scale(.96)!important;box-shadow:none!important}
#screen-mines .mx-cell:not(:disabled):hover .mx-front{filter:brightness(.98)!important}
/* Closed cells stay completely empty. The chest appears only while a tap is being processed. */
#screen-mines .mx-front .mx-chest{opacity:0!important;transform:scale(.65)!important;transition:opacity .18s ease,transform .22s ease!important}
#screen-mines .mx-cell.pending .mx-front .mx-chest{opacity:1!important;transform:scale(1)!important}
#screen-mines .mx-cell.open .mx-front{opacity:0!important;pointer-events:none!important}
#screen-mines .mx-back{border-radius:20px!important;box-shadow:none!important}
#screen-mines .mx-cell.safe .mx-back{background:#e7f8ef!important}
#screen-mines .mx-cell.mine .mx-back{background:#fff0f0!important}
@media(max-width:390px){
  #screen-mines .mx-wrap{padding-left:20px!important;padding-right:20px!important}
  #screen-mines .mx-board{gap:8px!important}
  #screen-mines .mx-front,#screen-mines .mx-back{border-radius:17px!important}
}
</style>

<style id="crash-old">
/* ===== CRASH (RACKET) ===== */
.crash-sky {
    flex: 1; position: relative; background: linear-gradient(180deg, #71b4f5 0%, #a1d1fa 40%, #bdd8f6 100%);
    display: flex; flex-direction: column; justify-content: center; align-items: center; overflow: hidden;
    padding-bottom: 20px; min-height: 280px;
}
.cloud { position: absolute; font-size: 80px; opacity: 0.8; filter: blur(2px); user-select: none; pointer-events: none; }
.cloud-1 { top: 10%; left: -10%; animation: floatCloud 20s linear infinite; }
.cloud-2 { top: 30%; right: -20%; animation: floatCloud 25s linear infinite reverse; font-size: 60px; }
.cloud-3 { top: 60%; left: 10%; animation: floatCloud 30s linear infinite; font-size: 50px; opacity: 0.6; }
@keyframes floatCloud { 0% { transform: translateX(0); } 100% { transform: translateX(120vw); } }

.crash-area {
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    position: relative; z-index: 5;
}
.crash-rocket-img {
    width: 140px; height: 140px; object-fit: contain;
    filter: drop-shadow(0 12px 20px rgba(0,0,0,0.18)); transition: transform 0.15s ease-out;
}
.crash-circle-val {
    font-size: 52px; font-weight: 950; color: #ffffff; text-shadow: 0 4px 18px rgba(0,0,0,0.25);
    line-height: 1; text-align: center; margin-top: 15px;
}
.crash-circle-sub { 
    font-size: 14px; font-weight: 950; color: rgba(255,255,255,0.95); 
    letter-spacing: 1.2px; margin-top: 6px; text-shadow: 0 2px 8px rgba(0,0,0,0.2); 
}

.crash-history-pills {
    display: flex; gap: 8px; overflow-x: auto; padding: 0 16px 20px;
    scrollbar-width: none; align-items: center; z-index: 5;
}
.crash-history-pills::-webkit-scrollbar { display: none; }
.history-pill {
    padding: 8px 14px; border-radius: 12px; font-size: 13px; font-weight: 950; white-space: nowrap;
    box-shadow: 0 4px 10px rgba(0,0,0,0.08);
}
.pill-low { background: #ffe3e3; color: #e11d48; }
.pill-mid { background: #dbeafe; color: #2563eb; }
.pill-high { background: #eaf2fc; color: #3f8de7; }
.pill-epic { background: #d9e8fa; color: #1b74da; }

.crash-bottom-ui {
    padding: 0 16px 20px; display: flex; flex-direction: column; gap: 12px; z-index: 5;
}
.btn-crash-blue {
    background: linear-gradient(180deg, #4da9ff, #2563eb); box-shadow: 0 8px 25px rgba(37,99,235, 0.4);
    border: none; border-radius: 20px; padding: 20px; color: white; font-size: 18px; font-weight: 950;
    transition: transform 0.1s, filter 0.1s;
}
.btn-crash-blue:active { transform: scale(0.96); }
.btn-crash-blue:disabled { opacity: 0.6; pointer-events: none; }

.crash-players-status {
    text-align: center; font-size: 14px; font-weight: 900; color: #05182d; margin-top: 5px;
    background: rgba(255,255,255, 0.4); padding: 10px; border-radius: 16px;
}

/* ===== MINES REDESIGN ===== */
.mines-content { padding: 16px; display: flex; flex-direction: column; gap: 16px; }
</style>

<style id="unified-games-v1">
/* Единый дизайн всех игровых экранов: Ракетка, PvP, Мины, Апгрейд, Рулетка, Змейка */
body.dark .game-screen{background:radial-gradient(ellipse 120% 70% at 50% 0%,#2b1a6e 0%,#14103a 55%,#070818 100%)!important;color:#eef1ff!important}
body.dark .game-screen .game-top-bar{background:rgba(10,8,30,.78)!important;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-bottom:1px solid rgba(255,255,255,.08)!important;box-shadow:0 6px 18px rgba(0,0,0,.25)!important}
body.dark .game-screen .game-back-btn{color:#95c0f1!important;font-weight:800!important;background:rgba(255,255,255,.06)!important;border:1px solid rgba(255,255,255,.12)!important;border-radius:12px!important;padding:6px 12px!important}
body.dark .game-screen .game-back-btn:active{transform:scale(.96)}
body.dark .game-screen .balance{background:rgba(255,255,255,.08)!important;border:1px solid rgba(255,255,255,.14)!important;border-radius:14px!important}
body.dark .game-screen .primary{border:none!important;border-radius:16px!important;font-weight:900!important;color:#ffffff!important;box-shadow:0 6px 0 rgba(0,0,0,.35),0 12px 22px rgba(0,0,0,.3)!important;transition:transform .08s,box-shadow .08s!important}
body.dark .game-screen .primary:active{transform:translateY(4px)!important;box-shadow:0 2px 0 rgba(0,0,0,.35)!important}
body.dark .game-screen .primary:disabled{opacity:.55!important;pointer-events:none}
body.dark .game-screen .primary.gold{background:linear-gradient(180deg,#60a1eb,#3286e5)!important;color:#041325!important}
body.dark .game-screen .primary.green{background:linear-gradient(180deg,#43e08a,#1fa865)!important}
body.dark .game-screen .primary.red{background:linear-gradient(180deg,#ff6b81,#e0364f)!important}
body.dark .game-screen .primary:not(.gold):not(.green):not(.red){background:linear-gradient(180deg,#5b8cff,#2a5bd7)!important}
body.dark .game-screen input{background:rgba(5,8,26,.7)!important;color:#ffffff!important;border:1px solid rgba(255,255,255,.14)!important;border-radius:12px!important}
body.dark #screen-pvp.game-screen .game-top-bar, body.dark #screen-pvp.ia-screen .ia-top{background:rgba(10,8,30,.78)!important}
</style>

<style id="snk-mini-css">
/* плавающая кнопка Змейки убрана из меню — стиль оставлен пустым на случай, если класс где-то ещё ссылается */
</style>
<style id="upg-v3">
/* ===== АПГРЕЙД v3: большое колесо сверху, карточки под ним, единая тёмная тема ===== */
body.dark #screen-upgrade{background:radial-gradient(ellipse 120% 60% at 50% 0%,#2b1a6e 0%,#14103a 55%,#070818 100%)!important;color:#eef1ff!important}
body.dark #screen-upgrade .game-top-bar{background:rgba(10,8,30,.82)!important;border-bottom:1px solid rgba(255,255,255,.08)!important;padding:10px 14px!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:10px}
body.dark #screen-upgrade .game-back-btn{font-size:15px!important;font-weight:900!important;color:#ffffff!important;background:linear-gradient(180deg,#3b4bd6,#2a36a8)!important;border:none!important;border-radius:14px!important;padding:10px 16px!important;box-shadow:0 4px 0 #161d6b,0 8px 16px rgba(0,0,0,.35)!important;letter-spacing:.02em}
body.dark #screen-upgrade .game-back-btn:active{transform:translateY(3px);box-shadow:0 1px 0 #161d6b!important}
body.dark #screen-upgrade .balance{background:linear-gradient(180deg,#2a2f5c,#1a1e40)!important;border:1px solid rgba(255,255,255,.14)!important;border-radius:14px!important;box-shadow:0 4px 0 #0c0f26!important}
body.dark #screen-upgrade #u2{max-width:520px;margin:0 auto;padding:12px 12px 110px;color:#eef1ff!important}
body.dark #screen-upgrade #u2 .u2-stage{display:grid!important;grid-template-columns:1fr 1fr!important;grid-template-areas:"ring ring" "src dst"!important;gap:12px!important;padding:14px!important;border-radius:26px!important;background:linear-gradient(160deg,#1f2657,#121637 60%,#0c1028)!important;border:1px solid rgba(120,140,255,.22)!important;box-shadow:0 10px 0 #070a20,0 20px 36px rgba(0,0,0,.45)!important}
body.dark #screen-upgrade #u2 .u2-ringwrap{grid-area:ring!important;max-width:280px!important;width:100%!important;justify-self:center!important;margin:6px auto!important;filter:drop-shadow(0 0 22px rgba(81,152,233,.28))}
body.dark #screen-upgrade #u2 .u2-track{stroke:#2a3370!important;stroke-width:14px}
body.dark #screen-upgrade #u2 .u2-arc{stroke:#5298e9!important;stroke-width:14px!important}
body.dark #screen-upgrade #u2 .u2-ringwrap.won .u2-arc{stroke:#34d399!important}
body.dark #screen-upgrade #u2 .u2-ringwrap.lost .u2-arc{stroke:#f43f5e!important}
body.dark #screen-upgrade #u2 .u2-pct{font-size:44px!important;font-weight:950!important;color:#ffffff!important;text-shadow:0 0 18px rgba(81,152,233,.5)}
body.dark #screen-upgrade #u2 .u2-cap{font-size:11px!important;letter-spacing:.14em!important;color:#a9b4ff!important;margin-top:6px}
body.dark #screen-upgrade #u2 .u2-rotor i{border-top-color:#ffffff!important}
body.dark #screen-upgrade #u2-src{grid-area:src!important}
body.dark #screen-upgrade #u2-dst{grid-area:dst!important}
body.dark #screen-upgrade #u2 .u2-side{min-height:170px!important;border-radius:20px!important;background:linear-gradient(180deg,#252d63,#171d46)!important;border:1px solid rgba(120,140,255,.25)!important;box-shadow:0 6px 0 #0a0e2a,inset 0 1px 0 rgba(255,255,255,.08)!important;color:#eef1ff!important;padding:10px!important}
body.dark #screen-upgrade #u2 .u2-lab{color:#8fa0ff!important;font-size:10px!important;letter-spacing:.14em!important}
body.dark #screen-upgrade #u2 .u2-nm{color:#ffffff!important;font-size:13px!important}
body.dark #screen-upgrade #u2 .u2-pr{color:#60a1eb!important;font-size:16px!important}
body.dark #screen-upgrade #u2 .u2-ic{width:82px!important;height:82px!important}
body.dark #screen-upgrade #u2 .u2-empty{color:#7f8fd6!important}
body.dark #screen-upgrade #u2 .u2-bet button{width:30px!important;height:30px!important;border-radius:10px!important;background:linear-gradient(180deg,#3a4488,#262e66)!important;color:#ffffff!important;border:1px solid #4d5aa8!important;box-shadow:0 3px 0 #0b0f2c!important}
body.dark #screen-upgrade #u2 .u2-bet input{background:#0b1030!important;color:#ffffff!important;border:1px solid #4d5aa8!important;border-radius:10px!important;width:78px!important;font-size:15px!important;font-weight:900!important}
body.dark #screen-upgrade #u2 .u2-mults{background:linear-gradient(180deg,#1b2150,#121739)!important;border:1px solid rgba(120,140,255,.25)!important;border-radius:16px!important;margin:14px 0 10px!important;box-shadow:0 5px 0 #070a20}
body.dark #screen-upgrade #u2 .u2-mults button{color:#8fa0ff!important;font-size:14px!important;font-weight:950!important}
body.dark #screen-upgrade #u2 .u2-mults button.on{background:linear-gradient(180deg,#60a1eb,#3286e5)!important;color:#041325!important;border-radius:12px!important}
body.dark #screen-upgrade #u2 .u2-go{padding:18px!important;border:none!important;border-radius:20px!important;font-size:18px!important;font-weight:950!important;letter-spacing:.04em;color:#041325!important;background:linear-gradient(180deg,#60a1eb,#3286e5)!important;box-shadow:0 7px 0 #13529b,0 14px 22px rgba(50,134,229,.35)!important;transition:transform .08s,box-shadow .08s}
body.dark #screen-upgrade #u2 .u2-go:active{transform:translateY(5px);box-shadow:0 2px 0 #13529b!important}
body.dark #screen-upgrade #u2 .u2-go:disabled{background:linear-gradient(180deg,#2a3260,#1d2448)!important;color:#6f7ec2!important;box-shadow:0 5px 0 #0b0f2c!important}
body.dark #screen-upgrade #u2 .u2-msg{color:#8fa0ff!important}
body.dark #screen-upgrade #u2 .u2-ch h3{color:#ffffff!important;font-size:15px!important}
body.dark #screen-upgrade #u2 .u2-ch button, body.dark #screen-upgrade #u2 .u2-ch input{background:#1b2150!important;color:#c7d0ff!important;border:1px solid #3b4680!important;border-radius:12px!important}
body.dark #screen-upgrade #u2 .u2-t{background:linear-gradient(180deg,#252d63,#171d46)!important;border:1px solid rgba(120,140,255,.25)!important;border-radius:16px!important;color:#eef1ff!important;box-shadow:0 4px 0 #0a0e2a}
body.dark #screen-upgrade #u2 .u2-t.sel{border-color:#5298e9!important;box-shadow:0 0 0 2px #5298e9,0 4px 0 #0a0e2a!important}
body.dark #screen-upgrade #u2 .u2-nm{color:#ffffff!important}
</style>
<style id="crash-fx">
@keyframes crashShake{0%,100%{transform:translate(0,0)}15%{transform:translate(-6px,4px)}30%{transform:translate(6px,-4px)}45%{transform:translate(-5px,-3px)}60%{transform:translate(5px,3px)}75%{transform:translate(-3px,2px)}}
#screen-crash .crash-shake{animation:crashShake .5s ease-in-out}
#screen-crash .crash-sky{position:relative}
#screen-crash .crash-boom{position:absolute;left:50%;top:42%;font-size:96px;transform:translate(-50%,-50%) scale(.2);animation:crashBoom .8s ease-out forwards;pointer-events:none;z-index:9}
@keyframes crashBoom{0%{transform:translate(-50%,-50%) scale(.2);opacity:1}70%{transform:translate(-50%,-50%) scale(1.25);opacity:1}100%{transform:translate(-50%,-50%) scale(1.6);opacity:0}}
</style>
<style id="theme-light-v1">
body:not(.dark) .game-screen{background:linear-gradient(180deg,#bfd9f7 0%,#e5effb 100%)!important;color:#101c2a!important}
body:not(.dark) .game-screen .game-top-bar{background:rgba(229,239,251,.97)!important;border-bottom:2px solid #6ba7ec!important;box-shadow:0 4px 14px rgba(19,85,160,.12)!important}
body:not(.dark) .game-screen .game-back-btn{color:#292929!important;background:#ffffff!important;border:1px solid #6ba7ec!important;box-shadow:0 3px 0 #4a90e1!important}
body:not(.dark) .game-screen .balance{background:#ffffff!important;border:1px solid #6ba7ec!important;box-shadow:0 3px 0 #4a90e1!important}
body:not(.dark) .game-screen input{background:#ffffff!important;color:#101c2a!important;border:1px solid #599be6!important}
body:not(.dark) #screen-upgrade{background:linear-gradient(180deg,#bfd9f7 0%,#e5effb 100%)!important;color:#101c2a!important}
body:not(.dark) #screen-upgrade .game-top-bar{background:rgba(229,239,251,.97)!important;border-bottom:2px solid #6ba7ec!important}
body:not(.dark) #screen-upgrade .game-back-btn{color:#292929!important;background:#ffffff!important;border:1px solid #6ba7ec!important;box-shadow:0 3px 0 #4a90e1!important}
body:not(.dark) #screen-upgrade #u2 .u2-stage{background:linear-gradient(160deg,#d5e6f9,#b1d1f5)!important;border:1px solid #6ba7ec!important;box-shadow:0 8px 0 #599be6,0 14px 24px rgba(19,85,160,.15)!important}
body:not(.dark) #screen-upgrade #u2 .u2-side{background:#ffffff!important;border:1px solid #6ba7ec!important;box-shadow:0 5px 0 #599be6!important;color:#101c2a!important}
body:not(.dark) #screen-upgrade #u2 .u2-side .u2-nm,body:not(.dark) #screen-upgrade #u2 .u2-nm{color:#101c2a!important}
body:not(.dark) #screen-upgrade #u2 .u2-lab{color:#104889!important}
body:not(.dark) #screen-upgrade #u2 .u2-cap{color:#104889!important}
body:not(.dark) #screen-upgrade #u2 .u2-pct{color:#101c2a!important;text-shadow:none!important}
body:not(.dark) #screen-upgrade #u2 .u2-track{stroke:#a0c5f1!important}
body:not(.dark) #screen-upgrade #u2 .u2-mults{background:#ffffff!important;border:1px solid #6ba7ec!important;box-shadow:0 4px 0 #599be6!important}
body:not(.dark) #screen-upgrade #u2 .u2-mults button{color:#104889!important}
body:not(.dark) #screen-upgrade #u2 .u2-t{background:#ffffff!important;border:1px solid #6ba7ec!important;color:#101c2a!important;box-shadow:0 4px 0 #599be6!important}
body:not(.dark) #screen-upgrade #u2 .u2-ch h3{color:#101c2a!important}
body:not(.dark) #screen-upgrade #u2 .u2-ch button,body:not(.dark) #screen-upgrade #u2 .u2-ch input{background:#ffffff!important;color:#10325a!important;border:1px solid #599be6!important}
body:not(.dark) #screen-upgrade #u2 .u2-bet input{background:#ffffff!important;color:#101c2a!important;border:1px solid #599be6!important}
body:not(.dark) #screen-upgrade #u2 .u2-bet button{background:#ffffff!important;color:#101c2a!important;border:1px solid #599be6!important;box-shadow:0 2px 0 #599be6!important}
body:not(.dark) #screen-pvp{background:linear-gradient(180deg,#bfd9f7 0%,#e5effb 100%)!important}
body:not(.dark) #screen-pvp .game-top-bar{background:rgba(229,239,251,.97)!important;border-bottom:2px solid #6ba7ec!important;box-shadow:none!important}
body:not(.dark) #screen-pvp .game-back-btn,body:not(.dark) #screen-pvp .pv-title{color:#292929!important;text-shadow:none!important}
body:not(.dark) #screen-pvp .pv-kicker{color:#1355a1!important;text-shadow:none!important}
body:not(.dark) #screen-pvp .pv-round-pill,body:not(.dark) #screen-pvp .pv-status{background:#ffffff!important;border:1px solid #6ba7ec!important;color:#10325a!important;box-shadow:0 3px 0 #599be6!important}
body:not(.dark) #screen-pvp .pv-wheel-card{background:#ffffff!important;border:1px solid #6ba7ec!important;box-shadow:0 6px 0 #599be6!important}
body:not(.dark) #screen-pvp .pv-bet,body:not(.dark) #screen-pvp .pv-box{background:#ffffff!important;border:1px solid #6ba7ec!important;box-shadow:0 4px 0 #599be6!important}
body:not(.dark) #screen-pvp .pv-bet-row input{background:#ffffff!important;color:#101c2a!important;border:1px solid #599be6!important}
body:not(.dark) #screen-pvp .pv-chips button,body:not(.dark) #screen-pvp .pv-bet-row .pv-adjust,body:not(.dark) #screen-pvp .pv-emos button{background:#c8def8!important;border:1px solid #599be6!important;color:#10325a!important;box-shadow:0 3px 0 #599be6!important}
body:not(.dark) #screen-pvp .pv-row{background:#ffffff!important;border:1px solid #6ba7ec!important;color:#101c2a!important}
body:not(.dark) #screen-pvp .pv-row .a{color:#0f417a!important}
body:not(.dark) #screen-pvp .pv-row .p{color:#20497a!important}
body:not(.dark) #screen-pvp .pv-note,body:not(.dark) #screen-pvp .pv-empty,body:not(.dark) #screen-pvp .pv-timer,body:not(.dark) #screen-pvp .pv-center small{color:#20497a!important;text-shadow:none!important}
body:not(.dark) #screen-pvp .pv-center b{color:#101c2a!important;text-shadow:none!important}
body:not(.dark) #screen-pvp .pv-center{background:radial-gradient(circle at 35% 28%,#d5e6f9,#aacdf4 62%,#5a9dea)!important;border:4px solid #6ba7ec!important}
body:not(.dark) #screen-pvp .pv-pointer{border-top-color:#196dcc!important;filter:none!important}
body:not(.dark) #screen-crash{background:linear-gradient(180deg,#bfd9f7 0%,#e5effb 100%)!important}
body:not(.dark) #screen-crash .crash-bottom-ui{background:none!important}
</style>
<style id="theme-dark-crash-v1">
body.dark #screen-crash .crash-sky{background:radial-gradient(ellipse 120% 70% at 50% 0%,#2b1a6e 0%,#14103a 55%,#070818 100%)!important}
body.dark #screen-crash .crash-bottom-ui{background:linear-gradient(180deg,transparent,rgba(7,8,24,.92) 40%)!important}
body.dark #screen-crash .crash-players-status{color:#8e9bd6!important;background:rgba(255,255,255,.06)!important}
body.dark #screen-crash .crash-circle-val{color:#ffffff!important}
body.dark #screen-crash .crash-circle-sub{color:#a9b4ff!important}
body.dark #screen-crash .crash-history-pills .history-pill{background:rgba(255,255,255,.08)!important;color:#dbe4ff!important}
</style>

<style id="tucha-polish-v1">
/* Общая полировка игровых экранов: чистые поверхности, современные кнопки и аккуратные состояния */
.game-back-btn,.mx-backbtn{
  display:inline-flex!important;align-items:center;justify-content:center;gap:8px;
  min-height:42px;padding:0 15px!important;border:1px solid rgba(100,116,139,.18)!important;
  border-radius:14px!important;background:linear-gradient(180deg,#ffffff,#f1f5f9)!important;
  color:#182235!important;font-size:14px!important;font-weight:900!important;letter-spacing:.1px;
  box-shadow:0 3px 0 rgba(100,116,139,.13),0 7px 18px rgba(15,23,42,.08)!important;
  text-shadow:none!important;transition:transform .16s,box-shadow .16s,filter .16s!important;
}
.game-back-btn:active,.mx-backbtn:active{transform:translateY(2px) scale(.98)!important;box-shadow:0 1px 0 rgba(100,116,139,.12)!important}
body.dark .game-back-btn,body.dark .mx-backbtn{
  background:linear-gradient(180deg,#283244,#1b2535)!important;color:#f8fafc!important;
  border-color:rgba(255,255,255,.1)!important;box-shadow:0 3px 0 rgba(0,0,0,.35),0 8px 20px rgba(0,0,0,.2)!important;
}
#screen-crash .game-top-bar{padding:12px 16px;background:rgba(255,255,255,.84);border-bottom:1px solid rgba(148,163,184,.18);box-shadow:0 6px 22px rgba(15,23,42,.05)}
body.dark #screen-crash .game-top-bar{background:rgba(15,23,42,.88)!important;border-color:rgba(255,255,255,.08)!important}
#screen-crash .crash-sky{
  min-height:clamp(330px,48vh,520px);position:relative;isolation:isolate;
  background:
    radial-gradient(ellipse at 50% 72%,rgba(255,255,255,.9),transparent 43%),
    radial-gradient(ellipse at 82% 16%,rgba(255,255,255,.62),transparent 30%),
    linear-gradient(155deg,#dff2ff 0%,#b9dcfa 43%,#e8f2ff 72%,#f8fbff 100%);
}
#screen-crash .crash-sky:before{
  content:"";position:absolute;inset:0;z-index:0;pointer-events:none;opacity:.28;
  background-image:linear-gradient(rgba(255,255,255,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.35) 1px,transparent 1px);
  background-size:42px 42px;mask-image:linear-gradient(to bottom,black,transparent 90%);
}
#screen-crash .crash-sky:after{
  content:"";position:absolute;width:250px;height:250px;left:50%;top:45%;transform:translate(-50%,-50%);
  border-radius:50%;background:rgba(255,255,255,.35);filter:blur(28px);z-index:0;pointer-events:none;
}
body.dark #screen-crash .crash-sky{
  background:radial-gradient(ellipse at 50% 65%,rgba(59,130,246,.25),transparent 46%),linear-gradient(160deg,#172235,#101827 55%,#0b1220)!important;
}
body.dark #screen-crash .crash-sky:before{opacity:.1}
#screen-crash .cloud{filter:drop-shadow(0 8px 14px rgba(51,65,85,.12));opacity:.62}
#screen-crash .crash-area{z-index:4;min-width:240px;min-height:230px}
#screen-crash .crash-rocket-img{
  width:clamp(118px,30vw,158px);height:clamp(118px,30vw,158px);position:relative;z-index:5;
  filter:drop-shadow(0 16px 18px rgba(25,55,95,.28));transform-origin:50% 55%;
  will-change:transform;transition:filter .25s;
}
#screen-crash .crash-circle-val{
  position:relative;z-index:6;margin-top:10px;font-size:clamp(42px,11vw,58px);
  font-variant-numeric:tabular-nums;letter-spacing:-2px;color:#172b49;
  text-shadow:0 2px 0 rgba(255,255,255,.8),0 8px 24px rgba(15,23,42,.13);
}
#screen-crash .crash-circle-sub{color:#35516f;text-shadow:none;font-size:11px;letter-spacing:1.7px}
body.dark #screen-crash .crash-circle-val{color:#ffffff;text-shadow:0 4px 22px rgba(59,130,246,.4)}
body.dark #screen-crash .crash-circle-sub{color:#cbd5e1}
.crash-flight-trail{
  position:absolute;left:5%;bottom:22%;height:9px;width:0;opacity:0;z-index:2;pointer-events:none;
  border-radius:999px;transform:rotate(-24deg);transform-origin:left center;
  background:linear-gradient(90deg,transparent,rgba(96,165,250,.16),rgba(59,130,246,.7),rgba(255,255,255,.95));
  filter:blur(1px);box-shadow:0 0 18px rgba(59,130,246,.45);transition:opacity .18s,width .18s;
}
#screen-crash .crash-history-pills{padding-top:12px;scroll-behavior:smooth}
#screen-crash .history-pill{border:1px solid rgba(255,255,255,.75);box-shadow:0 4px 12px rgba(15,23,42,.09);border-radius:13px}
#screen-crash .crash-bottom-ui{padding-top:4px;gap:10px}
#screen-crash .btn-crash-blue{
  position:relative;overflow:hidden;border:1px solid rgba(255,255,255,.65)!important;border-radius:19px!important;
  min-height:62px;padding:17px 20px!important;font-size:17px!important;font-weight:950!important;
  letter-spacing:.25px;background:linear-gradient(180deg,#334155,#172033)!important;color:#ffffff!important;
  box-shadow:0 5px 0 #0f172a,0 12px 25px rgba(15,23,42,.2),inset 0 1px 0 rgba(255,255,255,.25)!important;
  transition:transform .15s,filter .15s,box-shadow .15s!important;
}
#screen-crash .btn-crash-blue:before{
  content:"";position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(110deg,transparent 20%,rgba(255,255,255,.16) 48%,transparent 72%);
  transform:translateX(-120%);transition:transform .55s;
}
#screen-crash .btn-crash-blue:not(:disabled):hover:before{transform:translateX(120%)}
#screen-crash .btn-crash-blue:active{transform:translateY(3px) scale(.99)!important;box-shadow:0 2px 0 #0f172a,0 5px 12px rgba(15,23,42,.18)!important}
#screen-crash .btn-crash-blue.is-cashout{
  background:linear-gradient(180deg,#34d399,#059669)!important;color:#052e24!important;
  box-shadow:0 5px 0 #047857,0 12px 25px rgba(5,150,105,.25),inset 0 1px 0 rgba(255,255,255,.55)!important;
}
#screen-crash .btn-crash-blue.is-muted{background:linear-gradient(180deg,#cbd5e1,#94a3b8)!important;color:#334155!important;box-shadow:0 4px 0 #64748b!important}
#screen-crash .crash-players-status{border:1px solid rgba(148,163,184,.18);background:rgba(255,255,255,.72);color:#334155;box-shadow:0 5px 16px rgba(15,23,42,.05)}
body.dark #screen-crash .crash-players-status{background:rgba(30,41,59,.82)!important;color:#e2e8f0!important;border-color:rgba(255,255,255,.08)!important}

/* MINES: премиальная светлая поверхность и полноценная тёмная тема */
#screen-mines.game-screen{background:linear-gradient(180deg,#f8fafc 0%,#eef2f7 100%)!important;color:#172033!important}
#screen-mines .mx-top{background:rgba(255,255,255,.88)!important;border-bottom:1px solid rgba(148,163,184,.2)!important;box-shadow:0 5px 20px rgba(15,23,42,.05)}
#screen-mines .mx-backbtn{color:#172033!important}
#screen-mines .mx-bal{background:#ffffff!important;color:#172033!important;border:1px solid #e2e8f0;box-shadow:0 4px 14px rgba(15,23,42,.08)}
#screen-mines .mx-wrap{max-width:540px;gap:14px;padding-top:16px}
#screen-mines .mx-banner{filter:drop-shadow(0 8px 14px rgba(15,23,42,.1))}
#screen-mines .mx-board{
  background:linear-gradient(145deg,#ffffff,#e9eef5)!important;border:1px solid #dbe3ed!important;
  box-shadow:0 12px 28px rgba(15,23,42,.09),inset 0 1px 0 #ffffff!important;
}
#screen-mines .mx-board.mx-idle{filter:saturate(.88)}
#screen-mines .mx-front{
  background:linear-gradient(155deg,#ffffff 0%,#f1f5f9 100%)!important;
  box-shadow:0 4px 0 #cbd5e1,0 7px 12px rgba(15,23,42,.09),inset 0 1px 0 #ffffff!important;
}
#screen-mines .mx-cell:not(:disabled):hover .mx-front{filter:brightness(1.025)!important}
#screen-mines .mx-cell.safe .mx-back{background:linear-gradient(150deg,#bbf7d0,#4ade80)!important}
#screen-mines .mx-cell.mine .mx-back{background:linear-gradient(150deg,#fb7185,#be123c)!important}
#screen-mines .mx-ladder{background:#ffffff!important;border:1px solid #e2e8f0!important;box-shadow:0 5px 15px rgba(15,23,42,.05)}
#screen-mines .mx-step{background:#f1f5f9!important;color:#475569!important}
#screen-mines .mx-step.on{background:linear-gradient(180deg,#dbeafe,#93c5fd)!important;color:#172554!important;box-shadow:0 5px 14px rgba(59,130,246,.18)!important}
#screen-mines .mx-info{background:#ffffff!important;color:#334155!important;border:1px solid #e2e8f0;text-shadow:none!important}
#screen-mines .mx-info.win{background:linear-gradient(180deg,#dcfce7,#86efac)!important;color:#14532d!important}
#screen-mines .mx-info.lose{background:linear-gradient(180deg,#ffe4e6,#fda4af)!important;color:#124988!important}
#screen-mines .mx-btn{
  min-height:58px;border-radius:17px!important;background:linear-gradient(180deg,#334155,#172033)!important;color:#ffffff!important;
  box-shadow:0 5px 0 #0f172a,0 10px 22px rgba(15,23,42,.15)!important;
  transition:transform .13s,filter .13s,box-shadow .13s!important;
}
#screen-mines .mx-btn:active{transform:translateY(3px)!important;box-shadow:0 2px 0 #0f172a!important}
#screen-mines .mx-btn.green{background:linear-gradient(180deg,#34d399,#059669)!important;color:#052e24!important;box-shadow:0 5px 0 #047857,0 10px 22px rgba(5,150,105,.18)!important}
#screen-mines .mx-hint{color:#64748b!important}
#screen-mines .mx-hist-h{color:#475569!important}
#screen-mines .mx-row{background:#ffffff!important;border:1px solid #e2e8f0;box-shadow:0 4px 12px rgba(15,23,42,.045)}
#screen-mines .mx-row b{color:#172033!important}
#screen-mines .mx-empty{color:#64748b!important}
#screen-mines .mx-sheet{background:#ffffff!important;color:#172033!important}
#screen-mines .mx-sheet-t{color:#172033!important}
#screen-mines .mx-size-box,#screen-mines .mx-mines-box{background:#f8fafc!important;border:1px solid #e2e8f0!important}
#screen-mines .mx-sizes button{background:#ffffff!important;color:#334155!important;border:1px solid #dbe3ed!important}
#screen-mines .mx-sizes button.on{background:linear-gradient(180deg,#334155,#172033)!important;color:#ffffff!important;border-color:#172033!important}
#screen-mines .mx-chip,#screen-mines .mx-chips button{background:#f1f5f9!important;color:#334155!important;border:1px solid #e2e8f0!important}
body.dark #screen-mines.game-screen{background:linear-gradient(180deg,#111827,#0b1220)!important;color:#f8fafc!important}
body.dark #screen-mines .mx-top{background:rgba(15,23,42,.88)!important;border-color:rgba(255,255,255,.08)!important}
body.dark #screen-mines .mx-backbtn{color:#f8fafc!important}
body.dark #screen-mines .mx-bal{background:#1e293b!important;color:#f8fafc!important;border-color:rgba(255,255,255,.1)!important}
body.dark #screen-mines .mx-board{background:linear-gradient(145deg,#1e293b,#111827)!important;border-color:#334155!important;box-shadow:0 12px 28px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.04)!important}
body.dark #screen-mines .mx-front{background:linear-gradient(155deg,#334155,#1e293b)!important;box-shadow:0 4px 0 #0f172a,0 7px 12px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.08)!important}
body.dark #screen-mines .mx-ladder,body.dark #screen-mines .mx-info,body.dark #screen-mines .mx-row{background:#1e293b!important;border-color:#334155!important;color:#e2e8f0!important}
body.dark #screen-mines .mx-step{background:#273449!important;color:#cbd5e1!important}
body.dark #screen-mines .mx-step.on{background:linear-gradient(180deg,#1d4ed8,#1e40af)!important;color:#ffffff!important}
body.dark #screen-mines .mx-info{color:#e2e8f0!important}
body.dark #screen-mines .mx-hint,body.dark #screen-mines .mx-hist-h,body.dark #screen-mines .mx-empty{color:#94a3b8!important}
body.dark #screen-mines .mx-row b{color:#f8fafc!important}
body.dark #screen-mines .mx-sheet{background:#172033!important;color:#f8fafc!important}
body.dark #screen-mines .mx-sheet-t{color:#f8fafc!important}
body.dark #screen-mines .mx-size-box,body.dark #screen-mines .mx-mines-box{background:#1e293b!important;border-color:#334155!important}
body.dark #screen-mines .mx-sizes button,body.dark #screen-mines .mx-chips button{background:#273449!important;color:#e2e8f0!important;border-color:#334155!important}
body.dark #screen-mines .mx-sizes button.on{background:linear-gradient(180deg,#3b82f6,#1d4ed8)!important;color:#ffffff!important}
@media(max-width:380px){#screen-mines .mx-board{gap:6px!important;padding:9px!important}#screen-mines .mx-front,#screen-mines .mx-back{border-radius:11px!important}}
@media(prefers-reduced-motion:reduce){#screen-crash .btn-crash-blue,#screen-mines .mx-btn{transition:none!important}}
</style>

<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@600;800&display=swap" rel="stylesheet">
</head>

<body class="prime">
<svg class="gfx" aria-hidden="true"><defs><linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset=".55" stop-color="#f5b301"/><stop offset="1" stop-color="#c98a00"/></linearGradient><linearGradient id="gGreen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4ade80"/><stop offset="1" stop-color="#16a34a"/></linearGradient></defs></svg>

<!-- GLOBAL HEADER -->
<header id="main-header">
    <button class="top-profile" type="button" onclick="openProfileFromHeader()" aria-label="Открыть профиль">
        <span id="header-avatar" class="top-avatar">👤</span>
        <span id="header-username" class="top-username">Игрок</span>
    </button>
    <button class="top-withdraw" type="button" onclick="openWithdraw()">💸 Вывод</button>
    <button class="top-balance clickable" type="button" onclick="openDeposit()" aria-label="Пополнить баланс">
        <span class="dollar-coin">$</span>
        <span class="global-balance">0.10</span>
        <span class="balance-plus">+</span>
    </button>
</header>

<!-- MAIN APP CONTENT -->
<main id="main-content">

    <!-- GAMES HUB TAB -->
    <section id="tab-games" class="tab active">
        <div class="games-header">Игры</div>
        <div class="hub-quick">
            <button onclick="openDeposit()"><b>💳</b>Пополнить</button>
            <button onclick="openWithdraw()"><b>💸</b>Вывод</button>
            <button onclick="switchTab('wheel')"><b>🎡</b>Колесо</button>
            <button onclick="openPromoFromHub()"><b>🎟️</b>Промо</button>
        </div>
        <div class="hub-label">🔥 Главное</div>
        <div class="hub-hero hub-banner" onclick="openGameScreen('mw')"><svg viewBox="0 0 2138 735" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:100%;border-radius:24px"><defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b8ef0"/><stop offset="1" stop-color="#174b9f"/></linearGradient><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5cc0ff"/><stop offset="1" stop-color="#1f80e8"/></linearGradient><linearGradient id="g3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc650"/><stop offset="1" stop-color="#ee8a14"/></linearGradient><linearGradient id="g5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5de070"/><stop offset="1" stop-color="#22a448"/></linearGradient><linearGradient id="g50" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2566f"/><stop offset="1" stop-color="#bd1f42"/></linearGradient><clipPath id="cp"><rect width="2138" height="735" rx="24"/></clipPath></defs><g clip-path="url(#cp)"><rect width="2138" height="735" fill="url(#bg)"/><g transform="rotate(-151.20000000000002 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g2)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x2</text></g><g transform="rotate(-144.0 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g3)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x3</text></g><g transform="rotate(-136.8 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g2)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x2</text></g><g transform="rotate(-129.6 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g5)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x5</text></g><g transform="rotate(-122.4 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g2)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x2</text></g><g transform="rotate(-115.2 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g3)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x3</text></g><g transform="rotate(-108.0 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g2)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x2</text></g><g transform="rotate(-100.8 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g3)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x3</text></g><g transform="rotate(-93.60000000000001 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g5)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x5</text></g><g transform="rotate(-86.4 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g2)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x2</text></g><g transform="rotate(-79.2 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g3)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x3</text></g><g transform="rotate(-72.0 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g50)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x50</text></g><g transform="rotate(-64.8 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g3)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x3</text></g><g transform="rotate(-57.6 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g2)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x2</text></g><g transform="rotate(-50.4 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g5)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x5</text></g><g transform="rotate(-43.2 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g2)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x2</text></g><g transform="rotate(-36.0 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g3)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x3</text></g><g transform="rotate(-28.8 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g2)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x2</text></g><g transform="rotate(-21.6 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g5)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x5</text></g><g transform="rotate(-14.4 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g2)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x2</text></g><g transform="rotate(-7.2 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g3)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x3</text></g><g transform="rotate(0.0 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g2)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x2</text></g><g transform="rotate(7.2 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g3)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x3</text></g><g transform="rotate(14.4 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g5)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x5</text></g><g transform="rotate(21.6 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g2)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x2</text></g><g transform="rotate(28.8 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g3)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x3</text></g><g transform="rotate(36.0 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g50)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x50</text></g><g transform="rotate(43.2 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g3)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x3</text></g><g transform="rotate(50.4 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g2)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x2</text></g><g transform="rotate(57.6 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g5)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x5</text></g><g transform="rotate(64.8 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g2)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x2</text></g><g transform="rotate(72.0 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g3)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x3</text></g><g transform="rotate(79.2 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g2)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x2</text></g><g transform="rotate(86.4 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g5)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x5</text></g><g transform="rotate(93.60000000000001 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g2)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x2</text></g><g transform="rotate(100.8 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g3)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x3</text></g><g transform="rotate(108.0 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g2)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x2</text></g><g transform="rotate(115.2 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g3)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x3</text></g><g transform="rotate(122.4 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g5)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x5</text></g><g transform="rotate(129.6 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g2)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x2</text></g><g transform="rotate(136.8 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g3)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x3</text></g><g transform="rotate(144.0 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g50)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x50</text></g><g transform="rotate(151.20000000000002 1069.0 1715)"><rect x="999.0" y="155" width="140" height="120" rx="30" fill="url(#g3)" stroke="rgba(255,255,255,.4)" stroke-width="4"/><text x="1069.0" y="237" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="58" fill="#fff">x3</text></g><polygon points="1043.0,300 1095.0,300 1069.0,250" fill="#fff"/><text x="1069.0" y="500" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-style="italic" font-size="190" fill="#fff" stroke="#0e3a85" stroke-width="10" paint-order="stroke">МЕГА КОЛЕСО</text><text x="1069.0" y="620" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="800" font-size="62" fill="#ffe08a">до x50 · доп. множители x2…x10</text></g></svg></div>
        <div class="hub-hero hub-banner hub-pvp-banner" onclick="openGameScreen('pvp')"><img src="./icearena.png" alt="PvP"></div>
        <div class="hub-label">🎲 Все игры</div>
        <div class="games-grid">
            <div class="game-card" data-game="roulette" onclick="openGameScreen('roulette')"><img src="./rulet.png" alt="Рулетка"></div>
            <div class="game-card" data-game="upgrade" onclick="openGameScreen('upgrade')"><img src="./apgre.png" alt="Апгрейд"></div>
        </div>
    </section>

    <!-- CASES TAB -->
    <section id="tab-cases" class="tab">
        <div id="cs-list">
            <div class="games-header">Кейсы</div>
            <div class="cs-sub">Открывай кейсы: подарки или доллары. Минимум — ½ цены кейса, максимум — ×10!</div>
            <div class="cs-grid" id="cs-grid"></div>
        </div>
        <div id="cs-detail" style="display:none">
            <div class="cs3-top"><button class="case-back" onclick="csBack()">‹</button><div id="cs-title"></div><button id="cs-turbo" onclick="csToggleTurbo()">⚡</button></div>
            <div class="cs3-stage"><div class="cs3-cols" id="cs-cols"></div><div class="cs3-line"></div></div>
            <div class="cs3-ctrl">
                <button id="cs-open" class="primary green cs-open" onclick="csOpen()">Открыть</button>
                <div class="cs3-side"><div class="cs3-mode"><button id="cs-mode-real" class="on" onclick="csSetMode(false)">Реальный</button><button id="cs-mode-demo" onclick="csSetMode(true)">Демо</button></div><div id="cs-qty"></div></div>
            </div>
            <div class="cs-msg" id="cs-msg"></div>
            <div class="cs3-sub">Содержимое кейса</div>
            <div class="cs3-grid" id="cs-prizes"></div>
            <img id="cs-caseimg" alt="" style="display:none">
        </div>
        <div id="cs-modal" class="cs-modal" onclick="if(event.target===this)csCloseModal()">
            <div class="cs-modal-box">
                <div class="cs-modal-head">🎉 Твой выигрыш</div>
                <div class="cs-modal-grid" id="cs-modal-grid"></div>
                <div class="cs-modal-total" id="cs-modal-total"></div>
                <div class="cs-modal-btns">
                    <button class="primary green" onclick="csCloseModal()">Забрать</button>
                    <button class="primary gold" onclick="csCloseModal();csOpen()">Ещё раз</button>
                </div>
            </div>
        </div>
    </section>

    <!-- INVENTORY TAB -->
    <section id="tab-inventory" class="tab">
        <div class="panel">
            <div style="display:flex; justify-content:space-between; margin-bottom:12px; font-weight:950;">
                <b>🎒 Инвентарь</b>
                <div style="display:flex;align-items:center;gap:8px;">
                    <span id="inventory-count" style="color:#3f8de7;">0 предметов</span>
                    <button id="sell-all-btn" class="sell-all-btn" onclick="sellAllItems()" disabled>Продать всё</button>
                </div>
            </div>
            <div id="inventory-list" class="inventory-grid">
                <p style="grid-column: span 2; text-align: center; color: #19569c; font-weight: 800; padding: 20px;">Инвентарь пуст</p>
            </div>
        </div>
    </section>


    <!-- DAILY WHEEL TAB -->
    <section id="tab-wheel" class="tab">
        <div class="games-header">🎡 Колесо удачи</div>
        <div class="panel" style="text-align:center;">
            <div style="font-size:12px;font-weight:800;color:#1a4a80;margin-bottom:14px;">БЕСПЛАТНЫЙ СПИН КАЖДЫЕ 24 ЧАСА</div>
            <div class="fw-stage"><div class="fw-pointer"></div><canvas id="wheel-canvas" width="480" height="480"></canvas><div class="fw-center-emblem" aria-hidden="true"><span>🎁</span><small>TUCHA</small></div></div>
            <div id="wheel-result" class="fw-result"></div>
            <button id="wheel-btn" class="primary gold" onclick="spinWheel()">ЗАГРУЗКА…</button>
            <div id="wheel-timer" style="margin-top:10px;font-size:12px;font-weight:900;color:#1a4a80;min-height:16px;"></div>
        </div>
        <div class="panel" style="margin-top:14px;">
            <div style="font-weight:950;margin-bottom:10px;">Призы колеса</div>
            <div id="wheel-prizes" class="fw-prizes"></div>
        </div>
    </section>


    <section id="tab-profile" class="tab">
        <div class="panel" style="text-align:center; padding-top:26px;">
            <div id="avatar" style="width:90px; height:90px; margin:0 auto 14px; border-radius:50%; background:linear-gradient(135deg, #1c79e3, #1b74da); font-size:45px; display:flex; align-items:center; justify-content:center; border:3px solid #ffffff;">👤</div>
            <h2 id="username" style="margin:0; font-size:23px; font-weight:950; color:#05182d;">Игрок</h2>
            <div id="lvl-profile"></div>
            
            <div class="balance" style="display:inline-flex; margin:16px 0 20px;">
                <span class="balance-icon">$</span>
                <span class="global-balance">0.10</span>
            </div>
            <div class="prof-actions"><button class="primary green" onclick="openDeposit()">💳 Пополнить</button><button class="primary" onclick="openWithdraw()">💸 Вывод</button></div>
            <div class="prof-menu">
<button type="button" class="prof-row" id="prof-row-promo" data-sec="promo" onclick="profToggle('promo')"><span class="pi">🎟️</span><span class="pt">Промокоды</span><span class="pc">›</span></button>
<div class="prof-sec" id="prof-sec-promo">
        <div class="promo-card">
            <div style="font-size:38px;text-align:center;margin:2px 0 8px;">🎁</div>
            <div style="font-size:18px;font-weight:950;text-align:center;margin-bottom:6px;">Активируй промокод</div>
            <div style="font-size:12px;color:#1a4a80;font-weight:800;text-align:center;margin-bottom:16px;">Введи код и получи награду на игровой баланс</div>
            <input id="promo-code-input" class="promo-input" type="text" maxlength="24" placeholder="ВВЕДИ КОД" autocomplete="off" autocapitalize="characters">
            <button id="promo-redeem-btn" class="primary gold" style="margin-top:12px;" onclick="redeemPromoCode()">АКТИВИРОВАТЬ</button>
            <div id="promo-status" class="promo-status"></div>
            <div id="wager-box" class="wager-box"><span id="wager-text"></span><div class="wager-bar"><i id="wager-fill"></i></div></div>
        </div>
        <div class="panel" style="margin-top:14px;font-size:12px;color:#1a4a80;font-weight:800;line-height:1.5;">
            Один промокод можно активировать только один раз на аккаунт. Если код ограничен по количеству активаций или сроку действия, после окончания лимита он перестанет работать.
        </div>
</div>
<button type="button" class="prof-row" id="prof-row-ref" data-sec="ref" onclick="profToggle('ref')"><span class="pi">👥</span><span class="pt">Реферальная программа</span><span class="pc">›</span></button>
<div class="prof-sec" id="prof-sec-ref">
            <div class="panel" style="margin-top:18px;text-align:left;background:#f4f8fd;border:2px solid rgba(28,121,227,.25);">
                <div style="font-size:17px;font-weight:950;margin-bottom:8px;">👥 Реферальная программа</div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">
                    <div style="background:#c8def8;border-radius:12px;padding:10px;"><div style="font-size:11px;color:#164c8b;">Приглашено</div><b id="ref-invited-count" style="font-size:20px;">0</b></div>
                    <div style="background:#c8def8;border-radius:12px;padding:10px;"><div style="font-size:11px;color:#164c8b;">Реферальный баланс</div><b id="ref-balance" style="font-size:20px;">$0.00</b></div>
                </div>
                <div style="font-size:12px;color:#1c487c;margin-bottom:8px;">Получай 10% от пополнений приглашённых игроков.</div>
                <div style="font-size:12px;font-weight:850;margin-bottom:5px;">Твоя ссылка:</div>
                <div style="display:flex;gap:6px;"><input id="ref-link" readonly value="Загрузка ссылки..." style="min-width:0;flex:1;font-size:11px;padding:9px;border:1px solid #6ea9ed;border-radius:9px;background:#ffffff;"><button onclick="copyReferralLink()" style="background:#2563eb;color:#ffffff;border:0;border-radius:9px;padding:0 12px;font-weight:900;">Копировать</button></div>
                <div style="font-size:11px;color:#164c8b;margin-top:8px;">Всего заработано: <b id="ref-earned">$0.00</b></div>
                <button id="ref-withdraw-btn" class="primary green" style="margin-top:10px;" onclick="withdrawReferralBalance()">Перевести на игровой баланс</button>
                <div id="ref-status" style="font-size:11px;text-align:center;margin-top:7px;min-height:14px;"></div>
            </div>
</div>
<button type="button" class="prof-row" id="prof-row-snd" data-sec="snd" onclick="profToggle('snd');sndSync()"><span class="pi">🔊</span><span class="pt">Звук и музыка</span><span class="pc">›</span></button>
<div class="prof-sec" id="prof-sec-snd"><div class="snd-card">
<div class="snd-head"><b>Звук и музыка</b><small>Настрой атмосферу под себя</small></div>
<div class="snd-item"><span class="snd-ic">🎮</span><div class="snd-tx"><b>Звуки игр</b><small>Клики, выигрыши, ракета, кейсы</small></div><button type="button" class="snd-sw" id="snd-fx" onclick="sndToggle('fx')"><i></i></button></div>
<div class="snd-item"><span class="snd-ic">🎵</span><div class="snd-tx"><b>Фоновая музыка</b><small>Спокойная мелодия в приложении</small></div><button type="button" class="snd-sw" id="snd-music" onclick="sndToggle('music')"><i></i></button></div>
<div class="snd-item"><span class="snd-ic">❄️</span><div class="snd-tx"><b>Снегопад</b><small>Снежинки на экране</small></div><button type="button" class="snd-sw" id="snd-snow" onclick="sndToggle('snow')"><i></i></button></div>
</div></div>
<button type="button" class="prof-row" onclick="try{Telegram.WebApp.openTelegramLink('https://t.me/tuchasupport_bot')}catch(e){window.open('https://t.me/tuchasupport_bot')}"><span class="pi">🛟</span><span class="pt">Поддержка</span><span class="pc">›</span></button>
<button type="button" id="admin-row" class="prof-row" style="display:none" onclick="openAdminPanel()"><span class="pi">⚙️</span><span class="pt">Админ-панель</span><span class="pc">›</span></button>
            </div>
        </div>
    </section>
</main>

<!-- BOTTOM NAV -->
<nav id="main-nav">
    <button data-tab="games" class="active" onclick="switchTab('games')">
        <span class="nav-icon">🎮</span> ИГРЫ
    </button>
    <button data-tab="cases" onclick="switchTab('cases')">
        <span class="nav-icon">🎁</span> КЕЙСЫ
    </button>
    <button data-tab="inventory" onclick="switchTab('inventory')">
        <span class="nav-icon">🎒</span> ИНВЕНТАРЬ
    </button>
    <button data-tab="wheel" onclick="switchTab('wheel')">
        <span class="nav-icon">🎡</span> КОЛЕСО
    </button>
    <button data-tab="profile" onclick="switchTab('profile')">
        <span class="nav-icon">👤</span> ПРОФИЛЬ
    </button>
</nav>

<!-- FULLSCREEN GAMES OVERLAYS -->

<!-- RACKET (CRASH) GAME SCREEN -->
<div id="screen-crash" class="game-screen">
    <div class="game-top-bar">
        <button class="game-back-btn" onclick="closeGameScreen('crash')">← Ракетка</button>
        <div class="balance clickable" onclick="openDeposit()" style="padding: 6px 12px;">
            <span class="balance-icon">$</span><span class="global-balance">0.10</span>
        </div>
    </div>
    
    <div class="crash-sky">
        <div class="cloud cloud-1">☁️</div>
        <div class="cloud cloud-2">☁️</div>
        <div class="cloud cloud-3">☁️</div>
        
        <div class="crash-flight-trail" id="crash-flight-trail"></div>
        <div class="crash-area">
            <img id="crash-rocket-img" class="crash-rocket-img" src="./rocket.png" alt="Ракетка">
            <div id="crash-val" class="crash-circle-val">1.00x</div>
            <div id="crash-sub" class="crash-circle-sub">ОЖИДАНИЕ</div>
        </div>
    </div>

    <div class="crash-history-pills" id="crash-history"></div>

    <div class="crash-bottom-ui">
        <button id="btn-crash-action" class="btn-crash-blue" onclick="handleCrashAction()">Сделать ставку 🚀</button>
        <div id="crash-players-info" class="crash-players-status">Ставок пока нет</div>
    </div>
</div>

<!-- PVP JACKPOT SCREEN -->
<div id="screen-pvp" class="game-screen ia-screen">
    <div class="game-top-bar ia-top">
        <button class="game-back-btn" onclick="closeGameScreen('pvp')">← Назад</button>
        <div class="ia-top-title">Ледяная арена</div>
        <div class="balance clickable" onclick="openDeposit()" style="padding:6px 12px;">
            <span class="balance-icon">$</span><span class="global-balance">0.10</span>
        </div>
    </div>

    <div class="ia-wrap">
        <div class="ia-mini-row">
            <div class="ia-mini">
                <small>ПОСЛЕДНИЙ РАУНД</small>
                <b id="ia-last-name">—</b>
                <span id="ia-last-val"></span>
            </div>
            <div class="ia-mini gold">
                <small>КРУПНЕЙШИЙ ВЫИГРЫШ</small>
                <b id="ia-lucky-name">—</b>
                <span id="ia-lucky-val"></span>
            </div>
        </div>

        <div class="ia-info-row">
            <span>Раунд <b id="ia-round">—</b></span>
            <span>Банк <b id="ia-pot">$0.00</b></span>
            <button class="ia-help" onclick="iaToggleHelp()" aria-label="Как играть">?</button>
        </div>

        <div class="ia-help-card" id="ia-help" hidden>
            Каждый ставит, и его зона на арене занимает долю банка, равную доле ставки.
            Каждую 3-ю игру в арену заходит «Туча бот» со ставкой от $0.10 до $2.00. В остальных играх раунд стартует, когда ставят двое игроков. Ставки от $0.20 до $200. Появляется шарик со стрелкой: стрелка быстро крутится, шарик летит туда, куда она показала,
            рикошетит от стен и за 7 секунд постепенно останавливается в одной из зон. Владелец зоны забирает банк за вычетом комиссии.
            Шанс победы равен твоей доле в банке.
        </div>

        <div class="ia-arena">
            <canvas id="ia-canvas"></canvas>
            <div class="ia-big" id="ia-big"></div>
            <div class="ia-biglbl" id="ia-biglbl"></div>
        </div>

        <div class="ia-status" id="ia-status">Подключаемся…</div>

        <div class="ia-actions">
            <button class="ia-add" id="ia-add" onclick="iaOpenBet()">ДОБАВИТЬ</button>
            <button class="ia-cancel" id="ia-cancel" onclick="pvCancelBet()" hidden>ОТМЕНА</button>
        </div>
        <div class="ia-mine" id="ia-mine">Ты в раунде: $0.00</div>

        <div class="ia-emos" id="ia-emos"></div>

        <div class="ia-card">
            <div class="ia-card-h"><span>ИГРОКИ</span><span id="ia-count">(0)</span></div>
            <div id="ia-players" class="ia-list"></div>
        </div>
        <div class="ia-card">
            <div class="ia-card-h"><span>ИСТОРИЯ РАУНДОВ</span></div>
            <div id="ia-hist" class="ia-list"></div>
        </div>
        <div class="ia-note">Комиссия <b id="ia-fee">8%</b> · победитель забирает банк</div>
    </div>

    <div class="ia-modal" id="ia-modal" hidden onclick="if(event.target===this) iaCloseBet()">
        <div class="ia-sheet">
            <div class="ia-sheet-h"><b>Сделать ставку</b><button onclick="iaCloseBet()" aria-label="Закрыть">✕</button></div>
            <input id="ia-bet-input" type="text" inputmode="decimal" value="0.20" oninput="pvUI()">
            <div class="ia-quick"><button onclick="pvSet(0.2)">0.20</button><button onclick="pvSet(1)">1</button><button onclick="pvSet(5)">5</button><button onclick="pvSet(25)">25</button><button onclick="pvSet(100)">100</button><button onclick="pvSet(200)">MAX</button></div>
            <div class="ia-min">Ставка от $0.20 до $200 · «Туча бот» заходит каждую 3-ю игру</div>
            <button class="ia-confirm" id="ia-go" onclick="pvBet()">ПОДТВЕРДИТЬ</button>
        </div>
    </div>
</div>

<!-- МЕГА КОЛЕСО: экран игры -->
<div id="screen-mw" class="game-screen">
    <div class="mw-top">
        <button class="mw-back" onclick="closeGameScreen('mw')">← Мега колесо</button>
        <div class="mw-bal" onclick="openDeposit()"><i>$</i><span class="global-balance">0.10</span></div>
    </div>
    <div class="mw-wrap">
        <div class="mw-stage">
            <div id="mw-fx" class="mw-fx"></div>
            <div class="mw-arcwrap">
                <div class="mw-arc"><div id="mw-wheel" class="mw-wheel"></div></div>
                <div id="mw-ptr" class="mw-ptr"></div>
                <div id="mw-pop" class="mw-pop">
                    <div class="mw-pslot"><div class="mw-pview"><div id="mw-tstrip" class="mw-xstrip"></div></div></div>
                    <div class="mw-pslot"><div class="mw-pview"><div id="mw-xstrip" class="mw-xstrip"></div></div></div>
                </div>
            </div>
            <div id="mw-bars" class="mw-bars"></div>
            <div id="mw-center" class="mw-center">
                <div id="mw-big" class="mw-big">—</div>
                <div id="mw-sub" class="mw-sub">Подключаемся…</div>
            </div>
        </div>
        <div class="mw-panel">
            <div class="mw-lab">СТАВКА</div>
            <div class="mw-row">
                <button class="mw-sq" type="button" onclick="mwStep(-1)">−</button>
                <input id="mw-bet" class="mw-in" type="text" inputmode="decimal" value="0.10" autocomplete="off">
                <button class="mw-sq" type="button" onclick="mwStep(1)">+</button>
            </div>
            <div class="mw-chips">
                <button type="button" onclick="mwChip('half')">½</button>
                <button type="button" onclick="mwChip('x2')">x2</button>
                <button type="button" onclick="mwChip('max')">MAX</button>
            </div>
        </div>
        <div id="mw-cells" class="mw-cells"></div>
        <div id="mw-msg" class="mw-msg"></div>
        <div class="mw-hint">Колесо выбирает сектор, доп. рулетка — множитель x2–x10, «—» (без множителя) или «✕» (проигрыш) · до $10 на сектор · итог до x50</div>
    </div>
    <div id="mw-toast"></div>
</div>

<!-- MINES GAME SCREEN (старый, больше не открывается) -->
<div id="screen-mines" class="game-screen">
    <div class="mx-top">
        <button class="mx-backbtn" onclick="closeGameScreen('mines')">← Мины</button>
        <div class="mx-bal" onclick="openDeposit()"><i>$</i><span class="global-balance">0.10</span></div>
    </div>
    <div class="mx-wrap">
        <img class="mx-banner" src="./minuuu.png" alt="Мины">
        <div id="mx-board" class="mx-board mx-idle"></div>
        <div id="mx-ladder" class="mx-ladder"></div>
        <div id="mx-info" class="mx-info"></div>
        <button id="mx-main" class="mx-btn" onclick="minesMainBtn()"><span id="mx-main-t">Сделать ставку</span></button>
        <div class="mx-hint">❄️ Мины и выплаты считает защищённый сервер</div>
        <div class="mx-hist-h"><span>МОИ ИГРЫ</span><span>ПОСЛЕДНИЕ</span></div>
        <div id="mx-hist" class="mx-hist"></div>
    </div>

    <div id="mx-toast" class="mx-toast"></div>

    <div id="mx-win" class="mx-win" onclick="minesCloseWin()">
        <div id="mx-conf" class="mx-conf"></div>
        <div class="mx-win-card">
            <button class="mx-win-x" onclick="minesCloseWin()">×</button>
            <div class="mx-win-t">Победа!</div>
            <div class="mx-win-ic">☁️</div>
            <div id="mx-win-amt" class="mx-win-amt">+$0.00</div>
            <div id="mx-win-sub" class="mx-win-sub"></div>
        </div>
    </div>

    <div id="mx-sheet" class="mx-sheet-wrap" onclick="if(event.target===this)minesCloseSheet()">
        <div class="mx-sheet">
            <button class="mx-x" onclick="minesCloseSheet()" aria-label="Закрыть">×</button>
            <div class="mx-sheet-t">Сделать ставку</div>
            <div class="mx-bet-box"><i>$</i><input id="mx-bet" type="number" min="0.01" step="0.01" value="0.10" inputmode="decimal"></div>
            <div class="mx-chips">
                <button type="button" onclick="minesChip('min')">MIN</button>
                <button type="button" onclick="minesChip('half')">½</button>
                <button type="button" onclick="minesChip('x2')">×2</button>
                <button type="button" onclick="minesChip('max')">MAX</button>
            </div>
            <div class="mx-size-box">
                <div class="mx-mines-head">
                    <span class="mx-bomb">🧩</span>
                    <div><b>Размер поля</b><small>Больше поле — больше клеток и ход игры дольше</small></div>
                </div>
                <div id="mx-sizes" class="mx-sizes">
                    <button type="button" data-n="3">3×3</button>
                    <button type="button" data-n="5" class="on">5×5</button>
                    <button type="button" data-n="7">7×7</button>
                    <button type="button" data-n="10">10×10</button>
                </div>
            </div>
            <div class="mx-mines-box">
                <div class="mx-mines-head">
                    <span class="mx-bomb">💣</span>
                    <div><b>Выберите кол-во мин</b><small>Больше мин — выше коэффициент</small></div>
                </div>
                <div class="mx-slider-row">
                    <span id="mx-count" class="mx-badge">3</span>
                    <input id="mx-slider" type="range" min="1" max="24" value="3">
                </div>
            </div>
            <button id="mx-start" class="mx-btn" onclick="minesStart()">Сделать ставку</button>
        </div>
    </div>
</div>

<!-- UPGRADE GAME SCREEN -->
<div id="screen-upgrade" class="game-screen">
    <div class="game-top-bar">
        <button class="game-back-btn" onclick="closeGameScreen('upgrade')">← Апгрейд</button>
        <div class="balance clickable" onclick="openDeposit()" style="padding: 6px 12px;">
            <span class="balance-icon">$</span><span class="global-balance">0.10</span>
        </div>
    </div>

<div id="u2" class="u2">
 <div class="u2-title">Апгрейд</div>
 <div class="u2-stage">
  <div class="u2-side" id="u2-src"></div>
  <div class="u2-ringwrap" id="u2-ring">
   <svg viewBox="0 0 200 200"><circle class="u2-track" cx="100" cy="100" r="84" fill="none" stroke-width="12"/><g id="u2-arc-rotor" style="transform-origin:100px 100px;transform-box:view-box"><circle id="u2-arc" class="u2-arc" cx="100" cy="100" r="84" fill="none" stroke-width="12" stroke-linecap="round" stroke-dasharray="0 999" transform="rotate(-90 100 100)"/></g></svg>
   <div class="u2-rotor" id="u2-rotor"><i></i></div>
   <div class="u2-center"><div class="u2-pct" id="u2-pct">—</div><div class="u2-cap" id="u2-cap">ВЫБЕРИ ЦЕЛЬ</div></div>
  </div>
  <div class="u2-side" id="u2-dst"></div>
 </div>
 <div class="u2-mults" id="u2-mults"><button data-x="2" onclick="u2Mult(2)">x2</button><button data-x="5" onclick="u2Mult(5)">x5</button><button data-x="10" onclick="u2Mult(10)">x10</button><button data-x="25" onclick="u2Mult(25)">x25</button><button data-x="50" onclick="u2Mult(50)">x50</button></div>
 <button class="u2-go" id="u2-go" onclick="u2Go()" disabled>Улучшить</button>
 <div class="u2-msg" id="u2-msg">Выбери исходный предмет и цель.</div>
 <div class="u2-cols">
  <div><div class="u2-ch"><h3>Мои подарки</h3><button id="u2-sort-my" onclick="u2Sort('my')">По росту ↑</button><input placeholder="Поиск" oninput="u2Search('my',this.value)"></div><div class="u2-list" id="u2-my"></div></div>
  <div><div class="u2-ch"><h3>Для апгрейда</h3><button id="u2-sort-dst" onclick="u2Sort('dst')">По росту ↑</button><input placeholder="Поиск" oninput="u2Search('dst',this.value)"></div><div class="u2-list" id="u2-dst-list"></div></div>
 </div>
</div>
<div class="upgrade-content" id="upg-legacy" style="display:none">
        <div class="upg-stage" id="upg-stage">
            <svg class="upg-svg" viewBox="0 0 300 300" aria-hidden="true">
                <g id="upg-ticks"></g>
                <circle cx="150" cy="150" r="118" fill="none" stroke="#2c2411" stroke-width="18"/>
                <circle id="upg-arc" cx="150" cy="150" r="118" fill="none" stroke="#ffc928" stroke-width="18" stroke-dasharray="0 999" transform="rotate(-90 150 150)"/>
                <circle cx="150" cy="150" r="108" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="1"/>
                <circle cx="150" cy="150" r="96" fill="#15110a" stroke="rgba(255,201,40,.22)" stroke-width="2"/>
            </svg>
            <div class="upg-face">
                <svg class="upg-emblem" viewBox="0 0 80 80" aria-hidden="true"><path d="M40 4 71 22v36L40 76 9 58V22Z" fill="none" stroke="#ffc928" stroke-width="3" stroke-linejoin="round"/><path d="M28 55c-7 0-11-4-10-10 1-5 5-8 10-8 2-7 9-10 15-8 5 2 8 5 9 10 5 0 8 4 8 8 0 5-4 8-9 8Z" fill="#ffc928"/><circle cx="34" cy="46" r="2" fill="#15110a"/><circle cx="46" cy="46" r="2" fill="#15110a"/></svg>
                <div id="upgrade-wheel-chance" class="upg-chance">47%</div>
                <div id="upgrade-wheel-mult" class="upg-mult">x2.01</div>
                <div id="upgrade-wheel-caption" class="upg-caption">ШАНС ПОБЕДЫ</div>
            </div>
            <div id="upgrade-wheel-ring" class="upg-rotor">
                <svg class="upg-svg" viewBox="0 0 300 300" aria-hidden="true"><polygon points="150,48 137,20 163,20" fill="#fff4c2" stroke="#ffc928" stroke-width="3" stroke-linejoin="round"/></svg>
            </div>
        </div>
        <div class="upgrade-mode-switch">
            <button id="upgrade-mode-money" class="upgrade-mode-btn active" type="button" onclick="setUpgradeMode('money')">💵 Ставка балансом</button>
            <button id="upgrade-mode-gift" class="upgrade-mode-btn" type="button" onclick="setUpgradeMode('gift')">🎁 Ставка подарком</button>
        </div>

        <div id="upgrade-gift-panel" class="upgrade-gift-panel" style="display:none;">
            <div class="upgrade-gift-heading">Выбери подарок из инвентаря</div>
            <div class="upgrade-gift-hint">При победе подарок перейдёт на следующий уровень. Последний подарок можно обменять на баланс.</div>
            <div id="upgrade-gift-list" class="upgrade-gift-list"></div>
            <div id="upgrade-gift-target" class="upgrade-gift-target">Выбери подарок, чтобы увидеть следующий уровень</div>
        </div>

        <div class="upgrade-controls-grid">
            <div id="upgrade-stake-card" class="upgrade-control-card">
                <div class="upgrade-control-label">Ставка ($)</div>
                <div class="upgrade-value-row">
                    <button class="upgrade-step-btn" type="button" onclick="changeUpgradeBet(-0.01)" aria-label="Уменьшить ставку">−</button>
                    <input id="upgrade-bet" class="upgrade-bet-input" type="number" min="0.01" step="0.01" value="0.10" oninput="updateUpgradeUI()">
                    <button class="upgrade-step-btn" type="button" onclick="changeUpgradeBet(0.01)" aria-label="Увеличить ставку">+</button>
                </div>
                <div class="upgrade-mini-actions">
                    <button class="upgrade-mini-btn" type="button" onclick="changeUpgradeBet(0,'half')">½</button>
                    <button class="upgrade-mini-btn" type="button" onclick="changeUpgradeBet(0,'double')">x2</button>
                    <button class="upgrade-mini-btn" type="button" onclick="changeUpgradeBet(0,'max')">MAX</button>
                </div>
            </div>

            <div id="upgrade-chance-card" class="upgrade-control-card">
                <div class="upgrade-control-label">Шанс победы</div>
                <div class="upgrade-value-row">
                    <button class="upgrade-step-btn" type="button" onclick="changeUpgradeChance(-1)" aria-label="Уменьшить шанс">−</button>
                    <div id="upgrade-chance-value" class="upgrade-chance-number">47%</div>
                    <button class="upgrade-step-btn" type="button" onclick="changeUpgradeChance(1)" aria-label="Увеличить шанс">+</button>
                </div>
                <div class="upgrade-mini-actions">
                    <button class="upgrade-mini-btn" type="button" onclick="setUpgradeChance(25)">25%</button>
                    <button class="upgrade-mini-btn" type="button" onclick="setUpgradeChance(47)">47%</button>
                    <button class="upgrade-mini-btn" type="button" onclick="setUpgradeChance(75)">75%</button>
                </div>
            </div>
        </div>

        <div class="upgrade-range-card">
            <div class="upgrade-range-label">Шанс: <b id="upgrade-range-label">47%</b></div>
            <input id="upgrade-slider" type="range" min="1" max="85" value="47" step="1" oninput="setUpgradeChance(this.value)">
            <div id="upgrade-gift-lock-hint" class="upgrade-gift-lock-hint" style="display:none;">Шанс рассчитан автоматически по стоимости следующего подарка</div>
        </div>

        <div class="upgrade-stats">
            <div class="upgrade-stat">
                <div class="upgrade-stat-label">Множитель</div>
                <div id="upgrade-multiplier" class="upgrade-stat-value">2.01x</div>
            </div>
            <div class="upgrade-stat">
                <div class="upgrade-stat-label">Выплата</div>
                <div id="upgrade-payout" class="upgrade-stat-value">$0.20</div>
            </div>
        </div>

        <div id="upgrade-result" class="upgrade-result">Настрой ставку и шанс, затем нажми «АПГРЕЙД»</div>
        <div class="upgrade-speed" id="upgrade-speed"><span>СКОРОСТЬ</span>
            <button data-s="slow" onclick="setUpgradeSpeed('slow')">Медленно · 15с</button>
            <button data-s="normal" class="active" onclick="setUpgradeSpeed('normal')">Обычно · 7с</button>
            <button data-s="fast" onclick="setUpgradeSpeed('fast')">Быстро · 3с</button>
        </div>
        <button id="upgrade-button" class="primary upgrade-action" onclick="playUpgrade()">АПГРЕЙД</button>
    </div>
</div>

<!-- ROULETTE GAME SCREEN -->
<div id="screen-roulette" class="game-screen">
    <div class="game-top-bar">
        <button class="game-back-btn" onclick="closeGameScreen('roulette')">← Рулетка</button>
        <div class="balance clickable" onclick="openDeposit()" style="padding: 6px 12px;">
            <span class="balance-icon">$</span><span class="global-balance">0.10</span>
        </div>
    </div>

    <div class="roulette-content">
        <div class="roulette-stage" id="roulette-stage">
            <div class="roulette-wheel-wrapper">
                <div class="roulette-pointer"></div>
                <canvas id="roulette-canvas" width="270" height="270"></canvas>
            </div>
            <div id="roulette-status" class="roulette-status-badge">Сделайте ставку</div>
        </div>

        <!-- CATEGORY TABS -->
        <div class="roulette-nav-tabs">
            <button class="roulette-tab-btn active" onclick="setRouletteCategory('colors')">Цвета</button>
            <button class="roulette-tab-btn" onclick="setRouletteCategory('zero')">Зеро</button>
            <button class="roulette-tab-btn" onclick="setRouletteCategory('even_odd')">Чет/Нечет</button>
            <button class="roulette-tab-btn" onclick="setRouletteCategory('range')">Диапазон</button>
            <button class="roulette-tab-btn" onclick="setRouletteCategory('dozen')">Дюжина</button>
            <button class="roulette-tab-btn" onclick="setRouletteCategory('number')">Число</button>
        </div>

        <!-- BET OPTIONS PANEL -->
        <div id="roulette-options-container" class="roulette-options-container"></div>
        <div id="roulette-odds-info" class="roulette-odds-info">Вероятность и коэффициент рассчитываются по 38 секторам</div>

        <!-- STAKE INPUT & BUTTON -->
        <div class="panel" style="padding: 14px;">
            <label style="display:block; margin-bottom: 4px;">Сумма ставки ($)</label>
            <input id="roulette-bet" type="number" min="0.01" step="0.01" value="0.10">
            <button id="btn-roulette-action" class="primary gold" onclick="spinRoulette()">СДЕЛАТЬ СТАВКУ</button>
        </div>
    </div>
</div>

<!-- SNAKE GAME SCREEN -->
<div id="screen-snake" class="game-screen">
    <div class="game-top-bar">
        <button class="game-back-btn" onclick="closeGameScreen('snake')">← Змейка</button>
        <div class="balance clickable" onclick="openDeposit()" style="padding: 6px 12px;">
            <span class="balance-icon">$</span><span class="global-balance">0.10</span>
        </div>
    </div>
    <div class="snk-wrap">
        <div class="snk-rec"><span class="snk-cup">🏆</span><div><small>Рекорд игры</small><b id="snk-rec-name">—</b></div><em id="snk-rec-score">0 🍎</em></div>
        <div class="snk-hud">
            <div class="snk-chip">🍎 <b id="snk-score">0</b></div>
            <div class="snk-tiers" id="snk-tiers"></div>
            <div class="snk-chip">🎟️ <b id="snk-att">0</b></div>
        </div>
        <div class="snk-board" id="snk-board">
            <canvas id="snk-cv"></canvas>
            <div class="snk-ov" id="snk-ov"></div>
        </div>
        <div class="snk-padwrap"><div class="snk-pad" id="snk-pad"><i class="u">▲</i><i class="r">▶</i><i class="d">▼</i><i class="l">◀</i><div class="snk-knob" id="snk-knob"></div></div></div>
    </div>
</div>

<!-- MODALS -->

<!-- BET MODAL FOR CRASH -->
<div id="bet-modal-crash" class="deposit-overlay" onclick="if(event.target===this) this.classList.remove('active')">
    <div class="deposit-sheet">
        <div class="deposit-head">
            <span>🚀 Ваша ставка</span>
            <button class="deposit-close" onclick="$('bet-modal-crash').classList.remove('active')">✕</button>
        </div>
        <label style="margin-top:16px; display:block;">Введите сумму ($)</label>
        <input id="crash-bet-input" type="number" min="0.01" step="0.01" value="0.10">
        <button class="primary gold" onclick="confirmCrashBet()">ПОДТВЕРДИТЬ СТАВКУ</button>
    </div>
</div>

<!-- DEPOSIT MODAL -->
<div id="deposit-modal" class="deposit-overlay" onclick="if (event.target === this) closeDeposit()">
    <div class="deposit-sheet">
        <div class="deposit-head">
            <span>💳 Пополнение</span>
            <button class="deposit-close" onclick="closeDeposit()">✕</button>
        </div>
        <div style="margin: 8px 0 14px; color: #19569c; font-size: 12px; font-weight: 800; line-height: 1.45;">
            Оплата Telegram Stars ⭐. $1 = 110 ⭐. Минимум 10 ⭐. Баланс пополнится сразу после оплаты.
        </div>
        <div style="display:grid; grid-template-columns:repeat(5,1fr); gap:8px; margin-bottom:14px;">
            <button class="qty-btn" onclick="updateStarsHintSoon(); $('deposit-amount').value=1">$1</button>
            <button class="qty-btn" onclick="updateStarsHintSoon(); $('deposit-amount').value=5">$5</button>
            <button class="qty-btn" onclick="updateStarsHintSoon(); $('deposit-amount').value=10">$10</button>
            <button class="qty-btn" onclick="updateStarsHintSoon(); $('deposit-amount').value=25">$25</button>
            <button class="qty-btn" onclick="updateStarsHintSoon(); $('deposit-amount').value=50">$50</button>
        </div>
        <label>Сумма ($)</label>
        <input id="deposit-amount" type="number" min="0.09" step="0.01" value="5" oninput="updateStarsHint()">
        <div id="deposit-stars" style="margin:6px 0 10px;text-align:center;font-weight:900;color:#1869c6;">= 550 ⭐</div>
        <button id="deposit-pay" class="primary green" onclick="createDeposit()">ОПЛАТИТЬ ЗВЁЗДАМИ ⭐</button>
        <div style="margin-top:14px;padding:12px;border-radius:14px;background:#dae9fa;border:2px solid #6da8ec;text-align:center;font-size:12px;font-weight:800;color:#103a6b;line-height:1.5;">
            🚀 Пополнение через <b>xRocket</b>: напиши в <a href="https://t.me/tuchasupport_bot" target="_blank" onclick="if(window.Telegram&&Telegram.WebApp){Telegram.WebApp.openTelegramLink('https://t.me/tuchasupport_bot');return false;}" style="color:#1869c6;font-weight:1000;">@tuchasupport_bot</a>
        </div>
        <div id="deposit-status" style="min-height:18px; margin-top:12px; text-align:center; font-size:12px; font-weight:900;"></div>
    </div>
</div>
<div id="withdraw-modal" class="deposit-overlay" onclick="if (event.target === this) closeWithdraw()">
    <div class="deposit-sheet">
        <div class="deposit-head"><span>💸 Вывод средств</span><button class="deposit-close" onclick="closeWithdraw()">✕</button></div>
        <div class="wd-bal" id="wd-bal">$0.00</div>
        <div class="wd-note">Вывод денег оформляется через поддержку. Укажи сумму — мы скопируем готовый текст заявки с твоим ID, останется отправить его в чат поддержки.<br><br>🎁 Подарки вывести нельзя — их можно только <b>продать</b> в инвентаре или улучшить в апгрейде.</div>
        <label>Сумма вывода ($)</label>
        <input id="wd-amount" type="number" min="0.01" step="0.01" placeholder="0.00">
        <button class="primary green" style="margin-top:12px" onclick="wdContact()">НАПИСАТЬ В ПОДДЕРЖКУ</button>
        <div id="wd-status" style="min-height:18px;margin-top:12px;text-align:center;font-size:12px;font-weight:900;"></div>
    </div>
</div>


<!-- ADMIN MODAL -->
<div id="admin-modal" class="adm" style="display:none">
    <div class="adm-top"><b>👑 Админ-панель</b><button onclick="$('admin-modal').style.display='none'">✕</button></div>
    <div class="adm-tabs">
        <button class="on" data-t="over" onclick="adminTab('over')">📊 Обзор</button>
        <button data-t="players" onclick="adminTab('players')">👥 Игроки</button>
        <button data-t="games" onclick="adminTab('games')">🎮 Игры</button>
        <button data-t="promos" onclick="adminTab('promos')">🎟️ Промо</button>
        <button data-t="log" onclick="adminTab('log')">🧾 Журнал</button>
    </div>
    <div id="adm-over" class="adm-pane on">
        <div id="admin-dashboard" class="admin-stat-grid">Загрузка…</div>
        <div class="adm-h">🏆 Топ по балансу</div>
        <div id="adm-top"></div>
        <button class="adm-btn" onclick="openAdminPanel()" style="margin-top:12px">🔄 Обновить</button>
    </div>
    <div id="adm-players" class="adm-pane">
        <div class="adm-row2">
            <input id="admin-search" type="search" placeholder="Поиск по нику или ID…" oninput="renderAdminPlayers()">
            <select id="admin-sort" onchange="renderAdminPlayers()"><option value="bal">По балансу</option><option value="name">По имени</option><option value="ban">Забаненные</option></select>
        </div>
        <div id="admin-players-list" class="adm-list"><p style="text-align:center;">Загрузка...</p></div>
    </div>
    <div id="adm-games" class="adm-pane"><div id="adm-games-body">Загрузка…</div></div>
    <div id="adm-promos" class="adm-pane">
        <div class="adm-card">
            <div class="adm-h" style="margin-top:0">Новый промокод</div>
            <div style="display:grid;gap:8px;">
                <input id="admin-promo-code" type="text" maxlength="24" placeholder="КОД (например TUCHA10)" style="text-transform:uppercase">
                <select id="admin-promo-type"><option value="balance">На баланс — бонусные средства</option></select>
                <input id="admin-promo-amount" type="number" min="0.01" step="0.01" value="1" placeholder="Сумма награды ($)">
                <input id="admin-promo-wager" type="number" min="0" max="1000" step="0.5" value="0" placeholder="Вагер ×N (0 = без вагера)">
                <input id="admin-promo-limit" type="number" min="0" step="1" value="100" placeholder="Лимит активаций (0 = без лимита)">
                <label>Дата окончания (необязательно)</label>
                <input id="admin-promo-expiry" type="date">
                <button class="adm-btn green" onclick="adminCreatePromo()">СОЗДАТЬ ПРОМОКОД</button>
            </div>
            <div id="admin-promo-status" style="font-size:12px;font-weight:900;margin-top:8px;"></div>
        </div>
        <div id="admin-promos-list" style="margin-top:10px;">Загрузка промокодов...</div>
    </div>
    <div id="adm-log" class="adm-pane"><div id="admin-log" class="adm-card">…</div></div>
</div>

<!-- ADMIN PLAYER CARD -->
<div id="admin-player-modal" style="position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:1002;display:none;align-items:center;justify-content:center;padding:20px;">
    <div class="panel" style="width:100%;max-width:460px;max-height:86vh;overflow-y:auto;background:#ffffff;border-radius:20px;padding:18px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <h3 id="admin-player-title" style="margin:0;font-size:18px;">Игрок</h3>
            <button onclick="$('admin-player-modal').style.display='none'" style="background:#d1e4f9;border:none;padding:6px 12px;border-radius:10px;font-weight:950;color:#1869c6;">✕</button>
        </div>
        <div id="admin-player-body"></div>
    </div>
</div>

<!-- ADMIN INVENTORY VIEW MODAL -->
<div id="admin-inv-modal" style="position: fixed; inset: 0; background: rgba(0,0,0, 0.75); z-index: 1001; display: none; flex-direction: column; padding: 20px; align-items: center; justify-content: center;">
    <div class="panel" style="width: 100%; max-width: 450px; max-height: 80vh; display: flex; flex-direction: column; background: #ffffff; border-radius: 20px; padding: 18px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
            <h3 id="admin-inv-title" style="margin: 0; font-size: 18px; color: #05182d;">🎒 Инвентарь игрока</h3>
            <button onclick="$('admin-inv-modal').style.display='none'" style="background: #d1e4f9; border: none; padding: 6px 12px; border-radius: 10px; font-weight: 950; color: #1869c6;">✕</button>
        </div>
        <div id="admin-inv-sub" style="font-size: 13px; font-weight: 800; color: #16a34a; margin-bottom: 10px;"></div>
        <div id="admin-inv-list" class="inventory-grid" style="overflow-y: auto; max-height: 60vh; gap: 8px;"></div>
    </div>
</div>

<script>
const tg = window.Telegram?.WebApp;
try { tg?.ready(); tg?.expand(); tg?.setHeaderColor("#f1efff"); tg?.setBackgroundColor("#f1efff"); } catch(e) {}
const telegramUser = tg?.initDataUnsafe?.user || null;
const $ = id => document.getElementById(id);
function money(number) { return (Math.round((Number(number) + Number.EPSILON) * 100) / 100).toFixed(2); }
function haptic(type = "light") { try { tg?.HapticFeedback?.impactOccurred(type); } catch(e) {} }
function notify(type = "success") { try { tg?.HapticFeedback?.notificationOccurred(type); } catch(e) {} }

// Равномерный криптографический выбор без смещения по модулю.
function secureRandomInt(max) {
    if (!Number.isInteger(max) || max < 1) throw new Error("Некорректный диапазон случайного числа");
    if (window.crypto && window.crypto.getRandomValues) {
        const range = 0x100000000;
        const limit = Math.floor(range / max) * max;
        const data = new Uint32Array(1);
        let value;
        do { window.crypto.getRandomValues(data); value = data[0]; } while (value >= limit);
        return value % max;
    }
    return Math.floor(Math.random() * max);
}

// Старые записи в инвентаре автоматически показываются с английскими названиями.
function displayGiftName(value, imagePath = "") {
    const original = String(value || "").trim();
    const normalized = `${original} ${String(imagePath || "")}`.toLocaleLowerCase("ru").replace(/[._-]+/g, " ").replace(/\s+/g, " ");
    if (/морожен|ice\s*cream|icecream/.test(normalized)) return "Ice Cream";
    return original;
}

const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbz4L4uFeBBGDb9hxCjAuc6L9YHv-IT77kz6sWEJEYyvKURRojhb8SjjBOS4ViCnK_af/exec";
const userId = telegramUser ? String(telegramUser.id) : "demo_user";
const userName = telegramUser?.first_name || "Игрок";
let balance = 0.10;
let inventory = [];
let userLoaded = false;
let adminPlayersData = [];
let adminPasswordSession = "";
let adminKeySession = "";
let referralData = { invited_count: 0, referral_balance: 0, total_earned: 0, referral_link: "" };
let playerRtp = 1;
let inventoryVersion = 1;
let settingsRefreshTimer = null;
let inventorySaveQueue = Promise.resolve();
let savesPending = 0, lastLocalChange = 0;

const LOCAL_KEY = "tucha_user_data_" + userId;

// Удаляем устаревший удалённый NFT из сохранённых инвентарей.
function removeTorchNFT(items) {
    if (!Array.isArray(items)) return [];
    return items.filter(item => {
        const name = String(item?.name || "").trim().toLowerCase();
        const img = String(item?.img || "").trim().toLowerCase();
        return !(/^(torch|факел|fakel inft?)$/.test(name) || name.includes("torch") || name.includes("факел") || img.includes("fakelinft") || img.includes("fakel_inft"));
    });
}
function saveLocal() { try { localStorage.setItem(LOCAL_KEY, JSON.stringify({ balance, inventory })); } catch(e) {} }
function loadLocal() {
    try {
        let raw = localStorage.getItem(LOCAL_KEY);
        if (raw) {
            let data = JSON.parse(raw);
            if (isFinite(data.balance)) balance = Number(data.balance);
            if (Array.isArray(data.inventory)) {
                const cleaned = removeTorchNFT(data.inventory);
                inventory = cleaned;
                if (cleaned.length !== data.inventory.length) saveLocal();
            }
        }
    } catch(e) {}
}

function switchTab(name) {
    if (name === "games") { renderGameLevels(); refreshPlayerSettings(); }
    if (name === "wheel") loadWheel();
    if (name === "cases") csInit();
    document.querySelectorAll(".tab").forEach(s => s.classList.toggle("active", s.id === "tab-" + name));
    document.querySelectorAll("nav button").forEach(b => b.classList.toggle("active", b.dataset.tab === name));
    haptic();
}
function openProfileFromHeader() {
    const active = document.querySelector(".game-screen.active");
    if (active) closeGameScreen(active.id.replace("screen-", ""));
    switchTab("profile");
}

/* ===== УРОВНИ ИГР: игры открываются по обороту (сумме ставок). Пороги приходят с сервера (GAME_LEVELS в Code.gs) ===== */
let GAME_LEVELS = {
    crash:    { level: 1, turnover: 0,  name: "Ракетка" },
    roulette: { level: 2, turnover: 30, name: "Рулетка" },
    upgrade:  { level: 3, turnover: 80, name: "Апгрейд" }
};
let playerTurnover = 0;
// Игры, которые видны, но пока закрыты («Скоро»). Чтобы открыть Ракетку — поставь crash: false (и COMING_SOON в Code.gs).
const SOON_GAMES = { crash: true }; // Ракетка временно отключена
function playerLevelNow() {
    let lvl = 1;
    Object.keys(GAME_LEVELS).forEach(k => { const g = GAME_LEVELS[k]; if (playerTurnover + 1e-9 >= g.turnover && g.level > lvl) lvl = g.level; });
    return lvl;
}
function gameUnlocked(id) { const g = GAME_LEVELS[id]; return !g || playerTurnover + 1e-9 >= g.turnover; }
function lockedToast(id) {
    const g = GAME_LEVELS[id]; if (!g) return;
    try { alert(`🔒 «${g.name}» откроется на уровне ${g.level}.\nНужен оборот $${money(g.turnover)} (сумма ставок в играх).\nСейчас у тебя: $${money(playerTurnover)}.`); } catch (e) {}
    haptic("light");
}
function applyTurnover(d) {
    if (!d) return;
    if (d.levels && typeof d.levels === "object") GAME_LEVELS = d.levels;
    if (Number.isFinite(Number(d.turnover))) playerTurnover = Number(d.turnover);
    if (d.wager_left !== undefined) { wagerLeft = Number(d.wager_left) || 0; if (typeof updateWagerUI === "function") updateWagerUI(); }
    renderGameLevels();
}
function renderGameLevels() {
    const lvl = playerLevelNow();
    document.querySelectorAll("[data-game]").forEach(card => {
        const g = GAME_LEVELS[card.dataset.game]; if (!g) return;
        const soon = !!SOON_GAMES[card.dataset.game];
        const locked = soon || !gameUnlocked(card.dataset.game);
        card.classList.toggle("locked", locked);
        if (soon) card.setAttribute("data-lock", "🔜 Скоро"); else if (locked) card.setAttribute("data-lock", `🔒 Оборот $${money(g.turnover)}`); else card.removeAttribute("data-lock");
    });
    const next = Object.keys(GAME_LEVELS).map(k => ({ id: k, ...GAME_LEVELS[k] })).filter(g => playerTurnover + 1e-9 < g.turnover).sort((a, b) => a.turnover - b.turnover)[0];
    const prevTh = Math.max(0, ...Object.keys(GAME_LEVELS).map(k => GAME_LEVELS[k].turnover).filter(t => t <= playerTurnover + 1e-9));
    const pct = next ? Math.max(0, Math.min(100, (playerTurnover - prevTh) / (next.turnover - prevTh) * 100)) : 100;
    const panel = $("lvl-panel");
    if (panel) panel.innerHTML = `<div class="lvl-row"><b>Уровень ${lvl}</b><span>Оборот $${money(playerTurnover)}</span></div>
        <div class="lvl-bar"><i style="width:${pct}%"></i></div>
        <div class="lvl-next">${next ? `До «${esc(next.name)}» осталось $${money(next.turnover - playerTurnover)}` : "Все игры открыты 🎉"}</div>`;
    const pr = $("lvl-profile"); if (pr) pr.textContent = `Уровень ${lvl} · оборот $${money(playerTurnover)}`;
}

function openGameScreen(gameId) {
    if (SOON_GAMES[gameId]) { try { alert("🚀 «Ракетка» скоро откроется. Следи за обновлениями!"); } catch (e) {} haptic("light"); return; }
    if (GAME_LEVELS[gameId] && !gameUnlocked(gameId)) { lockedToast(gameId); return; }
    $("main-nav").style.display = "none";
    $("main-content").style.display = "none";
    $("screen-" + gameId).classList.add("active");
    if (gameId === 'roulette') drawRouletteWheel();
    if (gameId === 'pvp') pvOpen();
    if (gameId === 'snake') snkOpen();
    if (gameId === 'mines') { minesSync(); if (typeof mxEnterAnim === 'function') mxEnterAnim(); }
    if (gameId === 'mw') mwOpen();
    haptic("medium");
}
function closeGameScreen(gameId) {
    if (gameId === 'snake' && typeof snkClose === 'function') snkClose();
    if (gameId === 'pvp' && typeof pvClose === 'function') pvClose();
    if (gameId === 'mines') { minesCloseSheet(); minesCloseWin(); }
    if (gameId === 'mw' && typeof mwClose === 'function') mwClose();
    $("screen-" + gameId).classList.remove("active");
    if (GAME_LEVELS[gameId]) { renderGameLevels(); refreshPlayerSettings(); }
    $("main-nav").style.display = "flex";
    $("main-content").style.display = "block";
    haptic("light");
}

function isDBConnected() { return SCRIPT_URL && SCRIPT_URL.startsWith("http"); }
function updateBalanceUI() { document.querySelectorAll('.global-balance').forEach(el => el.textContent = money(balance)); }
function getStartParam() { return String(tg?.initDataUnsafe?.start_param || ""); }
// Мины работают на отдельном сервере Render (MINES_URL); деньги проводит мост Google Apps Script.
const MINES_URL = "https://tucha-mines.onrender.com";
const MX_BUILD = "mines-v3";
async function minesPost(payload) {
    const body = JSON.stringify({ ...payload, initData: tg?.initData || "" });
    if (!tg?.initData) throw new Error("[" + MX_BUILD + "] Нет данных Telegram (initData пуст). Открой игру через бота, а не по ссылке в браузере.");
    const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 45000); // Render может просыпаться ~30 c
    let r, txt = "";
    try {
        r = await fetch(MINES_URL, { method: "POST", body: body, signal: ctl.signal });
        txt = await r.text();
    } catch (e) {
        if (e && e.name === "AbortError") throw new Error("[" + MX_BUILD + "] Сервер Мин не ответил за 45 с. Открой " + MINES_URL + "/health и дождись «ok», потом повтори.");
        throw new Error("[" + MX_BUILD + "] Нет связи с сервером Мин (" + (e && e.message || e) + "). Проверь " + MINES_URL + "/health");
    } finally { clearTimeout(to); }
    let d; try { d = JSON.parse(txt); } catch (e) {
        throw new Error("[" + MX_BUILD + "] Сервер Мин ответил HTTP " + r.status + ": " + String(txt).replace(/<[^>]*>/g, " ").trim().slice(0, 120));
    }
    return d;
}
async function apiPost(payload) {
    const body = JSON.stringify({ ...payload, initData: tg?.initData || "", userid: payload.userid || userId, username: payload.username || userName });
    // Повтор безопасен только для операций с request_id: сервер вернёт тот же результат, ставка не задвоится.
    const tries = payload.request_id ? 3 : 1;
    let lastErr;
    for (let a = 0; a < tries; a++) {
        const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 25000);
        try {
            const response = await fetch(SCRIPT_URL, { method: "POST", body: body, signal: ctl.signal });
            const text = await response.text();
            let data; try { data = JSON.parse(text); } catch (e) { throw new Error("Сервер ответил не так, как ожидалось. Попробуй ещё раз."); }
            if (!data || typeof data !== "object") throw new Error("Сервер вернул пустой ответ.");
            return data;
        } catch (e) {
            lastErr = e && e.name === "AbortError" ? new Error("Сервер долго отвечает. Проверь соединение.") : e;
            if (a < tries - 1) await new Promise(r => setTimeout(r, 700 * (a + 1)));
        } finally { clearTimeout(to); }
    }
    throw lastErr;
}
let wagerLeft = 0, wagerTotal = 0;
function updateWagerUI() {
    const b = $("wager-box"); if (!b) return;
    if (wagerLeft > 0.004) { wagerTotal = Math.max(wagerTotal, wagerLeft); b.classList.add("on");
        $("wager-text").textContent = "Осталось отыграть по промокоду: $" + money(wagerLeft);
        $("wager-fill").style.width = Math.max(0, Math.min(100, (1 - wagerLeft / wagerTotal) * 100)) + "%";
    } else { wagerTotal = 0; b.classList.remove("on"); }
}
function applyReferralData(data) {
    if (!data) return;
    referralData = { ...referralData, ...data };
    $("ref-invited-count").textContent = String(Number(referralData.invited_count) || 0);
    $("ref-balance").textContent = "$" + money(referralData.referral_balance);
    $("ref-earned").textContent = "$" + money(referralData.total_earned);
    if (referralData.referral_link) $("ref-link").value = referralData.referral_link;
    $("ref-withdraw-btn").disabled = Number(referralData.referral_balance) <= 0;
}
function applyPlayerRtp(value) {
    const n = Number(value); playerRtp = Number.isFinite(n) ? Math.max(0, Math.min(3, n)) : 1;
}
function effectiveRtp() { return Math.max(0, Math.min(3, playerRtp)); }
function rtpChance(baseChance, mode) {
    return Math.max(0, Math.min(100, Number(baseChance) * effectiveRtp(mode || "dice")));
}
async function refreshPlayerSettings() {
    if (!isDBConnected() || !telegramUser) return;
    try {
        const d = await apiPost({ action: "get_settings", userid: userId, username: userName });
        if (d.status === "success") {
            applyPlayerRtp(d.rtp); applyReferralData(d.referral); applyTurnover(d);
            const activeRound = (typeof inCrash !== "undefined" && (inCrash || crashBusy)) || rouletteIsSpinning || upgradeBusy || (typeof towerState !== "undefined" && towerState === "playing") || (typeof minesState !== "undefined" && minesState === "playing") || (typeof upgradeBusy !== "undefined" && upgradeBusy) || (typeof rouletteIsSpinning !== "undefined" && rouletteIsSpinning) || (typeof opening !== "undefined" && opening);
            if (!activeRound && savesPending === 0 && Date.now() - lastLocalChange > 12000 && Number.isFinite(Number(d.balance)) && Math.abs(Number(d.balance) - balance) > 0.001) { balance = Number(d.balance); updateBalanceUI(); saveLocal(); }
        }
    } catch (e) { console.warn("Не удалось обновить настройки игрока:", e); }
}
async function copyReferralLink() {
    const link = $("ref-link").value; if (!link || !link.startsWith("http")) return alert("Ссылка ещё загружается.");
    try { await navigator.clipboard.writeText(link); $("ref-status").textContent = "Ссылка скопирована!"; }
    catch (e) { $("ref-link").select(); document.execCommand("copy"); $("ref-status").textContent = "Ссылка скопирована!"; }
}
async function withdrawReferralBalance() {
    const button = $("ref-withdraw-btn"); button.disabled = true;
    try {
        const d = await apiPost({ action: "withdraw_referral", userid: userId, username: userName });
        if (d.status !== "success") throw new Error(d.message || "Не удалось перевести средства.");
        balance = Number(d.balance) || balance; updateBalanceUI();
        await refreshPlayerSettings(); await apiPost({ action: "get", userid: userId, username: userName }).then(x => { if (x.status === "success") { balance = Number(x.balance) || 0; updateBalanceUI(); } });
        $("ref-status").textContent = "Переведено на игровой баланс: $" + money(d.transferred); saveLocal();
    } catch (e) { $("ref-status").textContent = e.message; }
    finally { button.disabled = Number(referralData.referral_balance) <= 0; }
}

function loadUserData() {
    loadLocal();
    updateBalanceUI(); 
    renderInventory();
    if (!isDBConnected()) return;
    fetch(SCRIPT_URL, { method: "POST", body: JSON.stringify({action: "get", userid: userId, username: userName, start_param: getStartParam(), initData: tg?.initData || ""}) })
    .then(res => res.json()).then(data => {
        if(data.status === "success") {
            balance = parseFloat(data.balance); applyTurnover(data);
            try{ const ar=document.getElementById("admin-row"); if(ar) ar.style.display = data.is_admin ? "" : "none"; }catch(e){}
            let removedTorchFromServer = false;
            if (data.inventory !== undefined) {
                try {
                    let parsed = typeof data.inventory === 'string' ? JSON.parse(data.inventory) : data.inventory;
                    if (Array.isArray(parsed)) {
                        const cleaned = removeTorchNFT(parsed);
                        removedTorchFromServer = cleaned.length !== parsed.length;
                        inventory = cleaned;
                    }
                } catch(e){}
            }
            if (removedTorchFromServer) saveUserData();
            else saveLocal();
            inventoryVersion = Number(data.inventory_version) || 1;
            applyPlayerRtp(data.rtp);
            applyReferralData({ invited_count: data.invited_count, referral_balance: data.referral_balance, total_earned: data.referral_total_earned, referral_link: data.referral_link });
            refreshPlayerSettings();
            if (!settingsRefreshTimer) settingsRefreshTimer = setInterval(refreshPlayerSettings, 10000);
            updateBalanceUI(); 
            userLoaded = true; 
            renderInventory();
            if (Number(data.credited) > 0) onDepositCredited(Number(data.credited));
            checkPayments(true);
        }
    }).catch(()=>{ updateBalanceUI(); renderInventory(); });
}

function saveUserData() {
    saveLocal();
    if (!isDBConnected()) return Promise.resolve();
    savesPending++; lastLocalChange = Date.now();
    inventorySaveQueue = inventorySaveQueue.catch(() => {}).then(async () => {
        // Snapshot is made only when this queued request executes, not when it is enqueued.
        // Thus an old delayed save cannot overwrite a newer inventory snapshot.
        const snapshot = { balance:Number(balance)||0, inventory:JSON.stringify(inventory) };
        const d = await apiPost({ action:"update", balance:snapshot.balance, inventory:snapshot.inventory, inventory_version:inventoryVersion });
        if(d.status==="success"){
            if(d.inventory_conflict){
                try{inventory=JSON.parse(d.inventory||"[]");}catch(e){inventory=[];}
                inventoryVersion=Number(d.inventory_version)||inventoryVersion;
                // Do not overwrite authoritative server balance with a stale client snapshot.
                balance=Number(d.balance??balance); saveLocal(); updateBalanceUI(); renderInventory();
            }else inventoryVersion=Number(d.inventory_version)||inventoryVersion;
        }else console.warn("Не удалось сохранить игру:",d.message);
    }).catch(e=>console.warn("Ошибка сохранения игры:",e)).finally(()=>{ savesPending--; lastLocalChange = Date.now(); });
    return inventorySaveQueue;
}

$("header-username").textContent = userName;
if (telegramUser) {
    $("username").textContent = userName;
    if (telegramUser.photo_url) {
        const photo = `<img src="${telegramUser.photo_url}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">`;
        $("avatar").innerHTML = photo;
        $("header-avatar").innerHTML = photo;
    }
}

function esc(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function logGame(game, bet, win) {
    if (!isDBConnected() || !telegramUser) return;
    apiPost({ action: "log_game", game: game, bet: Number(bet) || 0, win: Number(win) || 0 }).catch(() => {});
}

/* CRASH (RACKET) — серверная версия: точку краха знает только сервер, браузер лишь рисует полёт */
/* ===== РАКЕТКА v3: раунды идут постоянно, отсчёт 5с, ставку делает игрок в окне отсчёта, результат считает сервер ===== */
let crashState = "waiting", crashBet = 0, inCrash = false, crashBusy = false, crashMultiplier = 1;
let crashGrowth = 0.08, crashMaxWin = 500;
let crashRound = null, crashMyBet = null, crashOffset = 0;
let crashPollT = null, crashPollBusy = false, crashRAF = null, crashHistoryList = [];
let crashSeenHist = Object.create(null), crashAnimated = Object.create(null);

function getPillClass(x) {
    if (x < 2) return 'pill-low';
    if (x < 5) return 'pill-mid';
    if (x < 10) return 'pill-high';
    return 'pill-epic';
}
function updateCrashHistoryUI() {
    const cont = $("crash-history");
    if (!cont) return;
    cont.innerHTML = "";
    crashHistoryList.slice(0, 8).forEach(val => {
        const d = document.createElement("div");
        d.className = "history-pill " + getPillClass(val);
        d.textContent = Number(val).toFixed(2) + "x";
        cont.appendChild(d);
    });
}
function crashNow() { return Date.now() + crashOffset; }
function crashBtnSet(text, bg, disabled) {
    const b = $("btn-crash-action");
    if (!b) return;
    b.textContent = text;
    b.classList.toggle("is-cashout", String(text).indexOf("ЗАБРАТЬ") >= 0);
    b.classList.toggle("is-muted", !!disabled);
    b.disabled = !!disabled;
}
function crashPushHist(point, id) {
    if (crashSeenHist[id]) return;
    crashSeenHist[id] = true;
    crashHistoryList.unshift(Number(Number(point).toFixed(2)));
    if (crashHistoryList.length > 12) crashHistoryList.pop();
    updateCrashHistoryUI();
}

// Опрос состояния. Работает только когда экран Ракетки открыт.
async function crashPoll() {
    if (crashPollBusy) return;
    crashPollBusy = true;
    try {
        const d = await apiPost({action: "crash_state"});
        if (d.status === "success") crashApply(d);
    } catch (e) {}
    crashPollBusy = false;
    crashPollT = null;
    const sc = $("screen-crash");
    if (sc && sc.classList.contains("active")) {
        const fast = crashRound && crashRound.phase === "flying";
        crashPollT = setTimeout(crashPoll, fast ? 350 : 700);
    }
}
function crashApply(d) {
    crashOffset = Number(d.now) - Date.now();
    if (typeof d.balance === "number") { balance = d.balance; updateBalanceUI(); }
    const r = d.round;
    crashRound = r;
    crashMyBet = d.my_bet || null;
    crashGrowth = Number(d.growth) || 0.08;
    crashMaxWin = Number(d.max_win) || 500;

    // Прошлый раунд: в историю и, если ещё не показали, анимация падения
    if (d.prev && d.prev.id) {
        crashPushHist(d.prev.point, d.prev.id);
        if (!crashAnimated[d.prev.id]) { crashAnimated[d.prev.id] = true; crashBoom(d.prev.point); }
    }
    if (r.phase === "crashed") {
        crashPushHist(r.point, r.id);
        if (!crashAnimated[r.id]) { crashAnimated[r.id] = true; crashBoom(r.point); }
    }
    crashRender();
}
function crashRender() {
    const r = crashRound;
    if (!r) return;
    const rocket = $("crash-rocket-img"), val = $("crash-val"), sub = $("crash-sub");
    const info = $("crash-players-info");
    const bet = crashMyBet && crashMyBet.round_id === r.id ? crashMyBet : null;

    if (r.phase === "countdown") {
        stopCrashFrame();
        const s = Math.max(0, Math.ceil(r.remain_ms / 1000));
        const trail = $("crash-flight-trail"); if (trail) { trail.style.width = "0%"; trail.style.opacity = "0"; }
        if (rocket && !crashAnimating) {
            rocket.src = "./rocket.png";
            rocket.style.transition = "transform .3s ease-out, opacity .3s";
            rocket.style.transform = "translateY(0px)"; rocket.style.opacity = "1";
        }
        if (val) { val.textContent = "1.00x"; val.style.color = "#ffffff"; }
        if (sub) sub.textContent = "СТАРТ ЧЕРЕЗ " + s + "С";
        if (bet) crashBtnSet("СТАВКА ПРИНЯТА · $" + money(bet.bet), "#f59e0b", true);
        else crashBtnSet("Сделать ставку 🚀", "linear-gradient(180deg, #4da9ff, #2563eb)", false);
        if (info) info.textContent = bet ? "Ты в раунде. Ждём старт" : "Ставки открыты: успей до старта";
    }
    else if (r.phase === "flying") {
        if (rocket && rocket.src.indexOf("rocket.gif.gif") < 0) rocket.src = "./rocket.gif.gif";
        if (sub) sub.textContent = "ПОЛЁТ";
        if (val) val.style.color = "#ffffff";
        startCrashFrame();
        if (bet && bet.status === "open") {
            crashBtnSet("ЗАБРАТЬ $" + money(bet.bet * crashCurMult()), "linear-gradient(135deg, #16a34a, #059669)", false);
            if (info) info.textContent = "Ставка $" + money(bet.bet) + " · забери до краша";
        } else {
            crashBtnSet("ПОЛЁТ", "#94a3b8", true);
            if (info) info.textContent = bet ? "Ты уже забрал или проиграл" : "Ставки закрыты до следующего раунда";
        }
    }
    else { // crashed: анимация уже играет, ждём следующий раунд
        stopCrashFrame();
        if (sub && !crashAnimating) sub.textContent = "КРАШ";
        crashBtnSet("РАУНД ЗАВЕРШЁН", "#94a3b8", true);
        if (info) {
            if (bet && bet.status === "won") info.textContent = "Выигрыш: $" + money(bet.payout);
            else if (bet && bet.status === "lost") info.textContent = "Проигрыш: $" + money(bet.bet);
            else info.textContent = "Следующий раунд скоро";
        }
    }
}
function crashCurMult() {
    const r = crashRound; if (!r) return 1;
    const ms = Math.max(0, crashNow() - r.start_at);
    return Math.max(1, Math.floor(Math.exp(crashGrowth * ms / 1000) * 100) / 100);
}
function startCrashFrame() {
    if (crashRAF) return;
    const tick = () => {
        crashRAF = null;
        const r = crashRound;
        if (!r || r.phase !== "flying") return;
        const m = crashCurMult();
        const val = $("crash-val");
        if (val) val.textContent = m.toFixed(2) + "x";
        const img = $("crash-rocket-img");
        if (img && !crashAnimating) {
            const elapsed = Math.max(0, crashNow() - r.start_at);
            const progress = 1 - Math.exp(-elapsed / 5200);
            const x = -18 + Math.min(190, progress * 255);
            const y = -Math.min(235, progress * 310) + Math.sin(Date.now() / 115) * 4;
            const tilt = -8 - Math.min(22, progress * 26);
            img.style.transform = "translate3d(" + x + "px," + y + "px,0) rotate(" + tilt + "deg) scale(" + (1 + progress * .12) + ")";
            const trail = $("crash-flight-trail");
            if (trail) {
                trail.style.width = Math.min(66, 10 + progress * 66) + "%";
                trail.style.opacity = String(.25 + progress * .65);
            }
        }
        if (crashMyBet && crashMyBet.round_id === r.id && crashMyBet.status === "open") {
            const b = $("btn-crash-action");
            if (b && !b.disabled) b.textContent = "ЗАБРАТЬ $" + money(crashMyBet.bet * m);
        }
        crashRAF = requestAnimationFrame(tick);
    };
    crashRAF = requestAnimationFrame(tick);
}
function stopCrashFrame() { if (crashRAF) cancelAnimationFrame(crashRAF); crashRAF = null; }

let crashAnimating = false;
function crashBoom(point) {
    const img = $("crash-rocket-img"), val = $("crash-val"), sub = $("crash-sub");
    const sky = document.querySelector("#screen-crash .crash-sky");
    stopCrashFrame();
    const trail = $("crash-flight-trail"); if (trail) { trail.style.width = "0%"; trail.style.opacity = "0"; }
    crashAnimating = true;
    if (val) { val.textContent = Number(point).toFixed(2) + "x"; val.style.color = "#e11d48"; }
    if (sub) sub.textContent = "КРАШ 💥";
    haptic("heavy");
    if (img) {
        img.style.transition = "transform 1s cubic-bezier(.5,0,.9,.4), opacity .9s";
        img.style.transform = "translate(-40px,460px) rotate(230deg) scale(.45)";
        img.style.opacity = "0";
    }
    if (sky) {
        sky.classList.remove("crash-shake"); void sky.offsetWidth; sky.classList.add("crash-shake");
        const boom = document.createElement("div");
        boom.className = "crash-boom"; boom.textContent = "💥";
        sky.appendChild(boom);
        setTimeout(() => boom.remove(), 900);
    }
    setTimeout(() => {
        crashAnimating = false;
        if (img) {
            img.src = "./rocket.png";
            img.style.transition = "none";
            img.style.transform = "translateY(-40px)"; img.style.opacity = "0";
            requestAnimationFrame(() => {
                img.style.transition = "transform .6s ease-out, opacity .6s";
                img.style.transform = "translateY(0px)"; img.style.opacity = "1";
            });
        }
        if (crashRound) crashRender();
    }, 2600);
}

function startCrashRound() {
    if (!crashPollT && !crashPollBusy) crashPoll();
}
// Кнопка: без ставки — окно ставки, в полёте с ставкой — забрать
function handleCrashAction() {
    const r = crashRound;
    if (!r) return;
    if (r.phase === "countdown") {
        if (crashMyBet && crashMyBet.round_id === r.id) return;
        $("bet-modal-crash").classList.add("active"); haptic(); return;
    }
    if (r.phase === "flying" && crashMyBet && crashMyBet.round_id === r.id && crashMyBet.status === "open") crashCashout();
}
async function crashCashout() {
    if (crashBusy) return;
    crashBusy = true;
    try {
        const d = await apiPost({action: "crash_cashout"});
        if (d.status !== "success") throw new Error(d.message || "Не удалось забрать.");
        if (d.crashed) { alert("Опоздал: ракета уже упала на x" + Number(d.point).toFixed(2)); }
        else {
            balance = d.balance; updateBalanceUI(); notify("success");
            if (crashMyBet) { crashMyBet.status = "won"; crashMyBet.payout = d.payout; }
            logGame("crash", crashMyBet ? crashMyBet.bet : 0, d.payout);
        }
        crashPoll();
    } catch (e) { alert(e.message || "Ошибка"); }
    crashBusy = false;
}
async function confirmCrashBet() {
    const bet = Math.round(Number($("crash-bet-input").value) * 100) / 100;
    if (!isFinite(bet) || bet <= 0) { alert("Неверная сумма"); return; }
    if (bet > balance) { alert("Недостаточно средств"); return; }
    $("bet-modal-crash").classList.remove("active");
    try {
        const d = await apiPost({action: "crash_bet", bet: bet});
        if (d.status !== "success") throw new Error(d.message || "Ставка не принята.");
        balance = d.balance; updateBalanceUI(); haptic("medium");
        crashMyBet = {round_id: d.round_id, bet: bet, status: "open", payout: 0};
        crashPoll();
    } catch (e) { alert(e.message || "Ставка не принята."); }
}
setInterval(() => {
    const sc = $("screen-crash");
    if (sc && sc.classList.contains("active") && !crashPollT && !crashPollBusy) crashPoll();
}, 1000);

/* MINES v6 — Google Apps Script считает игру. Клетка открывается ТОЛЬКО после ответа сервера:
   никакого «сначала зелёная, потом мина». Поля 3×3 / 5×5 / 7×7 / 10×10, звуки, иконка. */
let minesState="idle", minesBusy=false, minesWait=false, minesGame=null, minesMaxBet=100, minesHist=[], minesRound=0, minesWinTimer=null, minesToastTimer=null, minesSize=5;
// n — сторона поля, cells — клеток, min/max — сколько мин можно выбрать (должно совпадать с server.js)
const MX_RTP=0.92; // должно совпадать с MINES_RTP в Code.gs
const MX_SIZES={3:{cells:9,min:1,max:8},5:{cells:25,min:1,max:24},7:{cells:49,min:2,max:40},10:{cells:100,min:3,max:50}};
const MX_STAR=`<svg viewBox="0 0 24 24" width="54%" height="54%"><path d="M17.5 18C19.985 18 22 15.985 22 13.5C22 11.156 20.206 9.231 17.9 9.024C17.434 5.587 14.484 3 10.9 3C7.034 3 3.9 6.134 3.9 10C3.9 10.238 3.912 10.474 3.935 10.706C2.236 11.355 1 12.988 1 14.9C1 17.164 2.836 19 5.1 19H17.5Z" fill="#bfe0fa" stroke="#8ec2ee" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
const MX_CHEST=`<div class="hz-lid"><svg viewBox="0 0 100 100"><circle cx="50" cy="52" r="46" fill="#4d5d75"/><circle cx="50" cy="50" r="45" fill="#6f819c"/><circle cx="50" cy="50" r="38" fill="#9db0c8"/><circle cx="50" cy="50" r="29" fill="none" stroke="#7b8fab" stroke-width="3"/><circle cx="50" cy="50" r="19" fill="none" stroke="#7b8fab" stroke-width="3"/><path d="M50 14V86M14 50H86" stroke="#8aa0bc" stroke-width="3"/><circle cx="50" cy="50" r="6" fill="#5d6f89"/><circle cx="20" cy="50" r="2.6" fill="#51627c"/><circle cx="80" cy="50" r="2.6" fill="#51627c"/><circle cx="50" cy="82" r="2.6" fill="#51627c"/><path d="M12 44C10 28 24 14 42 13C58 12 66 18 74 16C70 24 60 26 54 32C48 40 40 38 34 44C28 50 18 54 12 44Z" fill="#ffffff"/><path d="M14 46C20 54 30 50 34 45C40 39 48 41 54 33C50 38 42 36 36 40C28 46 20 44 14 46Z" fill="#cfe3f7"/><circle cx="72" cy="70" r="7" fill="#ffffff"/><circle cx="66" cy="76" r="4" fill="#ffffff"/><circle cx="80" cy="62" r="3" fill="#e6f1fc"/></svg></div>`;
const MX_GEM=`<div class="hz-bird"><svg viewBox="0 0 100 100"><defs><linearGradient id="pzC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd36b"/><stop offset="1" stop-color="#f2a53a"/></linearGradient><linearGradient id="pzE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9a04a"/><stop offset="1" stop-color="#b9691f"/></linearGradient></defs><path d="M50 92L10 24Q50 4 90 24Z" fill="#00000026" transform="translate(2 4)"/><path d="M50 90L11 25Q50 6 89 25Z" fill="url(#pzC)" stroke="#c97a1e" stroke-width="2" stroke-linejoin="round"/><path d="M11 25Q50 6 89 25L86 31Q50 14 14 31Z" fill="url(#pzE)" stroke="#a85a14" stroke-width="1.5" stroke-linejoin="round"/><path d="M30 44Q40 52 48 46M60 60Q68 56 72 48M44 70Q50 76 56 70" stroke="#fff3b0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/><circle cx="34" cy="40" r="8" fill="#c8312b"/><circle cx="34" cy="40" r="8" fill="none" stroke="#8f1d1a" stroke-width="1.5"/><circle cx="31" cy="37" r="1.8" fill="#e8574d"/><circle cx="64" cy="42" r="8" fill="#c8312b"/><circle cx="64" cy="42" r="8" fill="none" stroke="#8f1d1a" stroke-width="1.5"/><circle cx="61" cy="39" r="1.8" fill="#e8574d"/><circle cx="49" cy="63" r="7" fill="#c8312b"/><circle cx="49" cy="63" r="7" fill="none" stroke="#8f1d1a" stroke-width="1.5"/><circle cx="46.5" cy="60.5" r="1.6" fill="#e8574d"/><circle cx="50" cy="26" r="2.4" fill="#4caf50"/><circle cx="24" cy="30" r="1.8" fill="#4caf50"/><circle cx="76" cy="30" r="1.8" fill="#4caf50"/></svg><i class="hz-sp s1"></i><i class="hz-sp s2"></i><i class="hz-sp s3"></i></div>`;
const MX_MINE=`<div class="mx-bomb-gif" aria-label="Бомба">💣</div>`;

function mxN(){ return (minesGame&&minesGame.size)||minesSize; }
function mxRequestId(){ return "mx_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2,12); }
// Превью лесенки до старта (настоящие значения приходят с сервера)
function minesLadderLocal(mines,size){
    const cells=MX_SIZES[size||minesSize].cells, out=[]; let prob=1;
    for(let s=1;s<=cells-mines;s++){ prob*=(cells-mines-(s-1))/(cells-(s-1)); out.push(Math.max(1.01,Math.floor(MX_RTP/prob*100)/100)); }
    return out;
}
/* ---------- звуки Мин (Web Audio, без файлов) ---------- */
function mxCtx(){
    if(typeof tuchaSoundsEnabled!=="undefined" && !tuchaSoundsEnabled) return null;
    try{
        const C=window.AudioContext||window.webkitAudioContext; if(!C) return null;
        window.tuchaAudioCtx=window.tuchaAudioCtx||new C();
        if(window.tuchaAudioCtx.state==="suspended") window.tuchaAudioCtx.resume();
        return window.tuchaAudioCtx;
    }catch(e){ return null; }
}
function mxBeep(f,d,type,vol,delay,to){
    const ctx=mxCtx(); if(!ctx) return;
    try{
        const t=ctx.currentTime+(delay||0), o=ctx.createOscillator(), g=ctx.createGain();
        o.type=type||"sine"; o.frequency.setValueAtTime(f,t);
        if(to) o.frequency.exponentialRampToValueAtTime(to,t+d);
        g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(vol||.06,t+.012); g.gain.exponentialRampToValueAtTime(.0001,t+d);
        o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t+d+.03);
    }catch(e){}
}
function mxTap(){ mxBeep(480,.05,"square",.022); }                                   // нажатие на клетку
function mxGem(n){ const f=520*Math.pow(1.06,Math.min(n,20)); mxBeep(f,.11,"sine",.06); mxBeep(f*1.5,.15,"sine",.05,.07); }   // безопасно: тон растёт с каждым шагом
function mxCash(){ [660,880,1100,1320].forEach((f,i)=>mxBeep(f,.17,"sine",.06,i*.08)); }  // выигрыш / забрать
function mxStartSnd(){ mxBeep(330,.09,"triangle",.05); mxBeep(494,.12,"triangle",.05,.08); }
function mxBoom(){                                                                  // мина: взрыв
    const ctx=mxCtx(); if(!ctx) return;
    try{
        const len=Math.floor(ctx.sampleRate*.45), buf=ctx.createBuffer(1,len,ctx.sampleRate), ch=buf.getChannelData(0);
        for(let i=0;i<len;i++) ch[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.2);
        const src=ctx.createBufferSource(), g=ctx.createGain(); src.buffer=buf; g.gain.value=.22; src.connect(g); g.connect(ctx.destination); src.start();
    }catch(e){}
    mxBeep(150,.4,"sawtooth",.09,0,40);
}
function minesSpark(c){ for(let k=0;k<9;k++){ const p=document.createElement("b"); p.className="mx-spark"; const a=k/9*6.283; p.style.setProperty("--dx",Math.cos(a)*38+"px"); p.style.setProperty("--dy",Math.sin(a)*38+"px"); c.appendChild(p); setTimeout(()=>p.remove(),800); } }
// Взрыв мины: вспышка + огненные/дымные частицы + ударное кольцо — всё рисуется CSS, без внешних файлов
function mxExplode(c){
    if(!c) return;
    const flash=document.createElement("b"); flash.className="mx-boom-flash"; c.appendChild(flash); setTimeout(()=>flash.remove(),420);
    const ring=document.createElement("b"); ring.className="mx-boom-ring"; c.appendChild(ring); setTimeout(()=>ring.remove(),650);
    const N=16;
    for(let k=0;k<N;k++){
        const a=(k/N)*6.283 + Math.random()*0.4, dist=30+Math.random()*34, isSmoke=k%3===0;
        const p=document.createElement("b");
        p.className="mx-boom-part"+(isSmoke?" smoke":"");
        p.style.setProperty("--dx",Math.cos(a)*dist+"px");
        p.style.setProperty("--dy",Math.sin(a)*dist+"px");
        p.style.setProperty("--rot",(Math.random()*360-180)+"deg");
        p.style.setProperty("--sz",(isSmoke?10+Math.random()*8:4+Math.random()*5)+"px");
        p.style.animationDelay=(Math.random()*40)+"ms";
        c.appendChild(p);
        setTimeout(()=>p.remove(),isSmoke?900:700);
    }
}
function mxEnterAnim(){
    if(minesState==="playing") return;
    const n=mxN();
    [...$("mx-board").children].forEach((c,i)=>{ c.classList.remove("mx-in"); void c.offsetWidth; c.style.animationDelay=((i%n)*35+Math.floor(i/n)*35)+"ms"; c.classList.add("mx-in"); });
}
function mxCell(i){ return $("mx-board").children[i]; }
function buildMines(animateIn){
    minesRound++; minesWait=false;
    const n=mxN(), g=$("mx-board");
    g.innerHTML=""; g.dataset.n=n; g.style.setProperty("--n",n); g.classList.remove("mx-wait");
    for(let i=0;i<n*n;i++){
        const c=document.createElement("button");
        c.type="button"; c.className="mx-cell"; c.disabled=true; c.dataset.i=i;
        c.innerHTML=`<div class="mx-inner"><div class="mx-front">${MX_CHEST}</div><div class="mx-back"></div></div>`;
        c.onclick=()=>minesOpen(i);
        if(animateIn){ c.classList.add("mx-in"); c.style.animationDelay=((i%n)*30+Math.floor(i/n)*30)+"ms"; }
        g.appendChild(c);
    }
}
// Перевернуть клетку: kind = "safe" | "mine"
function minesFlip(i,kind,o){
    o=o||{}; const c=mxCell(i); if(!c) return;
    c.querySelector(".mx-back").innerHTML = kind==="mine"?MX_MINE:MX_GEM;
    c.classList.remove("pending"); c.disabled=true;
    if(o.instant) c.classList.add("nt");
    c.classList.add("open",kind);
    if(o.dim) c.classList.add("dim");
    if(o.glow){ c.classList.add("glow"); setTimeout(()=>c.classList.remove("glow"),900); minesSpark(c); }
    if(o.instant) requestAnimationFrame(()=>requestAnimationFrame(()=>c.classList.remove("nt")));
}
function minesRevealRest(mines){
    const token=minesRound; let k=0;
    const left=[...$("mx-board").children].filter(c=>!c.classList.contains("open")).length;
    const step=Math.max(6,Math.min(38,1400/Math.max(1,left)));
    [...$("mx-board").children].forEach((c,i)=>{
        if(c.classList.contains("open")) return;
        c.disabled=true;
        const kind=mines.includes(i)?"mine":"safe";
        setTimeout(()=>{ if(token===minesRound) minesFlip(i,kind,{dim:true}); },160+(k++)*step);
    });
}
function minesRenderLadder(lad,opened){
    const box=$("mx-ladder");
    box.innerHTML=lad.map((m,i)=>`<div class="mx-step ${i===opened-1?"on":""} ${i<opened-1?"past":""}"><span class="mx-dot"></span><div><em>★${i+1}</em><b>x${m.toFixed(2)}</b></div></div>`).join("");
    const t=box.querySelector(".on");
    if(t) box.scrollTo({left:t.offsetLeft-box.clientWidth/2+t.clientWidth/2,behavior:"smooth"}); else box.scrollLeft=0;
}
function minesInfo(t,c){ const e=$("mx-info"); e.textContent=t; e.className="mx-info "+(c||""); }
function minesRefreshUI(){
    const g=minesGame, b=$("mx-main"), t=$("mx-main-t");
    b.classList.remove("green","loading");
    const n=g?g.opened.length:0;
    if(minesState==="playing"){
        if(n<1){ b.disabled=true; t.textContent="Забрать $0.00"; minesInfo("Открой клетку без мины",""); }
        else {
            const w=Math.floor(g.bet*g.mult*100)/100;
            b.disabled=false; b.classList.add("green"); t.textContent="Забрать $"+money(w);
            minesInfo("Множитель x"+g.mult.toFixed(2)+(g.ladder[n]?" · дальше x"+g.ladder[n].toFixed(2):""),"");
        }
    } else if(minesState==="finished"){ b.disabled=false; t.textContent="Играть снова"; }
    else { b.disabled=false; t.textContent="Сделать ставку"; minesInfo("Выбери ставку, поле и количество мин",""); }
    const lad=g?g.ladder:minesLadderLocal(Number($("mx-slider").value),minesSize);
    minesRenderLadder(lad,n);
}
// Полная перерисовка (старт игры / продолжение после обновления страницы)
function minesPaint(animateIn){
    buildMines(animateIn);
    const g=minesGame, board=$("mx-board");
    board.classList.remove("mx-lose","mx-won");
    board.classList.toggle("mx-idle",minesState==="idle");
    if(g) g.opened.forEach(i=>minesFlip(i,"safe",{instant:true}));
    if(minesState==="playing") [...board.children].forEach(c=>{ if(!c.classList.contains("open")) c.disabled=false; });
    minesRefreshUI();
}
function minesToast(a,b){
    const e=$("mx-toast"); e.innerHTML=`<span class="ok">✓</span><div><b>${a}</b><small>${b}</small></div>`;
    e.classList.add("on"); clearTimeout(minesToastTimer); minesToastTimer=setTimeout(()=>e.classList.remove("on"),1900);
}
function minesRecord(bet,mult,win){
    minesHist.unshift({bet:bet,mult:mult,win:win}); minesHist=minesHist.slice(0,6); minesRenderHist();
}
function minesRenderHist(){
    const e=$("mx-hist");
    e.innerHTML=minesHist.length?minesHist.map(h=>`<div class="mx-row"><div><b>Ставка $${money(h.bet)}</b><small>${h.win>0?"x"+Number(h.mult).toFixed(2):"мина"}</small></div><span class="${h.win>0?"up":"dn"}">${h.win>0?"+$"+money(h.win):"−$"+money(h.bet)}</span></div>`).join(""):`<div class="mx-empty">Здесь появятся твои раунды</div>`;
}
function minesShowWin(amount,mult){
    $("mx-win-amt").textContent="+$"+money(amount);
    $("mx-win-sub").textContent="x"+Number(mult).toFixed(2)+" · деньги уже на балансе";
    const conf=$("mx-conf"); conf.innerHTML="";
    const cols=["#facc15","#60a5fa","#34d399","#f472b6","#fb923c"];
    for(let i=0;i<34;i++){
        const s=document.createElement("i");
        s.style.left=(Math.random()*100)+"%"; s.style.background=cols[i%cols.length];
        s.style.animationDelay=(Math.random()*0.6)+"s"; s.style.animationDuration=(1.6+Math.random()*1.4)+"s";
        conf.appendChild(s);
    }
    $("mx-win").classList.add("on"); clearTimeout(minesWinTimer); minesWinTimer=setTimeout(minesCloseWin,3800);
}
function minesCloseWin(){ clearTimeout(minesWinTimer); $("mx-win").classList.remove("on"); }

function minesLose(d,hit){
    const bet=minesGame.bet;
    minesState="finished";
    const board=$("mx-board"); board.classList.remove("mx-idle"); board.classList.add("mx-lose");
    minesFlip(hit,"mine"); mxCell(hit).classList.add("hit"); mxBoom(); mxExplode(mxCell(hit));
    board.classList.add("mx-shake"); setTimeout(()=>board.classList.remove("mx-shake"),600);
    minesRevealRest(d.mines||[]);
    minesRecord(bet,0,0);
    minesRefreshUI(); minesInfo("ПРОИГРЫШ −$"+money(bet),"lose"); notify("error");
}
function minesWin(d){
    const g=minesGame;
    minesState="finished";
    balance=Number(d.balance)||balance; updateBalanceUI(); saveLocal();
    const board=$("mx-board"); board.classList.remove("mx-idle"); board.classList.add("mx-won");
    minesRevealRest(d.mines||[]);
    minesRecord(g.bet,d.mult,d.payout);
    minesRefreshUI(); minesInfo("ВЫИГРЫШ +$"+money(d.payout)+" · x"+Number(d.mult).toFixed(2),"win"); notify("success"); mxCash();
    setTimeout(()=>{ if(minesState==="finished") minesShowWin(d.payout,d.mult); },750);
}
function minesMainBtn(){
    if(minesBusy||minesWait) return;
    if(minesState==="playing") minesCashout(); else minesOpenSheet();
}
function minesOpenSheet(){ if(minesState==="playing") return; minesPickSize(minesSize,true); $("mx-sheet").classList.add("open"); $("mx-start").disabled=false; }
function minesCloseSheet(){ $("mx-sheet").classList.remove("open"); }
function minesChip(k){
    const i=$("mx-bet"); let v=Number(i.value)||0;
    if(k==="min") v=0.10; else if(k==="half") v=v/2; else if(k==="x2") v=v*2; else v=Math.min(balance,minesMaxBet);
    v=Math.max(0.01,Math.floor(v*100)/100); i.value=v.toFixed(2); haptic("light");
}
// Выбор размера поля (3×3 / 5×5 / 7×7 / 10×10)
function minesPickSize(n,silent){
    n=Number(n); const s=MX_SIZES[n]; if(!s) return;
    minesSize=n;
    document.querySelectorAll("#mx-sizes button").forEach(b=>b.classList.toggle("on",Number(b.dataset.n)===n));
    const sl=$("mx-slider"); sl.min=s.min; sl.max=s.max;
    sl.value=Math.max(s.min,Math.min(s.max,Number(sl.value)||s.min));
    mxSliderUi();
    if(minesState==="idle"){ minesGame=null; buildMines(false); $("mx-board").classList.add("mx-idle"); }
    if(!silent){ mxTap(); haptic("light"); }
}
function mxSliderUi(){
    const sl=$("mx-slider"), v=Number(sl.value), mn=Number(sl.min), mx=Number(sl.max);
    $("mx-count").textContent=v; sl.style.setProperty("--p",((v-mn)/Math.max(1,mx-mn)*100)+"%");
    if(minesState==="idle") minesRenderLadder(minesLadderLocal(v,minesSize),0);
}

// Вход на экран: подтягиваем состояние с сервера (незаконченная игра продолжится)
async function minesSync(){
    if(minesBusy) return; minesBusy=true;
    try{
        const d=await minesPost({action:"mines_state"});
        if(d.status!=="success") throw new Error(d.message||"Не удалось загрузить Мины.");
        balance=Number(d.balance)||0; updateBalanceUI(); saveLocal();
        minesMaxBet=Number(d.max_bet)||100;
        if(d.active){ minesState="playing"; minesGame=d.active; minesGame.size=minesGame.size||5; minesSize=minesGame.size; minesCloseSheet(); minesPaint(false); }
        else { minesState="idle"; minesGame=null; minesPaint(false); minesOpenSheet(); }
    }catch(e){
        minesState="idle"; minesGame=null;
        try{ minesPaint(false); mxSliderUi(); minesInfo("Нет связи с сервером Мин. Закрой и открой Мины ещё раз.","lose"); }catch(_){}
        alert(e.message||"Ошибка загрузки.");
    }
    finally{ minesBusy=false; }
}
let mxChain=Promise.resolve(), mxGen=0;
function mxQueue(fn){ const p=mxChain.then(fn); mxChain=p.catch(()=>{}); return p; }
function minesStart(){
    if(minesBusy||minesState==="playing") return;
    const bet=Math.round(Number($("mx-bet").value)*100)/100, mines=Number($("mx-slider").value), size=minesSize;
    if(!(bet>=0.01)) return alert("Введи сумму ставки.");
    if(bet>minesMaxBet) return alert("Максимальная ставка $"+minesMaxBet);
    if(bet>balance) return alert("Недостаточно средств.");
    // Поле рисуется СРАЗУ, сервер подтверждает в фоне
    const gen=++mxGen;
    balance=Math.round((balance-bet)*100)/100; updateBalanceUI();
    minesState="playing"; minesGame={game_id:"tmp",bet:bet,mines:mines,size:size,opened:[],mult:1,ladder:minesLadderLocal(mines,size)};
    minesCloseSheet(); minesCloseWin(); minesPaint(true); mxStartSnd(); haptic("medium");
    mxQueue(async()=>{
        try{
            const d=await minesPost({action:"mines_start",request_id:mxRequestId(),bet:bet,mines:mines,size:size});
            if(d.status!=="success") throw new Error(d.message||"Сервер не принял ставку.");
            if(gen!==mxGen) return;
            balance=Number(d.balance)||0; updateBalanceUI(); saveLocal();
            if(minesGame&&minesGame.game_id==="tmp"&&d.active) minesGame.game_id=d.active.game_id;
        }catch(e){
            if(gen!==mxGen) return;
            mxGen++; minesState="idle"; minesGame=null; balance=Math.round((balance+bet)*100)/100; updateBalanceUI();
            minesPaint(false); minesOpenSheet(); alert(e.message||"Не удалось начать игру.");
            if(/начат/i.test(e.message||"")) minesSync();
        }
    });
}
function minesOpen(i){
    if(minesState!=="playing") return;
    const c=mxCell(i); if(!c||c.disabled||c.classList.contains("open")) return;
    const g=minesGame; if(!g||g.opened.indexOf(i)>=0) return;
    const gen=mxGen;
    g.opened.push(i); const n=g.opened.length;
    if(g.ladder&&g.ladder[n-1]) g.mult=g.ladder[n-1];
    minesFlip(i,"safe",{glow:true}); mxGem(n); haptic("light"); minesRefreshUI();
    mxQueue(async()=>{
        if(gen!==mxGen) return;
        try{
            const d=await minesPost({action:"mines_open",request_id:mxRequestId(),cell:i});
            if(gen!==mxGen) return;
            if(d.status!=="success") throw new Error(d.message||"Ошибка хода.");
            if(d.boom){
                mxGen++;
                const k=g.opened.indexOf(i);
                g.opened.slice(k+1).forEach(x=>{ const e=mxCell(x); if(e) e.classList.remove("open","safe","glow"); });
                g.opened=g.opened.slice(0,k);
                const cc=mxCell(i); if(cc) cc.classList.remove("open","safe","glow");
                minesLose(d,i);
            } else if(d.finished){ mxGen++; minesWin(d); }
        }catch(e){
            if(gen!==mxGen) return;
            mxGen++; alert(e.message||"Ошибка хода."); minesSync();
        }
    });
}
async function minesCashout(){
    if(minesBusy||minesWait||minesState!=="playing") return;
    minesBusy=true; $("mx-main").disabled=true; $("mx-main").classList.add("loading");
    try{
        const d=await mxQueue(()=>{ if(minesState!=="playing") throw new Error("Игра уже окончена."); return minesPost({action:"mines_cashout",request_id:mxRequestId()}); });
        if(d.status!=="success") throw new Error(d.message||"Не удалось забрать выигрыш.");
        minesWin(d);
    }catch(e){ alert(e.message||"Ошибка."); minesBusy=false; minesSync(); return; }
    minesBusy=false;
}
if($("mx-slider")) $("mx-slider").addEventListener("input",()=>{ mxSliderUi(); mxBeep(600+Number($("mx-slider").value)*8,.03,"square",.012); });
if($("mx-sizes")) $("mx-sizes").addEventListener("click",e=>{ const b=e.target.closest("button[data-n]"); if(b) minesPickSize(b.dataset.n); });
minesRenderHist();

/* UPGRADE LOGIC */
let upgradeState = "idle";
let upgradeChance = 47;
let upgradeBusy = false;
let upgradeMode = "money";
let upgradeGiftIndex = null;
const UPGRADE_RTP = 92.0; // Серверный RTP; результат всегда определяется сервером.

const UPGRADE_GIFTS = [
    { name: "Мишка", price: 0.20, img: "./bear.png" },
    { name: "Подарок", price: 0.40, img: "./box.png" },
    { name: "Бокс", price: 0.50, img: "./box.png" },
    { name: "Ракетка", price: 0.75, img: "./rocket.png" },
    { name: "Кубок", price: 1.00, img: "./trofei.png" },
    { name: "Ndtice", price: 7.50, img: "./ndtice.png" }
];
const UPGRADE_TOP_GIFT_BALANCE = 10.00;

function getUpgradeBet() {
    const value = Number($("upgrade-bet").value);
    return Math.round((value + Number.EPSILON) * 100) / 100;
}

function upgradeGiftLevel(item) {
    if (!item) return -1;
    const name = String(item.name || "").trim().toLocaleLowerCase("ru");
    const img = String(item.img || "").toLowerCase();
    const byName = UPGRADE_GIFTS.findIndex(g => g.name.toLocaleLowerCase("ru") === name);
    return byName >= 0 ? byName : UPGRADE_GIFTS.findIndex(g => img.endsWith(g.img.replace("./", "").toLowerCase()));
}

function getSelectedUpgradeGift() {
    if (upgradeGiftIndex === null || upgradeGiftIndex < 0 || upgradeGiftIndex >= inventory.length) return null;
    const item = inventory[upgradeGiftIndex];
    return upgradeGiftLevel(item) >= 0 ? item : null;
}

function getUpgradeGiftTarget(item) {
    const level = upgradeGiftLevel(item);
    if (level < 0) return null;
    if (level < UPGRADE_GIFTS.length - 1) {
        const target = UPGRADE_GIFTS[level + 1];
        return { type: "gift", ...target };
    }
    return { type: "balance", name: "На баланс", price: UPGRADE_TOP_GIFT_BALANCE, img: "" };
}

function renderUpgradeGiftList() {
    const list = $("upgrade-gift-list");
    if (!list) return;
    const available = inventory.map((item, index) => ({ item, index, level: upgradeGiftLevel(item) })).filter(x => x.level >= 0);
    if (!available.some(x => x.index === upgradeGiftIndex)) upgradeGiftIndex = available.length ? available[0].index : null;
    if (!available.length) {
        list.innerHTML = '<div class="upgrade-gift-empty">В инвентаре пока нет подарков. Открой кейс и получи призы.</div>';
        $("upgrade-gift-target").textContent = "Сначала получи подарок в кейсе";
        if ($("upgrade-button")) $("upgrade-button").disabled = upgradeBusy || upgradeMode === "gift";
        return;
    }
    list.innerHTML = available.map(({ item, index, level }) => {
        const gift = UPGRADE_GIFTS[level];
        return `<button type="button" class="upgrade-gift-choice ${index === upgradeGiftIndex ? "selected" : ""}" onclick="selectUpgradeGift(${index})">
            <img src="${gift.img}" alt="${gift.name}">
            <span class="upgrade-gift-choice-name">${gift.name}</span>
            <span class="upgrade-gift-choice-price">$${money(gift.price)}</span>
        </button>`;
    }).join("");
    updateUpgradeGiftTarget();
    if ($("upgrade-button")) $("upgrade-button").disabled = upgradeBusy || (upgradeMode === "gift" && !getSelectedUpgradeGift());
}

function updateUpgradeGiftTarget() {
    const item = getSelectedUpgradeGift();
    const targetBox = $("upgrade-gift-target");
    if (!targetBox) return;
    if (!item) {
        targetBox.textContent = "Выбери подарок из инвентаря";
        return;
    }
    const target = getUpgradeGiftTarget(item);
    if (target.type === "gift") {
        targetBox.innerHTML = `<img src="${target.img}" alt="${target.name}"><span>При победе: <strong>${displayGiftName(target.name, target.img)}</strong><br>Стоимость $${money(target.price)}</span>`;
    } else {
        targetBox.innerHTML = `<span style="font-size:25px;">💵</span><span>Максимальный подарок — <strong>Ndtice</strong><br>При победе: <strong>$${money(target.price)} на баланс</strong></span>`;
    }
    const selectedButtons = $("upgrade-gift-list").querySelectorAll(".upgrade-gift-choice");
    selectedButtons.forEach(btn => btn.classList.remove("selected"));
    const available = inventory.map((x,i)=>({x,i})).filter(({x})=>upgradeGiftLevel(x)>=0);
    const selectedPosition = available.findIndex(x => x.i === upgradeGiftIndex);
    if (selectedPosition >= 0 && selectedButtons[selectedPosition]) selectedButtons[selectedPosition].classList.add("selected");
}

function selectUpgradeGift(index) {
    if (upgradeBusy) return;
    const item = inventory[index];
    if (!item || upgradeGiftLevel(item) < 0) return;
    upgradeGiftIndex = index;
    updateUpgradeUI();
    haptic("light");
}

function setUpgradeMode(mode) {
    if (upgradeBusy) return;
    upgradeMode = mode === "gift" ? "gift" : "money";
    $("upgrade-mode-money").classList.toggle("active", upgradeMode === "money");
    $("upgrade-mode-gift").classList.toggle("active", upgradeMode === "gift");
    $("upgrade-gift-panel").style.display = upgradeMode === "gift" ? "block" : "none";
    $("upgrade-stake-card").style.display = upgradeMode === "money" ? "block" : "none";
    $("upgrade-bet").disabled = upgradeMode !== "money";
    $("upgrade-chance-card").classList.toggle("controls-locked", upgradeMode === "gift");
    $("upgrade-slider").disabled = upgradeMode === "gift";
    $("upgrade-chance-card").querySelectorAll("button").forEach(b => b.disabled = upgradeMode === "gift");
    $("upgrade-gift-lock-hint").style.display = upgradeMode === "gift" ? "block" : "none";
    if (upgradeMode === "gift") renderUpgradeGiftList();
    $("upgrade-result").className = "upgrade-result";
    $("upgrade-result").textContent = upgradeMode === "gift" ? "Выбери подарок и попробуй улучшить его" : "Настрой ставку и шанс, затем нажми «АПГРЕЙД»";
    $("upgrade-wheel-caption").textContent = "ШАНС ПОБЕДЫ";
    $("upgrade-wheel-ring").classList.remove("won", "lost");
    updateUpgradeUI();
    haptic("light");
}

function updateUpgradeUI() {
    const bet = getUpgradeBet();
    let chance = upgradeChance;
    let multiplier = UPGRADE_RTP / Math.max(1, upgradeChance);
    let payout = Math.round((Math.max(0, bet) * multiplier + Number.EPSILON) * 100) / 100;

    if (upgradeMode === "gift") {
        const item = getSelectedUpgradeGift();
        const target = getUpgradeGiftTarget(item);
        if (item && target) {
            const level = upgradeGiftLevel(item);
            const sourcePrice = UPGRADE_GIFTS[level].price;
            multiplier = target.price / sourcePrice;
            chance = Math.min(95, Math.max(1, UPGRADE_RTP / multiplier));
            payout = target.price;
            $("upgrade-payout").innerHTML = target.type === "gift"
                ? `<span style="font-size:17px;">🎁 ${displayGiftName(target.name, target.img)}</span><br><small style="font-size:11px;">$${money(target.price)}</small>`
                : `<span style="font-size:19px;">$${money(target.price)}</span><br><small style="font-size:10px;">на баланс</small>`;
        } else {
            chance = upgradeChance;
            multiplier = UPGRADE_RTP / Math.max(1, upgradeChance);
            $("upgrade-payout").textContent = "—";
        }
    } else {
        $("upgrade-payout").textContent = "$" + money(payout);
    }

    const shownChance = Math.max(1,Math.min(95,chance));
    $("upgrade-chance-value").textContent = (upgradeMode === "gift" ? shownChance.toFixed(1).replace(/\.0$/, "") : Math.round(shownChance)) + "%";
    $("upgrade-range-label").textContent = (upgradeMode === "gift" ? shownChance.toFixed(1).replace(/\.0$/, "") : Math.round(shownChance)) + "%";
    $("upgrade-wheel-chance").textContent = (upgradeMode === "gift" ? shownChance.toFixed(1).replace(/\.0$/, "") : Math.round(shownChance)) + "%";
    $("upgrade-wheel-mult").textContent = "x" + multiplier.toFixed(2);
    $("upgrade-multiplier").textContent = multiplier.toFixed(2) + "x";
    $("upgrade-wheel-ring").style.setProperty("--upgrade-chance", shownChance + "%");
    if (upgradeMode === "money") {
        $("upgrade-slider").value = upgradeChance;
        $("upgrade-slider").style.background = `linear-gradient(90deg,#37bdf2 ${upgradeChance}%,#e7f4fb ${upgradeChance}%)`;
        $("upgrade-bet").max = Math.max(0, balance).toFixed(2);
    } else {
        $("upgrade-slider").value = chance;
        $("upgrade-slider").style.background = `linear-gradient(90deg,#37bdf2 ${chance}%,#e7f4fb ${chance}%)`;
        renderUpgradeGiftList();
    }
}

function setUpgradeChance(value) {
    if (upgradeBusy || upgradeMode === "gift") return;
    upgradeChance = Math.min(95, Math.max(1, Math.round(Number(value) || 1)));
    $("upgrade-slider").value = upgradeChance;
    updateUpgradeUI();
    haptic("light");
}

function changeUpgradeChance(delta) {
    if (upgradeMode === "gift") return;
    setUpgradeChance(upgradeChance + Number(delta));
}

function changeUpgradeBet(delta, mode) {
    if (upgradeBusy || upgradeMode !== "money") return;
    let current = getUpgradeBet();
    if (mode === "half") current = Math.floor(current * 50) / 100;
    else if (mode === "double") current = Math.round(current * 2 * 100) / 100;
    else if (mode === "max") current = Math.floor(balance * 100) / 100;
    else current = Math.round((current + Number(delta)) * 100) / 100;
    current = Math.max(0.01, Math.min(current, Math.max(0.01, balance)));
    $("upgrade-bet").value = current.toFixed(2);
    updateUpgradeUI();
    haptic("light");
}

function setUpgradeControlsDisabled(disabled) {
    $("upgrade-bet").disabled = disabled || upgradeMode !== "money";
    $("upgrade-slider").disabled = disabled || upgradeMode === "gift";
    $("upgrade-button").disabled = disabled || (upgradeMode === "gift" && !getSelectedUpgradeGift());
    document.querySelectorAll("#screen-upgrade .upgrade-mode-btn, #screen-upgrade .upgrade-gift-choice").forEach(btn => { btn.disabled = disabled; });
    document.querySelectorAll("#screen-upgrade .upgrade-step-btn, #screen-upgrade .upgrade-mini-btn").forEach(btn => {
        btn.disabled = disabled || (upgradeMode === "gift" && !!btn.closest("#upgrade-chance-card"));
    });
}

function upgradeReadRotation(el) {
    const tr = getComputedStyle(el).transform;
    if (!tr || tr === "none") return 0;
    const m = tr.match(/matrix\(([^)]+)\)/);
    if (!m) return 0;
    const a = m[1].split(",").map(Number);
    return Math.atan2(a[1], a[0]) * 180 / Math.PI;
}
const UPGRADE_SPEEDS = {slow: 15000, normal: 7500, fast: 3500};   // медленно 15 с, обычно 6–9 с, быстро 3–4 с
let upgradeSpeed = (function () { try { return localStorage.getItem("upgrade_speed") || "normal"; } catch (e) { return "normal"; } })();
function setUpgradeSpeed(k) {
    if (!UPGRADE_SPEEDS[k]) return;
    upgradeSpeed = k; try { localStorage.setItem("upgrade_speed", k); } catch (e) {}
    document.querySelectorAll("#upgrade-speed button").forEach(b => b.classList.toggle("active", b.dataset.s === k));
    haptic("light");
}
// Плавная остановка: стартовая скорость торможения = скорости разгонного кручения (360° за 0.85 с), без рывка.
async function upgradeStopSpin(el, isWin, chance) {
    const T = UPGRADE_SPEEDS[upgradeSpeed] || 3000;
    const start = upgradeReadRotation(el);
    el.classList.remove("preview-spinning");
    el.style.animation = "none"; el.style.transition = "none";
    el.style.transform = `rotate(${start}deg)`;
    const roll = isWin ? Math.random() * Math.max(1, chance) : chance + Math.random() * Math.max(1, 100 - chance);
    const r = (360 - roll * 3.6) % 360;
    const want = (360 / 0.85) * (T / 1000) / 3;            // easeOutCubic: v0 = 3·D/T
    let D = Math.round((want - r) / 360) * 360 + r;
    if (D < 360) D += 360 * Math.ceil((360 - D) / 360);
    await new Promise(resolve => {
        const t0 = performance.now();
        const frame = now => {
            const t = Math.min(1, (now - t0) / T), e = 1 - Math.pow(1 - t, 3);
            el.style.transform = `rotate(${start + D * e}deg)`;
            if (t < 1) requestAnimationFrame(frame); else resolve();
        };
        requestAnimationFrame(frame);
    });
}

async function playUpgrade() {
    if (upgradeBusy || upgradeState === "spinning") return;
    let bet=0, chance=upgradeChance, stakeGift=getSelectedUpgradeGift(), target=null;
    if(upgradeMode==="gift"){
        if(!stakeGift){alert("Сначала выбери подарок из инвентаря!");notify("error");return;}
        target=getUpgradeGiftTarget(stakeGift);
        if(!target){alert("Не удалось определить следующий уровень подарка.");return;}
    }else{
        bet=getUpgradeBet();
        if(!Number.isFinite(bet)||bet<0.01){alert("Минимальная ставка — $0.01");notify("error");return;}
        if(bet>balance){alert("Недостаточно средств!");notify("error");return;}
    }

    upgradeBusy=true; upgradeState="spinning"; setUpgradeControlsDisabled(true);
    const ring=$("upgrade-wheel-ring");
    ring.classList.remove("won","lost","spinning");
    ring.style.transition="none"; ring.style.transform="rotate(0deg)";
    ring.classList.add("preview-spinning");
    $("upgrade-result").className="upgrade-result";
    $("upgrade-result").textContent="ПРИНИМАЕМ СТАВКУ…";
    $("upgrade-wheel-caption").textContent="УДАЧИ!";
    $("upgrade-button").textContent="ИДЁТ ИГРА…";
    const requestId=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():(String(Date.now())+"-"+Math.random().toString(36).slice(2));
    try{
        // Колесо начинает двигаться сразу, пока сервер проверяет ставку.
        const d=await apiPost({
            action:"upgrade_play",request_id:requestId,mode:upgradeMode,
            bet:bet,chance:chance,gift_id:upgradeMode==="gift"?String(stakeGift.id||""):""
        });
        if(d.status!=="success") throw new Error(d.message||"Сервер не принял апгрейд.");
        const isWin=!!d.win;
        chance=Number(d.chance)||chance;
        $("upgrade-result").textContent="ШАЙБА ЗАМЕДЛЯЕТСЯ…";
        haptic("medium");
        await upgradeStopSpin(ring,isWin,chance,1650+Math.floor(Math.random()*250));
        ring.classList.add(isWin?"won":"lost");

        balance=Number(d.balance)||0;
        if(Array.isArray(d.inventory)) inventory=d.inventory;
        else if(typeof d.inventory==="string"){try{inventory=JSON.parse(d.inventory||"[]");}catch(e){inventory=[];}}
        inventoryVersion=Number(d.inventory_version)||inventoryVersion;
        if(isWin){
            if(upgradeMode==="money") $("upgrade-result").textContent=`ПОБЕДА! ВЫПЛАТА $${money(d.payout)}`;
            else if(d.target&&d.target.type==="balance") $("upgrade-result").textContent=`🎉 ПОДАРОК ОБМЕНЯН НА $${money(d.payout)} НА БАЛАНС`;
            else $("upgrade-result").textContent=`🎉 ПОДАРОК УЛУЧШЕН: ${displayGiftName(d.target?.name||"Подарок",d.target?.img||"")}`;
            $("upgrade-result").className="upgrade-result win"; $("upgrade-wheel-caption").textContent="УСПЕШНО!"; notify("success");
        }else{
            $("upgrade-result").className="upgrade-result lose";
            $("upgrade-result").textContent=upgradeMode==="money"?`НЕ ПОВЕЗЛО. ПОТЕРЯНО $${money(bet)}`:`НЕ ПОВЕЗЛО. ПОДАРОК ${displayGiftName(stakeGift?.name,stakeGift?.img)} ПОТЕРЯН`;
            $("upgrade-wheel-caption").textContent="НЕУДАЧА"; notify("error");
        }
        $("upgrade-button").textContent="АПГРЕЙДИТЬ ЕЩЁ РАЗ";
        updateBalanceUI(); saveLocal(); renderInventory();
    }catch(e){
        ring.classList.remove("preview-spinning","spinning");
        ring.style.animation="none"; ring.style.transition="none"; ring.style.transform="rotate(0deg)";
        $("upgrade-result").className="upgrade-result lose";
        $("upgrade-result").textContent=e.message||"Не удалось выполнить апгрейд.";
        $("upgrade-wheel-caption").textContent="ОШИБКА";
        alert(e.message||"Ошибка апгрейда.");
    }finally{
        upgradeState="idle"; upgradeBusy=false; updateUpgradeUI(); setUpgradeControlsDisabled(false); haptic("light");
    }
}

/* ROULETTE LOGIC — 38 SECTORS, UNBIASED OUTCOMES, CORRECT PAYOUTS */
const ROULETTE_NUMBERS = [0, 28, 9, 26, 30, 11, 7, 20, 32, 17, 5, 22, 34, 15, 3, 24, 36, 13, 1, "00", 27, 10, 25, 29, 12, 8, 19, 31, 18, 6, 21, 33, 16, 4, 23, 35, 14, 2];
const RED_NUMBERS = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
const ROULETTE_RTP_FACTOR = 36.5; // 38 секторов, выплата 36 к 1 для одного сектора: RTP 36/38.

let rouletteCategory = "colors";
let rouletteSelectedOption = "red";
let rouletteIsSpinning = false;
let rouletteCurrentRotation = 0;

function getNumColor(n) {
    if (n === 0 || n === "00") return "#10b981";
    return RED_NUMBERS.includes(Number(n)) ? "#ef4444" : "#1e293b";
}

function getRouletteWinningNumbers() {
    return ROULETTE_NUMBERS.filter(n => {
        const value = Number(n);
        if (rouletteCategory === "colors") {
            return rouletteSelectedOption === "red" ? getNumColor(n) === "#ef4444" : getNumColor(n) === "#1e293b";
        }
        if (rouletteCategory === "zero") return String(n) === String(rouletteSelectedOption);
        if (rouletteCategory === "even_odd") {
            if (n === 0 || n === "00") return false;
            return rouletteSelectedOption === "even" ? value % 2 === 0 : value % 2 !== 0;
        }
        if (rouletteCategory === "range") {
            if (n === 0 || n === "00") return false;
            const [min, max] = String(rouletteSelectedOption).split("-").map(Number);
            return value >= min && value <= max;
        }
        if (rouletteCategory === "dozen") {
            if (n === 0 || n === "00") return false;
            const [min, max] = String(rouletteSelectedOption).split("-").map(Number);
            return value >= min && value <= max;
        }
        if (rouletteCategory === "number") return String(n) === String(rouletteSelectedOption);
        return false;
    });
}

function updateRouletteOdds() {
    const oddsBox = $("roulette-odds-info");
    if (!oddsBox) return;
    const winners = getRouletteWinningNumbers().length;
    if (!winners) {
        oddsBox.textContent = "Выбери ставку, чтобы увидеть вероятность и коэффициент";
        return;
    }
    const chance = winners / ROULETTE_NUMBERS.length * 100;
    const multiplier = ROULETTE_RTP_FACTOR / winners;
    oddsBox.innerHTML = `Шанс выигрыша: <strong>${chance.toFixed(2)}%</strong> · ${winners} из 38 секторов · выплата <strong>x${multiplier.toFixed(2)}</strong><br><span style="font-weight:750;color:#617c9b;">0 и 00 не считаются чётными/нечётными, красными/чёрными или диапазонами</span>`;
}

function drawRouletteWheel() {
    const cvs = $("roulette-canvas");
    if (!cvs) return;
    const ctx = cvs.getContext("2d");
    const cx = 135, cy = 135, radius = 130;
    const total = ROULETTE_NUMBERS.length;
    const arc = (Math.PI * 2) / total;
    ctx.clearRect(0, 0, 270, 270);

    const outer = ctx.createRadialGradient(cx - 30, cy - 34, 18, cx, cy, radius + 4);
    outer.addColorStop(0, "#f7f4ff");
    outer.addColorStop(.72, "#b7a9d8");
    outer.addColorStop(1, "#55466f");
    ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2); ctx.fillStyle = outer; ctx.fill();

    for (let i = 0; i < total; i++) {
        const angle = i * arc - Math.PI / 2;
        const num = ROULETTE_NUMBERS[i];
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, radius - 7, angle, angle + arc);
        ctx.closePath();
        const color = getNumColor(num);
        const shade = ctx.createLinearGradient(cx - 60, cy - 95, cx + 45, cy + 100);
        if (color === "#10b981") { shade.addColorStop(0, "#34d399"); shade.addColorStop(1, "#047857"); }
        else if (color === "#ef4444") { shade.addColorStop(0, "#fb7777"); shade.addColorStop(1, "#991b1b"); }
        else { shade.addColorStop(0, "#475569"); shade.addColorStop(1, "#080f1d"); }
        ctx.fillStyle = shade; ctx.fill();
        ctx.strokeStyle = "rgba(231,225,245,.72)"; ctx.lineWidth = 1.15; ctx.stroke();

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle + arc / 2);
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillStyle = "rgba(0,0,0,.45)";
        ctx.font = "900 10px Inter, sans-serif";
        ctx.fillText(num, radius - 20, 1.5);
        ctx.fillStyle = "#ffffff";
        ctx.fillText(num, radius - 20, 0);
        ctx.restore();
    }

    ctx.beginPath(); ctx.arc(cx, cy, 49, 0, Math.PI * 2);
    const hub = ctx.createRadialGradient(cx - 12, cy - 15, 2, cx, cy, 50);
    hub.addColorStop(0, "#fff9cb"); hub.addColorStop(.36, "#facc42"); hub.addColorStop(.78, "#c77a0b"); hub.addColorStop(1, "#713a08");
    ctx.fillStyle = hub; ctx.fill();
    ctx.strokeStyle = "#fff0a6"; ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 27, 0, Math.PI * 2);
    ctx.fillStyle = "#9a520b"; ctx.fill();
    ctx.strokeStyle = "rgba(255,241,177,.7)"; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 9, 0, Math.PI * 2); ctx.fillStyle = "#fff2a5"; ctx.fill();
    ctx.beginPath(); ctx.arc(cx - 2, cy - 3, 3, 0, Math.PI * 2); ctx.fillStyle = "#ffffff"; ctx.fill();
}

function setRouletteCategory(cat) {
    if (rouletteIsSpinning) return;
    rouletteCategory = cat;
    document.querySelectorAll(".roulette-tab-btn").forEach(button => {
        button.classList.toggle("active", button.getAttribute("onclick").includes(`'${cat}'`));
    });
    renderRouletteOptions();
    haptic("light");
}

function renderRouletteOptions() {
    const cont = $("roulette-options-container");
    cont.innerHTML = "";

    if (rouletteCategory === "colors") {
        rouletteSelectedOption = "red";
        cont.innerHTML = `
            <div class="roulette-options-grid">
                <button class="roulette-opt-btn red-opt selected" onclick="selectRouletteOpt('red', this)"><span style="font-size:16px;font-weight:950;">КРАСНОЕ</span><span style="font-size:12px;font-weight:900;opacity:.9;">x2.00</span></button>
                <button class="roulette-opt-btn black-opt" onclick="selectRouletteOpt('black', this)"><span style="font-size:16px;font-weight:950;">ЧЁРНОЕ</span><span style="font-size:12px;font-weight:900;opacity:.9;">x2.00</span></button>
            </div>`;
    } else if (rouletteCategory === "zero") {
        rouletteSelectedOption = "0";
        cont.innerHTML = `
            <div class="roulette-options-grid">
                <button class="roulette-opt-btn green-opt selected" onclick="selectRouletteOpt('0', this)"><span style="font-size:18px;font-weight:950;">ЗЕРО (0)</span><span style="font-size:12px;font-weight:900;opacity:.9;">x36.00</span></button>
                <button class="roulette-opt-btn green-opt" onclick="selectRouletteOpt('00', this)"><span style="font-size:18px;font-weight:950;">ЗЕРО (00)</span><span style="font-size:12px;font-weight:900;opacity:.9;">x36.00</span></button>
            </div>`;
    } else if (rouletteCategory === "even_odd") {
        rouletteSelectedOption = "even";
        cont.innerHTML = `
            <div class="roulette-options-grid">
                <button class="roulette-opt-btn selected" style="color:#05182d;" onclick="selectRouletteOpt('even', this)"><span style="font-size:16px;font-weight:950;">ЧЁТНОЕ</span><span style="font-size:12px;font-weight:900;color:#1869c6;">x2.00</span></button>
                <button class="roulette-opt-btn" style="color:#05182d;" onclick="selectRouletteOpt('odd', this)"><span style="font-size:16px;font-weight:950;">НЕЧЁТНОЕ</span><span style="font-size:12px;font-weight:900;color:#1869c6;">x2.00</span></button>
            </div>`;
    } else if (rouletteCategory === "range") {
        rouletteSelectedOption = "1-18";
        cont.innerHTML = `
            <div class="roulette-options-grid">
                <button class="roulette-opt-btn selected" style="color:#05182d;" onclick="selectRouletteOpt('1-18', this)"><span style="font-size:16px;font-weight:950;">1 — 18</span><span style="font-size:12px;font-weight:900;color:#1869c6;">x2.00</span></button>
                <button class="roulette-opt-btn" style="color:#05182d;" onclick="selectRouletteOpt('19-36', this)"><span style="font-size:16px;font-weight:950;">19 — 36</span><span style="font-size:12px;font-weight:900;color:#1869c6;">x2.00</span></button>
            </div>`;
    } else if (rouletteCategory === "dozen") {
        rouletteSelectedOption = "1-12";
        cont.innerHTML = `
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
                <button class="roulette-opt-btn selected" style="color:#05182d;padding:12px 4px;" onclick="selectRouletteOpt('1-12', this)"><span style="font-size:14px;font-weight:950;">1 - 12</span><span style="font-size:11px;font-weight:900;color:#1869c6;">x3.00</span></button>
                <button class="roulette-opt-btn" style="color:#05182d;padding:12px 4px;" onclick="selectRouletteOpt('13-24', this)"><span style="font-size:14px;font-weight:950;">13 - 24</span><span style="font-size:11px;font-weight:900;color:#1869c6;">x3.00</span></button>
                <button class="roulette-opt-btn" style="color:#05182d;padding:12px 4px;" onclick="selectRouletteOpt('25-36', this)"><span style="font-size:14px;font-weight:950;">25 - 36</span><span style="font-size:11px;font-weight:900;color:#1869c6;">x3.00</span></button>
            </div>`;
    } else if (rouletteCategory === "number") {
        rouletteSelectedOption = 0;
        const buttons = ROULETTE_NUMBERS.map(n => {
            const colorClass = getNumColor(n) === "#ef4444" ? "red" : (getNumColor(n) === "#10b981" ? "green" : "black");
            return `<button class="roulette-num-btn ${colorClass} ${n === 0 ? "selected" : ""}" onclick="selectRouletteNum('${n}', this)">${n}</button>`;
        }).join("");
        cont.innerHTML = `<div class="roulette-num-grid">${buttons}</div>`;
    }
    updateRouletteOdds();
}

function selectRouletteOpt(value, button) {
    if (rouletteIsSpinning) return;
    rouletteSelectedOption = value;
    button.parentElement.querySelectorAll(".roulette-opt-btn").forEach(item => item.classList.remove("selected"));
    button.classList.add("selected");
    updateRouletteOdds();
    haptic("light");
}

function selectRouletteNum(value, button) {
    if (rouletteIsSpinning) return;
    rouletteSelectedOption = value;
    button.parentElement.querySelectorAll(".roulette-num-btn").forEach(item => item.classList.remove("selected"));
    button.classList.add("selected");
    updateRouletteOdds();
    haptic("light");
}

async function spinRoulette() {
    if (rouletteIsSpinning) return;
    const bet = Math.round(Number($("roulette-bet").value) * 100) / 100;
    if (!Number.isFinite(bet) || bet < 0.01 || bet > balance) { alert("Проверь сумму ставки и баланс!"); notify("error"); return; }
    if (!getRouletteWinningNumbers().length) { alert("Выбери ставку перед вращением."); return; }

    rouletteIsSpinning = true;
    $("btn-roulette-action").disabled = true;
    $("btn-roulette-action").textContent = "ПРИНИМАЕМ СТАВКУ…";
    const prev = balance;
    balance = Math.round((prev - bet) * 100) / 100; updateBalanceUI();
    const reqId = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : (String(Date.now()) + "-" + Math.random().toString(36).slice(2));
    let d;
    try {
        // результат (сектор) выбирает СЕРВЕР, браузер только крутит колесо до нужного сектора
        d = await apiPost({ action: "roulette_play", request_id: reqId, bet: bet, category: rouletteCategory, option: String(rouletteSelectedOption) });
        if (d.status !== "success") throw new Error(d.message || "Сервер не принял ставку.");
    } catch (e) {
        balance = prev; updateBalanceUI(); rouletteIsSpinning = false;
        $("btn-roulette-action").disabled = false; $("btn-roulette-action").textContent = "СДЕЛАТЬ СТАВКУ";
        alert(e.message || "Ошибка рулетки."); notify("error"); return;
    }
    const isWin = !!d.win, winningNum = d.number, winningIdx = Number(d.index);

    $("btn-roulette-action").textContent = "ВРАЩЕНИЕ...";
    $("roulette-status").textContent = "Шарик вращается...";
    $("roulette-status").style.color = "#332900";
    $("roulette-stage")?.classList.add("spinning");

    const sliceDeg = 360 / ROULETTE_NUMBERS.length;
    const targetSliceCenterDeg = winningIdx * sliceDeg + sliceDeg / 2;
    const currentMod = ((rouletteCurrentRotation % 360) + 360) % 360;
    const alignment = (360 - targetSliceCenterDeg - currentMod + 720) % 360;
    const finalRotation = rouletteCurrentRotation + 7 * 360 + alignment;
    rouletteCurrentRotation = finalRotation;

    const canvas = $("roulette-canvas");
    canvas.style.transition = "none";
    canvas.style.transform = `translateZ(12px) rotate(${finalRotation - 7 * 360 - alignment}deg)`;
    void canvas.offsetWidth;
    canvas.style.transition = "transform 5.25s cubic-bezier(.13,.76,.12,1)";
    requestAnimationFrame(() => { canvas.style.transform = `translateZ(12px) rotate(${finalRotation}deg)`; });
    haptic("medium");

    setTimeout(() => {
        rouletteIsSpinning = false;
        $("roulette-stage")?.classList.remove("spinning");
        $("btn-roulette-action").disabled = false;
        $("btn-roulette-action").textContent = "СДЕЛАТЬ СТАВКУ";
        balance = Number(d.balance); playerTurnover += bet; renderGameLevels();
        if (isWin) {
            $("roulette-status").textContent = `🎉 ВЫПАЛО ${winningNum}! ВЫИГРЫШ +$${money(d.payout)}`;
            $("roulette-status").style.color = "#16a34a";
            notify("success");
        } else {
            $("roulette-status").textContent = `ВЫПАЛО ${winningNum}. НЕ ПОВЕЗЛО -$${money(bet)}`;
            $("roulette-status").style.color = "#dc2626";
            notify("error");
        }
        updateBalanceUI(); saveLocal();
    }, 5350);
}

/* ===== КОЛЕСО УДАЧИ ===== */
let wheelData = [], wheelBusy = false, wheelRot = 0, wheelTimer = null, wheelNextAt = 0;
const WHEEL_COLORS = ["#fde68a", "#fdba74", "#fcd34d", "#fb923c"];
function drawWheel() {
    const cvs = $("wheel-canvas"); if (!cvs || !wheelData.length) return;
    const ctx = cvs.getContext("2d"), cx = 240, cy = 240, r = 222, n = wheelData.length, arc = Math.PI * 2 / n;
    const colors = ["#e51d4f", "#f05b0b", "#e88a08", "#119b58", "#078c83", "#2869df", "#6542d9", "#b51e77", "#d75a0b", "#0b987c"];
    ctx.clearRect(0, 0, 480, 480);
    // outer metallic rim
    const rim = ctx.createRadialGradient(cx-55,cy-75,40,cx,cy,r+18);
    rim.addColorStop(0,"#68768a"); rim.addColorStop(.55,"#202b3d"); rim.addColorStop(1,"#46536a");
    ctx.beginPath(); ctx.arc(cx,cy,r+17,0,Math.PI*2); ctx.fillStyle=rim; ctx.fill();
    wheelData.forEach((p,i)=>{
        const a=i*arc-Math.PI/2;
        const grad=ctx.createLinearGradient(cx+Math.cos(a)*r,cy+Math.sin(a)*r,cx,cy);
        grad.addColorStop(0,colors[i%colors.length]); grad.addColorStop(1,colors[i%colors.length]);
        ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,r,a,a+arc);ctx.closePath();ctx.fillStyle=grad;ctx.fill();
        ctx.strokeStyle="rgba(255,255,255,.20)";ctx.lineWidth=2;ctx.stroke();
        ctx.save();ctx.translate(cx,cy);ctx.rotate(a+arc/2);
        const isGift=p.type==="gift";
        ctx.textAlign="center";ctx.textBaseline="middle";
        ctx.shadowColor="rgba(0,0,0,.28)";ctx.shadowBlur=5;
        if(isGift){
            const emoji = /миш|bear/i.test(p.name)?"🧸":/бокс|box/i.test(p.name)?"🎁":/куб|cup/i.test(p.name)?"🏆":"🎁";
            ctx.font="38px Apple Color Emoji, Segoe UI Emoji, sans-serif";ctx.fillStyle="#fff";ctx.fillText(emoji,r*.70,0);
            ctx.font="bold 12px Arial";ctx.fillText(p.name,r*.48,0);
        }else{
            ctx.font="900 25px Arial";ctx.fillStyle="#fff";ctx.fillText(p.name,r*.70,0);
            ctx.font="bold 11px Arial";ctx.fillStyle="rgba(255,255,255,.86)";ctx.fillText("ПРИЗ",r*.49,0);
        }
        ctx.restore();
    });
    // fine inner ring
    ctx.beginPath();ctx.arc(cx,cy,r-3,0,Math.PI*2);ctx.strokeStyle="rgba(255,255,255,.26)";ctx.lineWidth=3;ctx.stroke();
}

function renderWheelPrizes() {
    $("wheel-prizes").innerHTML = wheelData.map(p => `<div class="fw-prize">${p.img ? `<img src="${esc(p.img)}" alt="">` : `<div class="fw-prize-emoji">${p.type === "gift" ? "🎁" : "💵"}</div>`}<b>${esc(p.name)}</b><small>${p.type === "gift" ? "ПОДАРОК" : "НА БАЛАНС"}</small></div>`).join("");
}
function wheelTick() {
    const btn = $("wheel-btn"), left = wheelNextAt - Date.now();
    if (wheelBusy) return;
    if (left <= 0) { btn.disabled = false; btn.textContent = "КРУТИТЬ БЕСПЛАТНО"; $("wheel-timer").textContent = "Колесо готово!"; return; }
    const h = Math.floor(left / 3600000), m = Math.floor(left % 3600000 / 60000), s = Math.floor(left % 60000 / 1000);
    btn.disabled = true; btn.textContent = "ЖДЁМ СЛЕДУЮЩИЙ СПИН";
    $("wheel-timer").textContent = `Следующий спин через ${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
}
async function loadWheel() {
    if (!telegramUser || wheelBusy) return;
    try {
        const d = await apiPost({ action: "wheel_status" });
        if (d.status !== "success") throw new Error(d.message || "Ошибка");
        wheelData = d.wheel || []; wheelNextAt = d.can_spin ? 0 : Number(d.next_at) || 0;
        drawWheel(); renderWheelPrizes();
        clearInterval(wheelTimer); wheelTick(); wheelTimer = setInterval(wheelTick, 1000);
    } catch (e) { $("wheel-btn").textContent = "ОШИБКА"; $("wheel-timer").textContent = e.message || "Не удалось загрузить колесо."; }
}
async function spinWheel() {
    if (wheelBusy) return; wheelBusy = true;
    const btn = $("wheel-btn"); btn.disabled = true; btn.textContent = "КРУТИМ…"; $("wheel-result").textContent = "";
    try {
        const d = await apiPost({ action: "wheel_spin" });
        if (d.status !== "success") throw new Error(d.message || "Не удалось крутить.");
        const arc = 360 / wheelData.length, center = (d.index + 0.5) * arc;
        const base = Math.ceil(wheelRot / 360) * 360;
        wheelRot = base + 5 * 360 + (360 - center) + (Math.random() - 0.5) * arc * 0.6;
        $("wheel-canvas").style.transform = `rotate(${wheelRot}deg)`; haptic("medium");
        await new Promise(r => setTimeout(r, 4800));
        balance = Number(d.balance) || balance;
        if (d.prize.type === "gift") { try { inventory = JSON.parse(d.inventory || "[]"); } catch (e) {} inventoryVersion = Number(d.inventory_version) || inventoryVersion; renderInventory(); }
        updateBalanceUI(); saveLocal(); notify("success");
        $("wheel-result").textContent = d.prize.type === "gift" ? `🎉 Выпал подарок: ${d.prize.name}!` : `🎉 Выиграно ${d.prize.name}!`; if(window.tuchaFx) window.tuchaFx("win");
        wheelNextAt = Number(d.next_at) || Date.now() + 86400000;
    } catch (e) { $("wheel-result").style.color = "#dc2626"; $("wheel-result").textContent = e.message || "Ошибка"; await loadWheel(); }
    finally { wheelBusy = false; wheelTick(); }
}

/* CASES & INVENTORY LOGIC */
let curCase=null, opening=false, caseQty=1;
const CASE_RTP_BOOST = 1.05; // +5% к прежней ожидаемой стоимости призов.

function getBoostedCaseWeights(prizes, baseWeights, boost = CASE_RTP_BOOST) {
    if (!Array.isArray(prizes) || !Array.isArray(baseWeights) || prizes.length !== baseWeights.length || !prizes.length) {
        return Array.isArray(baseWeights) ? baseWeights.slice() : [];
    }
    const values = prizes.map(p => Math.max(0, Number(p.price) || 0));
    const weights = baseWeights.map(w => Math.max(0, Number(w) || 0));
    const total = weights.reduce((a,b) => a+b, 0);
    if (!total || values.every(v => v === values[0])) return weights;

    const minValue = Math.min(...values);
    const maxValue = Math.max(...values);
    const baseAverage = values.reduce((sum, value, i) => sum + value * weights[i], 0) / total;
    const targetAverage = Math.min(maxValue, baseAverage * boost);
    if (targetAverage <= baseAverage + 1e-9) return weights;

    // Экспоненциально перераспределяем вес к более дорогим призам.
    // Двоичный поиск подбирает наклон так, чтобы средняя стоимость выросла ровно на 5%.
    const scores = values.map(v => maxValue === minValue ? 0 : (v - minValue) / (maxValue - minValue));
    const averageAt = alpha => {
        const adjusted = weights.map((w,i) => w * Math.exp(alpha * scores[i]));
        const sum = adjusted.reduce((a,b) => a+b, 0);
        return adjusted.reduce((acc,w,i) => acc + w * values[i], 0) / sum;
    };
    let low = 0, high = 1;
    while (averageAt(high) < targetAverage && high < 64) high *= 2;
    for (let i = 0; i < 64; i++) {
        const mid = (low + high) / 2;
        if (averageAt(mid) < targetAverage) low = mid;
        else high = mid;
    }
    const alpha = (low + high) / 2;
    return weights.map((w,i) => w * Math.exp(alpha * scores[i]));
}

function caseDollarIcon() {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b9ffd0"/><stop offset="1" stop-color="#16a34a"/></linearGradient></defs><circle cx="32" cy="32" r="29" fill="url(#g)" stroke="#087b38" stroke-width="3"/><path d="M39 19c-2-2-4-3-7-3-5 0-9 3-9 7 0 11 18 5 18 15 0 4-4 8-10 8-4 0-8-2-10-5M32 11v42" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

function prepareCasePrizes(prizes, weights, casePrice) {
    const icon = caseDollarIcon();
    const floor = Math.max(0.01, Number(casePrice) * 0.4999);
    const clean = [], cleanWeights = [];
    (Array.isArray(prizes) ? prizes : []).forEach((item, i) => {
        const prize = {...item};
        const image = String(prize.img || '').toLowerCase();
        if (/case|prem|talagram|caser|casevip/.test(image)) {
            prize.name = '$' + Number(prize.price || 0).toFixed(2);
            prize.img = icon;
        }
        // Убираем мелкие денежные награды: оставляем выплаты от 75% цены кейса.
        if (Number(prize.price) < floor) return;
        clean.push(prize);
        cleanWeights.push(Math.max(0.0001, Number(weights?.[i]) || 1));
    });
    // На случай нестандартного кейса оставляем хотя бы самый дорогой приз.
    if (!clean.length && Array.isArray(prizes) && prizes.length) {
        const best = prizes.reduce((a,b) => Number(a.price)>Number(b.price)?a:b);
        clean.push({...best}); cleanWeights.push(1);
    }
    return {prizes: clean, weights: cleanWeights};
}

function calibrateCaseWeights(prizes, baseWeights, casePrice, targetRtp = 0.88) {
    const values = prizes.map(p => Math.max(0, Number(p.price)||0));
    const base = baseWeights.map(w => Math.max(0.0001, Number(w)||0));
    if (!values.length) return base;
    const min = Math.min(...values), max = Math.max(...values);
    const target = Math.min(max, Math.max(min, Number(casePrice) * targetRtp));
    const mean = a => {
        const ws = base.map((w,i)=>w*Math.exp(a*((values[i]-min)/Math.max(0.000001,max-min))));
        const sum=ws.reduce((x,y)=>x+y,0);
        return ws.reduce((x,w,i)=>x+w*values[i],0)/sum;
    };
    let lo=-64, hi=64;
    for(let i=0;i<90;i++) { const mid=(lo+hi)/2; if(mean(mid)>target) hi=mid; else lo=mid; }
    const alpha=(lo+hi)/2;
    return base.map((w,i)=>w*Math.exp(alpha*((values[i]-min)/Math.max(0.000001,max-min))));
}


/* ===== КЕЙСЫ: конфиг. Число = приз в $, слово = подарок. Минимальный приз = 50% цены кейса ===== */
const CASE_GIFTS = { "Мишка": [0.20, "./bear.png"], "Бокс": [0.50, "./box.png"], "Ракетка": [0.75, "./rocket.png"], "Кубок": [1.00, "./trofei.png"], "Ndtice": [7.50, "./ndtice.png"] };
const CASES_CFG = [
    { id: "paid_02", name: "Mini Case",     price: 0.20, img: "./casecase.png", prizes: [0.10, 0.12, 0.15, 0.18, "Мишка", 0.25, 0.30, "Бокс", "Ракетка"] },
    { id: "paid_05", name: "Go Case",       price: 0.50, img: "./casego.png",   prizes: [0.25, 0.30, 0.35, 0.40, "Бокс", 0.60, "Ракетка", 0.90, "Кубок", 2.00] },
    { id: "paid_10", name: "Pro Case",      price: 1.00, img: "./casepro.png",  prizes: ["Бокс", 0.60, 0.70, "Ракетка", 0.90, "Кубок", 1.30, 1.60, 2.50, 5.00] },
    { id: "paid_15", name: "Rare Case",     price: 1.50, img: "./caser.png",    prizes: ["Ракетка", 0.85, "Кубок", 1.20, 1.50, 1.80, 2.50, 3.50, "Ndtice"] },
    { id: "paid_20", name: "VIP Case",      price: 2.00, img: "./casevip.png",  prizes: ["Кубок", 1.20, 1.40, 1.60, 2.00, 2.50, 3.00, 5.00, "Ndtice", 15.00] },
    { id: "paid_30", name: "Prem Case",     price: 3.00, img: "./prem.png",     prizes: [1.50, 1.80, 2.10, 2.50, 3.00, 4.00, 5.00, "Ndtice", 12.00] },
    { id: "paid_50", name: "Telegram Case", price: 5.00, img: "./talagram.png", prizes: [2.50, 3.00, 3.50, 4.00, 5.00, 6.00, "Ndtice", 10.00, 20.00] }
];
function caseCfgPrizes(c) {
    return c.prizes.map(x => typeof x === "string"
        ? { name: x, price: CASE_GIFTS[x][0], img: CASE_GIFTS[x][1] }
        : { name: "$" + x.toFixed(2), price: x, img: caseDollarIcon() });
}
function openCaseIdx(i) { const c = CASES_CFG[i]; const p = caseCfgPrizes(c); openCase(c.id, c.name, c.price, c.img, p, p.map(() => 1)); }
function renderCases() {
    $("case-grid").innerHTML = CASES_CFG.map((c, i) => `<div class="case-card available" onclick="openCaseIdx(${i})">
        <img class="case-card-image" src="${c.img}" alt="${c.name}"><div class="case-card-name">${c.name}</div><div class="case-card-price">$${c.price.toFixed(2)}</div></div>`).join("");
}

function openCase(id,name,pr,img,prizes,weights) {
    const prepared = prepareCasePrizes(prizes, weights, pr);
    prizes = prepared.prizes;
    weights = prepared.weights;
    const caseWeights = calibrateCaseWeights(prizes, weights, pr, 0.90);
    curCase={id,name,pr,img,prizes,weights:caseWeights};
    $("cases-list").style.display="none"; $("case-detail").classList.add("active");
    $("detail-case-title").textContent=name; $("case-big-image").src=img;
    $("prizes-grid").innerHTML = prizes.map(p=>`<div class="prize-small"><img src="${p.img}" alt="${displayGiftName(p.name, p.img)}">${p.name ? `<div class="prize-small-name">${displayGiftName(p.name, p.img)}</div>` : ""}<div class="prize-small-value">$${p.price.toFixed(2)}</div></div>`).join('');
    $("case-result").textContent="";
    $("roulettes-container").classList.add("case-reel-hidden");
    setCaseQuantity(1); window.scrollTo(0,0); haptic();
}

function closeCaseDetail() { if(opening)return; $("case-detail-card").classList.remove("opening"); $("case-detail").classList.remove("active"); $("cases-list").style.display="block"; haptic(); }

function setCaseQuantity(q) {
    if(opening)return; caseQty=q;
    document.querySelectorAll('.qty-btn').forEach(b=>{ b.classList.remove('active'); if(parseInt(b.textContent)===q) b.classList.add('active'); });
    $("detail-case-price").textContent = "1шт = $"+curCase.pr.toFixed(2);
    $("case-button").textContent = `ОТКРЫТЬ ${q} ЗА $${(curCase.pr*q).toFixed(2)}`;
    $("roulettes-container").innerHTML = Array(q).fill().map(()=>`<div class="roulette-wrap"><div class="roulette-strip"></div><div class="roulette-marker"></div></div>`).join('');
    $("roulettes-container").classList.add("case-reel-hidden");
    haptic("light");
}

function choosePrize(pr, w) { let t=w.reduce((a,b)=>a+b,0), r=Math.random()*t; for(let i=0;i<pr.length;i++){ r-=w[i]; if(r<=0)return pr[i]; } return pr[0]; }

async function openCurrentCase() {
    if(!curCase||opening)return; const cost = curCase.pr*caseQty;
    if(balance<cost) { alert("Недостаточно средств!"); notify("error"); return; }
    balance-=cost; updateBalanceUI(); opening=true;
    $("case-button").disabled=true; $("case-button").textContent="ОТКРЫВАЕМ..."; $("case-result").textContent="";
    $("case-detail-card").classList.add("opening");
    $("roulettes-container").classList.remove("case-reel-hidden");
    let wraps = $("roulettes-container").querySelectorAll(".roulette-wrap");
    let proms = []; let caseWinSum = 0;
    for(let i=0;i<caseQty;i++) {
        let win = choosePrize(curCase.prizes, curCase.weights); caseWinSum += Number(win.price) || 0;
        inventory.push({...win, id:Date.now()+Math.random()});
        let strip = wraps[i].querySelector(".roulette-strip");
        let vals=[]; for(let k=0;k<45;k++) vals.push(k===28?win:choosePrize(curCase.prizes, curCase.weights));
        strip.innerHTML = vals.map(v=>`<div class="roulette-prize"><img style="width:34px;height:34px;object-fit:contain;" src="${v.img}" alt="${displayGiftName(v.name, v.img)}">${v.name ? `<div class="prize-small-name">${displayGiftName(v.name, v.img)}</div>` : ""}<div style="color:#1869c6;font-size:11px;font-weight:950;">$${v.price.toFixed(2)}</div></div>`).join('');
        proms.push(new Promise(res=>{
            setTimeout(()=>{
                strip.style.transition="none"; strip.style.transform="translateX(0)";
                requestAnimationFrame(()=>{
                    strip.style.transition="transform 6s cubic-bezier(0.15,0.75,0.05,1)";
                    let shift = (28*89) + 48 + (Math.random()-0.5)*8 - (wraps[i].getBoundingClientRect().width/2);
                    strip.style.transform=`translateX(-${shift}px)`;
                    setTimeout(res,6200);
                });
            }, i*150);
        }));
    }
    await Promise.all(proms);
    $("case-detail-card").classList.remove("opening");
    saveUserData(); renderInventory(); logGame("case", cost, caseWinSum);
    $("case-result").textContent = `🎉 ВЫИГРАНО: ${caseQty} шт. (упало в инвентарь)`;
    opening=false; setCaseQuantity(caseQty); $("case-button").disabled=false; notify("success");
}

function renderInventory() {
    $("inventory-count").textContent = inventory.length + " предметов";
    const sellAllButton = $("sell-all-btn");
    if (sellAllButton && sellAllButton.textContent === "Продать всё") sellAllButton.disabled = inventory.length === 0;
    if(inventory.length===0) { 
        $("inventory-list").innerHTML = '<p style="grid-column: span 2; text-align: center; color: #19569c; font-weight: 800; padding: 20px;">Инвентарь пуст</p>'; 
        if (typeof renderUpgradeGiftList === "function") renderUpgradeGiftList();
        return; 
    }
    $("inventory-list").innerHTML = inventory.map((it,i)=>`
        <div class="inventory-item">
            <img src="${it.img}">
            <div class="inventory-item-name">${displayGiftName(it.name, it.img)}</div>
            <div class="inventory-item-price">$${it.price.toFixed(2)}</div>
            <button class="primary green" style="padding:8px;font-size:12px;border-radius:10px;" onclick="sellItem(${i})">ПРОДАТЬ</button>
        </div>
    `).join('');
    if (typeof renderUpgradeGiftList === "function") renderUpgradeGiftList();
}

async function sellItem(i) {
    const item=inventory[i]; if(!item||!item.id)return;
    const buttons=$("inventory-list").querySelectorAll("button"); buttons.forEach(b=>b.disabled=true);
    try{
        const d=await apiPost({action:"sell_inventory_item",item_id:String(item.id)});
        if(d.status!=="success") throw new Error(d.message||"Не удалось продать предмет.");
        balance=Number(d.balance)||0;
        inventory=typeof d.inventory==="string"?JSON.parse(d.inventory||"[]"):(d.inventory||[]);
        inventoryVersion=Number(d.inventory_version)||inventoryVersion;
        updateBalanceUI();saveLocal();renderInventory();notify("success");
    }catch(e){alert(e.message||"Ошибка продажи.");buttons.forEach(b=>b.disabled=false);}
}


async function sellAllItems() {
    const button = $("sell-all-btn");
    if (!Array.isArray(inventory) || inventory.length === 0 || !button || button.disabled) return;
    const items = inventory.filter(item => item && item.id != null);
    if (!items.length) { alert("В инвентаре нет предметов, которые можно продать."); return; }
    if (!confirm(`Продать все ${items.length} предметов из инвентаря?`)) return;
    button.disabled = true;
    let sold = 0;
    try {
        for (const item of items) {
            button.textContent = `Продажа ${sold + 1}/${items.length}…`;
            const d = await apiPost({ action: "sell_inventory_item", item_id: String(item.id) });
            if (d.status !== "success") throw new Error(d.message || "Не удалось продать предмет.");
            if (Number.isFinite(Number(d.balance))) balance = Number(d.balance);
            if (d.inventory !== undefined) {
                inventory = typeof d.inventory === "string" ? JSON.parse(d.inventory || "[]") : (d.inventory || []);
            } else {
                inventory = inventory.filter(x => String(x.id) !== String(item.id));
            }
            inventoryVersion = Number(d.inventory_version) || inventoryVersion;
            sold++;
            updateBalanceUI();
            saveLocal();
            renderInventory();
        }
        notify("success");
        alert(`Готово! Продано предметов: ${sold}.`);
    } catch (e) {
        saveLocal(); renderInventory();
        alert(`Продано ${sold} из ${items.length}. ${e.message || "Ошибка продажи."}`);
        notify("error");
    } finally {
        button.textContent = "Продать всё";
        button.disabled = inventory.length === 0;
    }
}


async function redeemPromoCode(){
    const input=$("promo-code-input"),button=$("promo-redeem-btn"),status=$("promo-status");
    const code=String(input.value||"").trim().toUpperCase();
    if(!code){status.style.color="#dc2626";status.textContent="Введи промокод.";return;}
    button.disabled=true;button.textContent="ПРОВЕРЯЕМ...";status.textContent="";
    try{
        const d=await apiPost({action:"redeem_promo",code:code});
        if(d.status!=="success")throw new Error(d.message||"Промокод не сработал.");
        balance=Number(d.balance)||balance;updateBalanceUI();saveLocal();
        status.style.color="#15803d";status.textContent=`Промокод активирован! Начислено +$${money(d.reward)}.`+(Number(d.wager_added)>0?` Нужно отыграть $${money(d.wager_added)} (вагер ×${d.wager}).`:"");wagerLeft=Number(d.wager_left)||0;updateWagerUI();
        input.value="";notify("success");
    }catch(e){status.style.color="#dc2626";status.textContent=e.message||"Ошибка активации.";notify("error");}
    finally{button.disabled=false;button.textContent="АКТИВИРОВАТЬ";}
}
async function fetchAdminPromos(){
    const box=$("admin-promos-list"); if(!box)return;
    box.textContent="Загрузка промокодов...";
    try{
        const d=await apiPost({action:"admin_get_promos",admin_password: adminPasswordSession, admin_key: adminKeySession});
        if(d.status!=="success")throw new Error(d.message||"Не удалось загрузить промокоды.");
        const promos=d.promos||[];
        box.innerHTML=promos.length?promos.map(p=>`<div class="admin-promo-row">
            <div><b>${p.code}</b><div>${p.type==="deposit"?"Промо-пополнение":"Бонус на баланс"} · $${money(p.amount)}</div><div>${Number(p.wager)>0?`<span class="promo-wager-tag">вагер ×${p.wager}</span>`:""}<div>Использовано: ${p.used}${Number(p.max_uses)>0?"/"+p.max_uses:"/∞"} · ${p.expires_at||"Без срока"}</div></div></div>
            <button type="button" onclick="adminTogglePromo('${p.code}',${!p.active})" style="border:0;border-radius:9px;padding:8px 10px;font-weight:900;color:white;background:${p.active?"#dc2626":"#16a34a"}">${p.active?"ОТКЛЮЧИТЬ":"ВКЛЮЧИТЬ"}</button>
            <button type="button" onclick="adminDeletePromo('${p.code}')" style="border:0;border-radius:9px;padding:8px 10px;margin-left:6px;font-weight:900;color:white;background:#475569">🗑</button>
        </div>`).join(""):'<div style="font-size:12px;color:#1a4a80;">Промокодов пока нет.</div>';
    }catch(e){box.textContent=e.message||"Ошибка загрузки.";}
}
async function adminCreatePromo(){
    const status=$("admin-promo-status");
    try{
        const d=await apiPost({action:"admin_create_promo",admin_password: adminPasswordSession, admin_key: adminKeySession,
            code:$("admin-promo-code").value,type:$("admin-promo-type").value,
            amount:Number($("admin-promo-amount").value),max_uses:Number($("admin-promo-limit").value),wager:Number($("admin-promo-wager").value)||0,
            expires_at:$("admin-promo-expiry").value});
        if(d.status!=="success")throw new Error(d.message||"Не удалось создать промокод.");
        status.style.color="#15803d";status.textContent="Промокод создан.";
        $("admin-promo-code").value="";fetchAdminPromos();
    }catch(e){status.style.color="#dc2626";status.textContent=e.message||"Ошибка создания.";}
}
async function adminDeletePromo(code){
    if(!confirm("Удалить промокод "+code+" навсегда?"))return;
    try{
        const d=await apiPost({action:"admin_delete_promo",admin_password: adminPasswordSession, admin_key: adminKeySession,code:code});
        if(d.status!=="success")throw new Error(d.message||"Не удалось удалить.");
        fetchAdminPromos();
    }catch(e){alert(e.message||"Ошибка удаления.");}
}
async function adminTogglePromo(code,active){
    try{
        const d=await apiPost({action:"admin_toggle_promo",admin_password: adminPasswordSession, admin_key: adminKeySession,code:code,active:active});
        if(d.status!=="success")throw new Error(d.message||"Не удалось изменить статус.");
        fetchAdminPromos();
    }catch(e){alert(e.message||"Ошибка промокода.");}
}

function openDeposit() { $("deposit-modal").classList.add("active"); haptic(); }
function closeDeposit() { $("deposit-modal").classList.remove("active"); }

const STARS_MIN = 10;
const STARS_PER_USD = 110; // должно совпадать с stars.gs
function updateStarsHintSoon(){ setTimeout(updateStarsHint,0); }
function updateStarsHint() {
    const a = Number($("deposit-amount").value) || 0, el = $("deposit-stars");
    if (el) el.textContent = "= " + Math.round(a * STARS_PER_USD) + " ⭐";
}
function createDeposit() {
    const a = Number($("deposit-amount").value);
    if(Math.round(a*STARS_PER_USD)<STARS_MIN){ $("deposit-status").textContent="Минимум "+STARS_MIN+" ⭐"; return; }
    if(!isDBConnected()){ $("deposit-status").textContent="База не подключена"; return; }
    $("deposit-pay").disabled=true; $("deposit-pay").textContent="СОЗДАЁМ СЧЁТ...";
    fetch(SCRIPT_URL, { method: "POST", body: JSON.stringify({action:"create_stars_invoice", userid:userId, username:userName, amount:a, initData:tg?.initData || ""}) })
    .then(r=>r.json()).then(d=>{
        if(d.status!=="success"){ $("deposit-status").textContent=d.message||"Ошибка"; return; }
        const done = st => {
            if(st==="paid"){ $("deposit-status").textContent="Оплачено! Зачисляем..."; notify("success"); let n=0; const t=setInterval(()=>{ loadUserData(); if(++n>=8) clearInterval(t); },2500); }
            else if(st==="cancelled"){ $("deposit-status").textContent="Оплата отменена"; }
            else if(st==="failed"){ $("deposit-status").textContent="Оплата не прошла"; }
        };
        if(tg && tg.openInvoice) tg.openInvoice(d.invoice_url, done); else window.open(d.invoice_url,"_blank");
    }).catch(()=>{ $("deposit-status").textContent="Нет связи с сервером"; })
    .finally(()=>{ $("deposit-pay").disabled=false; $("deposit-pay").textContent="ОПЛАТИТЬ ЗВЁЗДАМИ ⭐"; });
}

function checkPayments(sil) {
    if(!isDBConnected()||!userLoaded)return;
    fetch(SCRIPT_URL, { method: "POST", body: JSON.stringify({action:"check_payments", userid:userId, initData:tg?.initData || ""}) })
    .then(r=>r.json()).then(d=>{ if(Number(d.found)>0) loadUserData(); });
}

function onDepositCredited(a) { notify("success"); try{ tg?.showAlert("✅ Пополнен на $"+money(a)); }catch(e){} }


/* ===== АДМИНКА v13 ===== */
function adminRenderDashboard(s) {
    const cell = (l, v) => `<div class="admin-stat"><small>${l}</small><b>${v}</b></div>`;
    $("admin-dashboard").innerHTML = cell("Игроков", s.players) + cell("Новых сегодня", s.new_today) +
        cell("Пополнения сегодня", "$" + money(s.deposits_today)) + cell("Пополнения за 7 дней", "$" + money(s.deposits_week)) +
        cell("Пополнения всего", "$" + money(s.deposits_all)) + cell("Сумма балансов игроков", "$" + money(s.balances_total)) +
        cell("Заблокировано", s.banned);
}
async function adminLoadLog() {
    const box = $("admin-log"); if (!box) return;
    try {
        const d = await apiPost({ action: "admin_log", admin_password: adminPasswordSession, admin_key: adminKeySession });
        if (d.status !== "success") throw new Error(d.message);
        box.innerHTML = d.log.length ? d.log.map(l => `<div style="padding:4px 0;border-bottom:1px solid #9fc6f3;">${esc(new Date(l.time).toLocaleString("ru"))} · <b>${esc(l.action)}</b> · ${esc(l.target)} ${esc(l.details)}</div>`).join("") : "Пока пусто.";
    } catch (e) { box.textContent = e.message || "Ошибка"; }
}
async function fetchAllPlayers() {
    const box = $("admin-players-list"); box.innerHTML = '<p style="text-align:center;">Загрузка...</p>';
    try {
        const d = await apiPost({ action: "get_all", admin_password: adminPasswordSession, admin_key: adminKeySession });
        if (d.status !== "success") throw new Error(d.message || "Сервер не вернул список.");
        adminPlayersData = d.players || []; renderAdminPlayers();
        apiPost({ action: "admin_dashboard", admin_password: adminPasswordSession, admin_key: adminKeySession }).then(x => { if (x.status === "success") adminRenderDashboard(x.stats); });
    } catch (e) { box.innerHTML = '<p style="text-align:center;color:#dc2626;font-weight:900;">' + esc(e.message || e) + '</p>'; }
}
function renderAdminPlayers() {
    const q = String($("admin-search")?.value || "").trim().toLowerCase();
    const list = adminPlayersData.filter(p => !q || String(p.username).toLowerCase().includes(q) || String(p.userid).includes(q))
        .sort((a, b) => b.balance - a.balance).slice(0, 60);
    $("admin-players-list").innerHTML = list.length ? list.map(p => {
        let n = 0; try { n = JSON.parse(p.inventory || "[]").length; } catch (e) {}
        return `<div style="background:#ffffff;padding:12px;border-radius:14px;display:flex;justify-content:space-between;align-items:center;border:2px solid ${p.banned ? "#fca5a5" : "rgba(255,215,0,.3)"};">
            <div><b>${esc(p.username)}</b>${p.banned ? ' <span style="color:#dc2626;font-size:11px;">БАН</span>' : ""}
                <div style="font-size:11px;color:#888888;">ID: ${esc(p.userid)}</div>
                <div style="color:green;font-weight:900;">$${Number(p.balance).toFixed(2)}</div></div>
            <div style="display:flex;gap:6px;flex-direction:column;align-items:flex-end;">
                <button onclick="adminOpenPlayer('${esc(p.userid)}')" style="background:#3f8de7;color:#ffffff;border:none;padding:6px 10px;border-radius:8px;font-weight:900;font-size:12px;">📋 Профиль</button>
                <button onclick="adminEditBalance('${esc(p.userid)}','',${Number(p.balance)})" style="background:#2563eb;color:#ffffff;border:none;padding:6px 10px;border-radius:8px;font-weight:900;font-size:12px;">💰 Баланс</button>
                <button onclick="adminViewInventory('${esc(p.userid)}')" style="background:#1c79e3;color:#ffffff;border:none;padding:6px 10px;border-radius:8px;font-weight:900;font-size:12px;">🎒 (${n})</button>
            </div></div>`;
    }).join("") : '<p style="text-align:center;color:#1a4a80;">Никого не найдено.</p>';
}
const GAME_NAMES = { crash: "🚀 Ракетка", mines: "💣 Мины", snake: "🐍 Змейка", dice: "🎲 Дайс", roulette: "🎰 Рулетка", case: "🎁 Кейс", upgrade: "⬆ Апгрейд", wheel: "🎡 Колесо" };
async function adminOpenPlayer(id) {
    const p = adminPlayersData.find(x => String(x.userid) === String(id)); if (!p) return;
    $("admin-player-title").textContent = p.username; $("admin-player-body").textContent = "Загрузка…"; $("admin-player-modal").style.display = "flex";
    try {
        const d = await apiPost({ action: "admin_player", admin_password: adminPasswordSession, admin_key: adminKeySession, target_userid: String(id) });
        if (d.status !== "success") throw new Error(d.message);
        const i = d.info, r = i.referral || {};
        $("admin-player-body").innerHTML = `
            <div class="admin-stat-grid" style="margin-bottom:10px;">
                <div class="admin-stat"><small>Баланс</small><b>$${money(p.balance)}</b></div>
                <div class="admin-stat"><small>Пополнил всего</small><b>$${money(i.deposits_total)}</b></div>
                <div class="admin-stat"><small>Приглашено</small><b>${r.invited_count || 0}</b></div>
                <div class="admin-stat"><small>Реф. заработано</small><b>$${money(r.total_earned)}</b></div>
            </div>
            <div style="font-size:11px;color:#888888;margin-bottom:8px;">ID: ${esc(id)}${p.referred_by ? " · пригласил: " + esc(p.referred_by) : ""}</div>
            <button onclick="adminToggleBan('${esc(id)}',${!i.banned})" style="width:100%;padding:10px;border:0;border-radius:10px;font-weight:950;color:#ffffff;background:${i.banned ? "#16a34a" : "#dc2626"};margin-bottom:10px;">${i.banned ? "✅ РАЗБЛОКИРОВАТЬ" : "⛔ ЗАБЛОКИРОВАТЬ"}</button>
            <div style="display:flex;gap:6px;margin-bottom:12px;">
                <input id="gift-name" placeholder="Подарок" style="min-width:0;flex:2;padding:9px;border:1px solid #83b2e7;border-radius:9px;">
                <input id="gift-price" type="number" step="0.01" placeholder="$" style="min-width:0;flex:1;padding:9px;border:1px solid #83b2e7;border-radius:9px;">
                <button onclick="adminGiveGift('${esc(id)}')" style="background:#16a34a;color:#ffffff;border:0;border-radius:9px;padding:0 12px;font-weight:900;">Выдать</button>
            </div>
            <div style="font-weight:950;margin-bottom:6px;">Последние игры</div>
            ${i.history.length ? i.history.map(h => { const net = h.win - h.bet; return `<div style="display:flex;justify-content:space-between;font-size:12px;padding:6px 0;border-bottom:1px solid #9fc6f3;">
                <span>${GAME_NAMES[h.game] || esc(h.game)}${h.source === "client" ? ' <small style="color:#999999;">(клиент)</small>' : ""}<br><small style="color:#999999;">${esc(new Date(h.time).toLocaleString("ru"))}</small></span>
                <span style="text-align:right;">ставка $${money(h.bet)}<br><b style="color:${net >= 0 ? "#16a34a" : "#dc2626"};">${net >= 0 ? "+" : "−"}$${money(Math.abs(net))}</b></span></div>`; }).join("") : '<div style="font-size:12px;color:#1a4a80;">Игр пока нет.</div>'}`;
    } catch (e) { $("admin-player-body").textContent = e.message || "Ошибка"; }
}
async function adminToggleBan(id, ban) {
    if (!confirm(ban ? "Заблокировать игрока?" : "Разблокировать игрока?")) return;
    try { const d = await apiPost({ action: "admin_ban", admin_password: adminPasswordSession, admin_key: adminKeySession, target_userid: String(id), banned: ban }); if (d.status !== "success") throw new Error(d.message);
        const p = adminPlayersData.find(x => String(x.userid) === String(id)); if (p) p.banned = ban; renderAdminPlayers(); adminOpenPlayer(id); adminLoadLog(); }
    catch (e) { alert(e.message || "Ошибка"); }
}
async function adminGiveGift(id) {
    const name = $("gift-name").value.trim(), price = Number($("gift-price").value);
    if (!name || !(price > 0)) return alert("Укажи название и цену.");
    try { const d = await apiPost({ action: "admin_give_gift", admin_password: adminPasswordSession, admin_key: adminKeySession, target_userid: String(id), name: name, price: price }); if (d.status !== "success") throw new Error(d.message);
        const p = adminPlayersData.find(x => String(x.userid) === String(id)); if (p) { p.inventory = d.inventory; p.inventory_version = d.inventory_version; }
        alert("Подарок выдан."); renderAdminPlayers(); adminLoadLog(); }
    catch (e) { alert(e.message || "Ошибка"); }
}
async function openAdminPanel() {
    const entered = prompt("Пароль администратора:"); if (entered === null) return;
    adminPasswordSession = entered;
    adminKeySession = localStorage.getItem("tucha_admin_key") || "";
    for (let attempt = 0; attempt < 2; attempt++) {
        try {
            const d = await apiPost({ action: "admin_dashboard", admin_password: entered, admin_key: adminKeySession });
            if (d.status !== "success") throw new Error(d.message || "Нет доступа.");
            try { localStorage.setItem("tucha_admin_key", adminKeySession); } catch (e) {}
            $("admin-modal").style.display = "flex"; adminRenderDashboard(d.stats);
            fetchAllPlayers(); fetchAdminPromos(); adminLoadLog();
            return;
        } catch (e) {
            if (attempt === 0 && /ключ/i.test(e.message || "")) {
                const k = prompt("Ключ админки (ADMIN_KEY):");
                if (k === null) { adminPasswordSession = ""; return; }
                adminKeySession = k.trim(); continue;
            }
            adminPasswordSession = ""; alert(e.message || "Нет доступа."); return;
        }
    }
}

function adminViewInventory(targetUserId) {
    const player = adminPlayersData.find(p => String(p.userid) === String(targetUserId));
    if (!player) return;
    let items = [];
    try { items = typeof player.inventory === "string" ? JSON.parse(player.inventory) : (player.inventory || []); } catch(e) { items = []; }
    if (!Array.isArray(items)) items = [];
    const visibleItems = items.map((item, originalIndex) => ({ item, originalIndex })).filter(({item}) => {
        const name = String(item?.name || "").toLowerCase();
        const img = String(item?.img || "").toLowerCase();
        return !(name.includes("torch") || name.includes("факел") || img.includes("fakelinft") || img.includes("fakel_inft"));
    });
    $("admin-inv-title").textContent = "🎒 Инвентарь: " + player.username;
    const totalVal = visibleItems.reduce((sum, row) => sum + (Number(row.item.price) || 0), 0);
    $("admin-inv-sub").textContent = `Предметов: ${visibleItems.length} шт. | Общая стоимость: $${totalVal.toFixed(2)}`;
    const listCont = $("admin-inv-list");
    if (!visibleItems.length) {
        listCont.innerHTML = '<p style="grid-column: span 2; text-align: center; color: #19569c; font-weight: 800; padding: 20px;">У игрока пустой инвентарь</p>';
    } else {
        listCont.innerHTML = visibleItems.map(({item, originalIndex}) => `
            <div class="inventory-item" style="padding:10px;">
                <img src="${item.img || ""}" style="width:45px;height:45px;">
                <div class="inventory-item-name" style="font-size:12px;">${displayGiftName(item.name, item.img)}</div>
                <div class="inventory-item-price" style="font-size:11px;">$${Number(item.price || 0).toFixed(2)}</div>
                <button type="button" onclick="adminDeletePlayerItem('${String(player.userid)}', ${originalIndex})" style="background:#dc2626;color:#ffffff;border:0;border-radius:9px;padding:8px 10px;font-size:11px;font-weight:950;">🗑 УДАЛИТЬ</button>
            </div>
        `).join("");
    }
    $("admin-inv-modal").style.display = "flex";
    haptic("light");
}


function adminDeletePlayerItem(targetUserId, originalIndex) {
    if (!confirm("Удалить этот подарок из инвентаря игрока?")) return;
    const player = adminPlayersData.find(p => String(p.userid) === String(targetUserId));
    if (!player) { alert("Обнови список игроков и попробуй ещё раз."); return; }
    fetch(SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify({ action: "admin_delete_item", admin_password: adminPasswordSession, admin_key: adminKeySession, target_userid: String(targetUserId), item_index: Number(originalIndex), inventory_version: Number(player?.inventory_version) || 0 })
    }).then(r => r.json()).then(data => {
        if (data.status !== "success") throw new Error(data.message || "Не удалось удалить предмет.");
        const player = adminPlayersData.find(p => String(p.userid) === String(targetUserId));
        if (player) { player.inventory = data.inventory; player.inventory_version = Number(data.inventory_version) || 0; }
        fetchAllPlayers();
        adminViewInventory(targetUserId);
        alert("Подарок удалён из инвентаря игрока.");
    }).catch(err => alert(err.message || "Ошибка удаления подарка."));
}

function adminEditBalance(id, nm, b) {
    let nb = prompt("Новый баланс:", b); 
    if (nb !== null && !isNaN(nb)) {
        apiPost({ action: "admin_set_balance", admin_password: adminPasswordSession, admin_key: adminKeySession, target_userid: String(id), balance: parseFloat(nb) })
        .then(data => { if (data.status !== "success") throw new Error(data.message || "Не удалось изменить баланс"); alert("Баланс обновлён!"); fetchAllPlayers(); if (String(id) === String(userId)) { balance = parseFloat(nb); updateBalanceUI(); } })
        .catch(err => alert("Ошибка изменения баланса: " + (err.message || err)));
    }
}

/* ===== GAME SOUND EFFECTS (Web Audio, no external files) ===== */
let tuchaAudioCtx = null;
let tuchaSoundsEnabled = localStorage.getItem("tucha_sounds") !== "off";
function playTuchaSound(kind="tap") {
    if (!tuchaSoundsEnabled) return;
    try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        tuchaAudioCtx = tuchaAudioCtx || new Ctx();
        if (tuchaAudioCtx.state === "suspended") tuchaAudioCtx.resume();
        const now=tuchaAudioCtx.currentTime;
        const notes = kind === "win" ? [660,880,1100] : kind === "lose" ? [330,220] : kind === "upgrade" ? [440,620,820,1040] : kind === "case" ? [390,520,690] : [520];
        notes.forEach((freq,i)=>{
            const osc=tuchaAudioCtx.createOscillator(), gain=tuchaAudioCtx.createGain();
            osc.type=kind === "lose" ? "triangle" : "sine";
            osc.frequency.setValueAtTime(freq,now+i*.075);
            gain.gain.setValueAtTime(.0001,now+i*.075);
            gain.gain.exponentialRampToValueAtTime(kind === "tap" ? .035 : .055,now+i*.075+.012);
            gain.gain.exponentialRampToValueAtTime(.0001,now+i*.075+.13);
            osc.connect(gain); gain.connect(tuchaAudioCtx.destination);
            osc.start(now+i*.075); osc.stop(now+i*.075+.15);
        });
    } catch(e) {}
}
function toggleTuchaSounds() {
    tuchaSoundsEnabled=!tuchaSoundsEnabled;
    localStorage.setItem("tucha_sounds",tuchaSoundsEnabled?"on":"off");
    if(tuchaSoundsEnabled) playTuchaSound("win");
    alert("Звуки " + (tuchaSoundsEnabled ? "включены" : "выключены"));
}
document.addEventListener("click", function(e) {
    const target=e.target.closest("button,.game-card,.case-card,.upgrade-gift-choice");
    if(!target || target.disabled || target.classList.contains("mx-cell")) return;
    const label=(target.textContent||"").toLowerCase();
    if(label.includes("открыть") || target.classList.contains("case-card")) playTuchaSound("case");
    else if(label.includes("апгрейд") || label.includes("улучшить")) playTuchaSound("upgrade");
    else playTuchaSound("tap");
}, true);

/* Sound toggle button */
(function addSoundToggle(){
    const b=document.createElement("button"); b.type="button"; b.id="tucha-sound-toggle";
    b.textContent=tuchaSoundsEnabled?"🔊":"🔇"; b.title="Включить/выключить звуки";
    b.style.cssText="position:fixed;right:12px;bottom:88px;z-index:220;border:2px solid rgba(151,102,16,.25);border-radius:14px;background:#fff3c4;padding:9px 11px;font-size:18px;box-shadow:0 4px 12px #6b4b1833";
    b.addEventListener("click",()=>{toggleTuchaSounds();b.textContent=tuchaSoundsEnabled?"🔊":"🔇";});
    document.body.appendChild(b);
})();

/* ===== v21: тосты вместо alert и быстрые ставки ===== */
(function () {
    const t = document.createElement("div"); t.id = "tg-toast"; document.body.appendChild(t);
    let h; window.alert = function (msg) { t.textContent = String(msg); t.classList.add("on"); clearTimeout(h); h = setTimeout(() => t.classList.remove("on"), 2600); };
})();
function addQuickBets(id) {
    const inp = $(id); if (!inp || inp.dataset.qb) return; inp.dataset.qb = "1";
    const set = v => { v = Math.max(0.01, Math.floor(v * 100) / 100); inp.value = v.toFixed(2); inp.dispatchEvent(new Event("input", {bubbles: true})); haptic("light"); };
    const row = document.createElement("div"); row.className = "qb";
    [["MIN", () => 0.01], ["½", () => (parseFloat(inp.value) || 0) / 2], ["×2", () => (parseFloat(inp.value) || 0) * 2], ["MAX", () => balance]].forEach(a => {
        const b = document.createElement("button"); b.type = "button"; b.textContent = a[0]; b.onclick = () => set(a[1]()); row.appendChild(b);
    });
    inp.parentNode.insertBefore(row, inp.nextSibling);
}
["roulette-bet", "crash-bet-input"].forEach(addQuickBets);

/* INIT */
loadUserData();
buildMines();
updateCrashHistoryUI();
startCrashRound();
renderGameLevels();
updateUpgradeUI();
document.querySelectorAll("#upgrade-speed button").forEach(b => b.classList.toggle("active", b.dataset.s === upgradeSpeed));
renderRouletteOptions();
drawRouletteWheel();

// ===================== КЕЙСЫ (v25) =====================
// Всё считает сервер (cases_open). Этот список — запасной, на случай если сервер ещё не ответил.
const CS_FALLBACK = [{"id":"farm","name":"Фарм кейс","price":0.25,"icon":"🌱","img":"./casep.png","prizes":[{"name":"$0.05","type":"cash","value":0.05,"img":"","chance":98.4},{"name":"Кубок","type":"gift","value":1,"img":"./trofei.png","chance":1.5},{"name":"$5.00","type":"cash","value":5,"img":"","chance":0.1}]},{"id":"lite","name":"Лайт кейс","price":0.4,"icon":"🎁","img":"./casecase.png","prizes":[{"name":"$0.20","type":"cash","value":0.2,"img":"","chance":28.57},{"name":"Мишка","type":"gift","value":0.2,"img":"./bear.png","chance":28.57},{"name":"$0.30","type":"cash","value":0.3,"img":"","chance":16.31},{"name":"Подарок","type":"gift","value":0.4,"img":"./box.png","chance":10.96},{"name":"$0.60","type":"cash","value":0.6,"img":"","chance":6.26},{"name":"Ракетка","type":"gift","value":0.75,"img":"./rocket.png","chance":4.6},{"name":"Кубок","type":"gift","value":1,"img":"./trofei.png","chance":3.09},{"name":"$2.00","type":"cash","value":2,"img":"","chance":1.19},{"name":"$4.00","type":"cash","value":4,"img":"","chance":0.46}]},{"id":"fun","name":"Веселый кейс","price":1,"icon":"🎉","img":"./caser.png","prizes":[{"name":"$0.50","type":"cash","value":0.5,"img":"","chance":37.67},{"name":"Ракетка","type":"gift","value":0.75,"img":"./rocket.png","chance":20.05},{"name":"$0.80","type":"cash","value":0.8,"img":"","chance":18.14},{"name":"Кубок","type":"gift","value":1,"img":"./trofei.png","chance":12.82},{"name":"$1.50","type":"cash","value":1.5,"img":"","chance":6.83},{"name":"$2.50","type":"cash","value":2.5,"img":"","chance":3.08},{"name":"$5.00","type":"cash","value":5,"img":"","chance":1.05},{"name":"$10.00","type":"cash","value":10,"img":"","chance":0.36}]},{"id":"gucci","name":"Гучи кейс","price":2.5,"icon":"👜","img":"./casego.png","prizes":[{"name":"$1.25","type":"cash","value":1.25,"img":"","chance":45.1},{"name":"$1.75","type":"cash","value":1.75,"img":"","chance":26.56},{"name":"$2.50","type":"cash","value":2.5,"img":"","chance":15.16},{"name":"$4.00","type":"cash","value":4,"img":"","chance":7.24},{"name":"$6.00","type":"cash","value":6,"img":"","chance":3.82},{"name":"$10.00","type":"cash","value":10,"img":"","chance":1.71},{"name":"$25.00","type":"cash","value":25,"img":"","chance":0.41}]},{"id":"pro","name":"Про кейс","price":5,"icon":"🏅","img":"./casepro.png","prizes":[{"name":"$2.50","type":"cash","value":2.5,"img":"","chance":45.1},{"name":"$3.50","type":"cash","value":3.5,"img":"","chance":26.56},{"name":"$5.00","type":"cash","value":5,"img":"","chance":15.16},{"name":"$8.00","type":"cash","value":8,"img":"","chance":7.24},{"name":"$12.00","type":"cash","value":12,"img":"","chance":3.82},{"name":"$20.00","type":"cash","value":20,"img":"","chance":1.71},{"name":"$50.00","type":"cash","value":50,"img":"","chance":0.41}]},{"id":"vip","name":"VIP кейс","price":10,"icon":"👑","img":"./casevip.png","prizes":[{"name":"$5.00","type":"cash","value":5,"img":"","chance":44.77},{"name":"$7.00","type":"cash","value":7,"img":"","chance":26.53},{"name":"$10.00","type":"cash","value":10,"img":"","chance":15.24},{"name":"$15.00","type":"cash","value":15,"img":"","chance":8.11},{"name":"$25.00","type":"cash","value":25,"img":"","chance":3.67},{"name":"$50.00","type":"cash","value":50,"img":"","chance":1.25},{"name":"$100.00","type":"cash","value":100,"img":"","chance":0.43}]}];
let csCases = CS_FALLBACK, csQtyList = [1,3,5,10], csQty = 1, csTurbo = false, csCur = null, csBusy = false;

function csTile(p) {
    const ic = p.type === "gift" && p.img ? `<img src="${p.img}" alt="">` : `<div class="cs-coin">$</div>`;
    const lab = p.type === "gift" ? `<i>${displayGiftName(p.name, p.img)}</i>` : "";
    return `<div class="cs-tile">${ic}<b>$${money(p.value)}</b>${lab}</div>`;
}
function csPrizeCell(p) {
    const ch = Number.isFinite(Number(p.chance)) ? `<em>${Number(p.chance) < 1 ? Number(p.chance).toFixed(2) : Number(p.chance).toFixed(1).replace(/\.0$/, "")}%</em>` : "";
    const t = csTile(p); return t.slice(0, -6) + ch + "</div>";
}
function csRenderList() {
    $("cs-grid").innerHTML = csCases.map(c => {
        const mn = Math.min(...c.prizes.map(p => p.value)), mx = Math.max(...c.prizes.map(p => p.value));
        const pic = c.img ? `<img src="${c.img}" alt="" onerror="this.style.display='none';this.nextElementSibling.style.display='block'"><span style="display:none">${c.icon}</span>` : `<span>${c.icon}</span>`;
        return `<div class="cs-card" onclick="csOpenDetail('${c.id}')"><div class="cs-ic">${pic}</div><div class="cs-name">${esc(c.name)}</div><div class="cs-price">$${money(c.price)}</div><div class="cs-range">$${money(mn)} — $${money(mx)}</div></div>`;
    }).join("");
}
function csRenderDetail() {
    const c = csCur; if (!c) return;
    const sorted = c.prizes.slice().sort((a, b) => a.value - b.value);
    $("cs-title").innerHTML = `${esc(c.name)}<small>$${money(c.price)}</small>`;
    const im = $("cs-caseimg"); if (c.img) { im.src = c.img; im.style.display = "block"; } else im.style.display = "none";
    $("cs-prizes").innerHTML = sorted.map(csPrizeCell).join("");
    $("cs-qty").innerHTML = csQtyList.map(q => `<button class="${q === csQty ? "active" : ""}" onclick="csSetQty(${q})">×${q}</button>`).join("");
    $("cs-turbo").classList.toggle("active", csTurbo);
    $("cs-open").textContent = `Открыть · $${money(c.price * csQty)}`;
}
function csOpenDetail(id) {
    csCur = csCases.find(c => c.id === id); if (!csCur) return;
    csQty = 1; $("cs-msg").textContent = "";
    $("cs-list").style.display = "none"; $("cs-detail").style.display = "block";
    csRenderDetail(); csReelIdle(); haptic();
}
function csBack() { if (csBusy) return; csReelStop(); $("cs-detail").style.display = "none"; $("cs-list").style.display = "block"; haptic(); }
function csSetQty(q) { if (csBusy) return; csQty = q; csRenderDetail(); haptic(); }
function csToggleTurbo() { if (csBusy) return; csTurbo = !csTurbo; csRenderDetail(); haptic(); }
function csCloseModal() { $("cs-modal").classList.remove("active"); }
async function csInit() {
    csRenderList();
    if (csCur && $("cs-detail").style.display !== "none") csReelIdle();
    if (!isDBConnected()) return;
    try {
        const d = await apiPost({ action: "cases_list" });
        if (d.status === "success" && Array.isArray(d.cases)) {
            csCases = d.cases; if (Array.isArray(d.qty)) csQtyList = d.qty;
            csRenderList(); if (csCur) { csCur = csCases.find(c => c.id === csCur.id) || csCur; csRenderDetail(); }
        }
    } catch (e) {}
}

/* ---- Рулетка кейса: лента призов, центральная плитка крупнее, боковые наклонены (как на референсе) ---- */
const CS_W = 92, CS_GAP = 12, CS_STEP = CS_W + CS_GAP;
let csRaf = null, csOffset = 0, csItems = [], csTiles = [], csSpinning = false, csLastT = 0;
function csCycle(c) { return c.prizes.slice().sort((a, b) => a.value - b.value); }
function csBuildTrack(items) {
    csItems = items; const track = $("cs-track");
    track.innerHTML = items.map(csTile).join("");
    csTiles = Array.from(track.children);
    csTiles.forEach(t => { t.style.width = CS_W + "px"; });
}
function csPaintTiles() {
    const stage = $("cs-reel"), R = stage.clientWidth || 340;
    $("cs-track").style.transform = `translateX(${-csOffset}px)`;
    for (let i = 0; i < csTiles.length; i++) {
        const cx = i * CS_STEP + CS_W / 2 + 8 - csOffset, d = (cx - R / 2) / CS_STEP, a = Math.min(Math.abs(d), 2.4);
        if (cx < -CS_STEP || cx > R + CS_STEP) { csTiles[i].style.visibility = "hidden"; continue; }
        csTiles[i].style.visibility = "visible";
        csTiles[i].style.transform = `translateY(${(a * a * 3).toFixed(1)}px) rotate(${(d * 8).toFixed(1)}deg) scale(${(1.1 - a * 0.14).toFixed(3)})`;
        csTiles[i].style.opacity = String(Math.max(0.35, 1 - a * 0.2).toFixed(2));
        csTiles[i].style.zIndex = String(10 - Math.round(a * 3));
    }
}
function csReelIdle() {
    if (!csCur) return;
    csReelStop();
    const cyc = csCycle(csCur), items = []; for (let k = 0; k < 8; k++) cyc.forEach(p => items.push(p));
    csBuildTrack(items); csOffset = 0; csSpinning = false; csLastT = 0;
    const period = cyc.length * CS_STEP;
    const loop = t => {
        const visible = $("tab-cases").classList.contains("active") && $("cs-detail").style.display !== "none" && !document.hidden;
        if (!visible) { csRaf = null; return; }
        if (!csSpinning) {
            const dt = csLastT ? Math.min(60, t - csLastT) : 16; csLastT = t;
            csOffset += 0.022 * dt; if (csOffset > period) csOffset -= period;
            csPaintTiles();
        }
        csRaf = requestAnimationFrame(loop);
    };
    csRaf = requestAnimationFrame(loop);
}
function csReelStop() { if (csRaf) cancelAnimationFrame(csRaf); csRaf = null; }
// Прокрутка до выигрышного приза. ms — длительность.
function csSpinTo(c, win, ms) {
    return new Promise(resolve => {
        csSpinning = true;
        const cyc = csCycle(c), M = cyc.length * 2 + 6, WIN = M + 14, N = WIN + 8, items = [];
        for (let i = 0; i < N; i++) items.push(i < M ? cyc[i % cyc.length] : (i === WIN ? win : c.prizes[Math.floor(Math.random() * c.prizes.length)]));
        const start = csOffset % (cyc.length * CS_STEP);       // тот же вид ленты, что был в простое — без скачка
        csBuildTrack(items); csOffset = start;
        const R = $("cs-reel").clientWidth || 340;
        const target = WIN * CS_STEP + CS_W / 2 + 8 - R / 2 + (Math.random() - 0.5) * CS_W * 0.55;
        const t0 = performance.now(); let lastTick = -1;
        const step = now => {
            const k = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - k, 4);
            csOffset = start + (target - start) * e; csPaintTiles();
            const tick = Math.floor(csOffset / CS_STEP); if (tick !== lastTick && k < 0.97) { lastTick = tick; if (k < 0.85) haptic("light"); }
            if (k < 1) requestAnimationFrame(step);
            else { if (csTiles[WIN]) csTiles[WIN].classList.add("cs-win"); setTimeout(resolve, 450); }
        };
        requestAnimationFrame(step);
    });
}
async function csOpen() {
    if (csBusy || !csCur) return;
    const c = csCur, cost = Math.round(c.price * csQty * 100) / 100, msg = $("cs-msg");
    msg.textContent = "";
    if (!isDBConnected()) { msg.textContent = "Нет связи с сервером."; return; }
    if (balance + 1e-9 < cost) { msg.textContent = "Недостаточно средств. Пополни баланс."; notify("error"); return; }
    csBusy = true; $("cs-open").disabled = true; haptic("medium");
    try {
        const reqId = "cs_" + Date.now() + "_" + Math.random().toString(36).slice(2, 10);
        const d = await apiPost({ action: "cases_open", case_id: c.id, qty: csQty, request_id: reqId });
        if (d.status !== "success") throw new Error(d.message || "Не удалось открыть кейс.");
        if (!csTurbo) await csSpinTo(c, d.results[0], csQty === 1 ? 4300 : 2600);
        balance = Number(d.balance); if (!Number.isFinite(balance)) balance = 0;
        try { inventory = JSON.parse(d.inventory || "[]"); } catch (e) {}
        inventoryVersion = Number(d.inventory_version) || inventoryVersion;
        renderInventory(); updateBalanceUI(); try { saveLocal(); } catch (e) {}
        playerTurnover += Number(d.cost) || 0; try { renderGameLevels(); } catch (e) {}
        $("cs-modal-grid").className = "cs-modal-grid" + (d.results.length === 1 ? " one" : "");
        $("cs-modal-grid").innerHTML = d.results.map((p, i) => csTile(p).replace('class="cs-tile"', `class="cs-tile" style="animation-delay:${csTurbo ? 0 : i * 0.07}s"`)).join("");
        $("cs-modal-total").textContent = `Итого: $${money(d.win)} (кейс стоил $${money(d.cost)})`;
        $("cs-modal").classList.add("active"); notify("success");
    } catch (e) {
        msg.textContent = String(e.message || e); notify("error");
    } finally {
        csBusy = false; $("cs-open").disabled = false; csSpinning = false; csReelIdle();
    }
}
csRenderList();
</script>
<script id="v4-extras">
function soonToast(){ try{ alert("Скоро! Эта игра появится позже."); }catch(e){} haptic("light"); }
function adminTab(n){
    document.querySelectorAll(".adm-pane").forEach(p=>p.classList.toggle("on",p.id==="adm-"+n));
    document.querySelectorAll(".adm-tabs button").forEach(b=>b.classList.toggle("on",b.dataset.t===n));
    if(n==="games") adminLoadGames();
}
function adminRenderDashboard(s){
    const c=(l,v,k)=>`<div class="admin-stat ${k||""}"><small>${l}</small><b>${v}</b></div>`;
    const pt=Number(s.profit_today)||0;
    $("admin-dashboard").innerHTML=c("Игроков",s.players,"b")+c("Новых сегодня",s.new_today,"b")+
        c("Прибыль казино сегодня",(pt>=0?"+":"−")+"$"+money(Math.abs(pt)),pt>=0?"g":"r")+c("Игр идёт сейчас",s.active_games||0,"y")+
        c("Пополнения сегодня","$"+money(s.deposits_today),"g")+c("Пополнения за 7 дней","$"+money(s.deposits_week),"g")+
        c("Пополнения всего","$"+money(s.deposits_all),"g")+c("Долг по балансам","$"+money(s.balances_total),"y")+c("Заблокировано",s.banned,"r");
    const top=$("adm-top");
    if(top) top.innerHTML=(s.top&&s.top.length)?s.top.map((p,i)=>`<div class="adm-p" style="margin-bottom:6px"><div class="adm-av">${i+1}</div><div class="adm-pi"><b>${esc(p.username)}</b><small>ID ${esc(p.userid)}</small></div><span class="adm-pb">$${money(p.balance)}</span></div>`).join(""):'<div class="adm-card">Данных нет</div>';
}
function renderAdminPlayers(){
    const q=String($("admin-search")?.value||"").trim().toLowerCase(), sort=$("admin-sort")?.value||"bal";
    let list=adminPlayersData.filter(p=>!q||String(p.username).toLowerCase().includes(q)||String(p.userid).includes(q));
    if(sort==="ban") list=list.filter(p=>p.banned);
    list.sort(sort==="name"?(a,b)=>String(a.username).localeCompare(String(b.username)):(a,b)=>b.balance-a.balance);
    list=list.slice(0,80);
    $("admin-players-list").innerHTML=list.length?list.map(p=>{
        let n=0; try{n=JSON.parse(p.inventory||"[]").length;}catch(e){}
        return `<div class="adm-p ${p.banned?"ban":""}"><div class="adm-av">${esc(String(p.username).charAt(0).toUpperCase())}</div>
            <div class="adm-pi"><b>${esc(p.username)}${p.banned?" 🚫":""}</b><small>ID ${esc(p.userid)} · 🎒${n}</small></div>
            <span class="adm-pb">$${money(p.balance)}</span>
            <button class="adm-mini" onclick="adminOpenPlayer('${esc(p.userid)}')">Профиль</button></div>`;
    }).join(""):'<div class="adm-card">Никого не найдено.</div>';
}
const _adminOpenPlayerOrig=adminOpenPlayer;
adminOpenPlayer=async function(id){
    await _adminOpenPlayerOrig(id);
    const body=$("admin-player-body");
    if(body&&!body.querySelector(".adm-quick")) body.insertAdjacentHTML("afterbegin",`<div class="adm-quick"><button onclick="adminAddBalance('${esc(id)}',1)">+$1</button><button onclick="adminAddBalance('${esc(id)}',5)">+$5</button><button onclick="adminAddBalance('${esc(id)}',10)">+$10</button><button class="m" onclick="adminAddBalance('${esc(id)}',-1)">−$1</button></div><button onclick="adminEditBalance('${esc(id)}','',${Number((adminPlayersData.find(x=>String(x.userid)===String(id))||{}).balance)||0})" style="width:100%;padding:9px;border:0;border-radius:10px;background:#2563eb;color:#ffffff;font-weight:900;margin-bottom:8px">💰 Задать баланс точно</button><button onclick="adminViewInventory('${esc(id)}')" style="width:100%;padding:9px;border:0;border-radius:10px;background:#1c79e3;color:#ffffff;font-weight:900;margin-bottom:10px">🎒 Инвентарь</button>`);
};
async function adminAddBalance(id,delta){
    try{
        const d=await apiPost({action:"admin_add_balance",admin_password: adminPasswordSession, admin_key: adminKeySession,target_userid:String(id),delta:delta});
        if(d.status!=="success") throw new Error(d.message||"Ошибка");
        const p=adminPlayersData.find(x=>String(x.userid)===String(id)); if(p) p.balance=d.balance;
        if(String(id)===String(userId)){ balance=d.balance; updateBalanceUI(); }
        renderAdminPlayers(); adminOpenPlayer(id); adminLoadLog();
    }catch(e){ alert(e.message||"Ошибка"); }
}
async function adminLoadGames(){
    const box=$("adm-games-body"); if(!box) return; box.textContent="Загрузка…";
    try{
        const d=await apiPost({action:"admin_game_stats",admin_password: adminPasswordSession, admin_key: adminKeySession});
        if(d.status!=="success") throw new Error(d.message||"Ошибка");
        const on=d.mines_enabled!==false;
        const pr=(b,w)=>{ const v=b-w; return `<b style="color:${v>=0?"#4be08a":"#ff7a8a"}">${v>=0?"+":"−"}$${money(Math.abs(v))}</b>`; };
        box.innerHTML=`<div class="adm-card" style="margin-bottom:12px"><div class="adm-g"><div class="gt"><span>💣 Мины</span><span style="color:${on?"#4be08a":"#ff7a8a"}">${on?"РАБОТАЕТ":"НА ПАУЗЕ"}</span></div></div>
            <button class="adm-btn ${on?"red":"green"}" onclick="adminToggleGame('mines',${!on})">${on?"⏸ Поставить Мины на паузу":"▶ Включить Мины"}</button>
            <div style="margin-top:8px;color:#8d95c4;font-size:11px">Пауза запрещает новые ставки. Незаконченные раунды игроки смогут закончить.</div></div>`+
            (d.games.length?d.games.map(g=>`<div class="adm-card adm-g"><div class="gt"><span>${GAME_NAMES[g.game]||esc(g.game)}</span><span style="font-size:12px;color:#8d95c4">${g.rounds} раундов</span></div><table>
                <tr><td>Сегодня</td><td>${pr(g.day_bet,g.day_win)}</td></tr><tr><td>7 дней</td><td>${pr(g.week_bet,g.week_win)}</td></tr>
                <tr><td>Всего (посл. ${d.window})</td><td>${pr(g.bet,g.win)}</td></tr>
                <tr><td>Ставки / выплаты</td><td>$${money(g.bet)} / $${money(g.win)}</td></tr>
                <tr><td>Фактический возврат игрокам</td><td>${g.bet>0?(g.win/g.bet*100).toFixed(1)+"%":"—"}</td></tr></table></div>`).join(""):'<div class="adm-card">Игр пока нет.</div>');
    }catch(e){ box.textContent=e.message||"Ошибка"; }
}
async function adminToggleGame(game,on){
    if(!confirm(on?"Включить игру?":"Поставить игру на паузу?")) return;
    try{ const d=await apiPost({action:"admin_toggle_game",admin_password: adminPasswordSession, admin_key: adminKeySession,game:game,enabled:on}); if(d.status!=="success") throw new Error(d.message); adminLoadGames(); adminLoadLog(); }
    catch(e){ alert(e.message||"Ошибка"); }
}
const _openAdminOrig=openAdminPanel;
openAdminPanel=async function(){ await _openAdminOrig(); if($("admin-modal").style.display==="flex") adminTab("over"); };
</script>

<script>
/* ===== UPGRADE v2: стрелка крутится по кольцу, зона успеха — дуга ===== */
(function(){
  var C=2*Math.PI*118, ticks=document.getElementById("upg-ticks");
  if(ticks){var h="";for(var i=0;i<72;i++){var big=i%6===0;h+='<line x1="150" y1="4" x2="150" y2="'+(big?15:9)+'" stroke="'+(big?"rgba(255,226,150,.9)":"rgba(255,226,150,.38)")+'" stroke-width="'+(big?3:1.6)+'" stroke-linecap="round" transform="rotate('+(i*5)+' 150 150)"/>';}ticks.innerHTML=h;}
  function chanceNow(){var r=document.getElementById("upgrade-wheel-ring");var v=parseFloat(r&&r.style.getPropertyValue("--upgrade-chance"));return isFinite(v)?v:47;}
  function drawArc(){
    var ch=Math.min(95,Math.max(1,chanceNow())),arc=document.getElementById("upg-arc");
    if(arc){arc.setAttribute("stroke-dasharray",(C*ch/100)+" "+C);arc.setAttribute("transform","rotate("+(180-ch*1.8-90)+" 150 150)");}
    var sl=document.getElementById("upgrade-slider");if(sl)sl.style.background="linear-gradient(90deg,#3390ec "+(sl.value/85*100)+"%,#d8dee8 "+(sl.value/85*100)+"%)";
  }
  var orig=window.updateUpgradeUI;
  window.updateUpgradeUI=function(){orig.apply(this,arguments);drawArc();};
  window.setUpgradeChance=function(v){
    if(upgradeBusy||upgradeMode==="gift")return;
    upgradeChance=Math.min(85,Math.max(1,Math.round(Number(v)||1)));   // выше 85% множитель < 1.03 — смысла нет
    document.getElementById("upgrade-slider").value=upgradeChance;
    updateUpgradeUI();
  };
  window.upgradeStopSpin=async function(el,isWin,chance){
    var T=UPGRADE_SPEEDS[upgradeSpeed]||3000,start=upgradeReadRotation(el);
    el.classList.remove("preview-spinning");el.style.animation="none";el.style.transition="none";el.style.transform="rotate("+start+"deg)";
    var k=0.06+0.88*Math.random();
    var roll=isWin?chance*k:chance+(100-chance)*k;
    var theta=(((180-chance*1.8)+roll*3.6)%360+360)%360;
    var cur=((start%360)+360)%360,delta=((theta-cur)%360+360)%360;
    var want=(360/0.85)*(T/1000)/3,D=delta+360*Math.max(1,Math.round((want-delta)/360));
    await new Promise(function(res){var t0=performance.now();(function f(now){var t=Math.min(1,(now-t0)/T),e=1-Math.pow(1-t,3);el.style.transform="rotate("+(start+D*e)+"deg)";t<1?requestAnimationFrame(f):res();})(t0);});
  };
  /* ошибки — через окно Telegram, а не браузерный alert */
  var nativeAlert=window.alert.bind(window);
  window.alert=function(m){try{if(typeof tg!=="undefined"&&tg&&tg.showAlert){tg.showAlert(String(m));return;}}catch(e){}nativeAlert(m);};
  window.updateUpgradeUI();
})();
</script>



<style id="tucha-telegram-pattern-wheel-v2">
:root{--app-bg:#eef0f2;--surface:#ffffff;--ink:#171b24;--muted:#8a929e;--acc:#3390ec}
/* Фон приложения — мягкий Telegram doodle, не белый лист и не сплошная заливка. */
html,body{background-color:#eef0f2!important;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300' fill='none' stroke='%23c9ced5' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' opacity='.42'%3E%3Ccircle cx='45' cy='48' r='20'/%3E%3Ccircle cx='45' cy='48' r='8'/%3E%3Cpath d='M178 23l7 15 16 2-12 11 4 16-15-8-14 8 3-16-12-11 17-2z'/%3E%3Crect x='225' y='100' width='42' height='30' rx='8' transform='rotate(18 225 100)'/%3E%3Cpath d='M20 190q18-22 36 0t36 0M122 178l18 18-18 18-18-18zM218 220q18-26 36 0l-18 28z'/%3E%3Ccircle cx='74' cy='260' r='15'/%3E%3Cpath d='M70 245l8 30M59 260h30M155 88l9 9m0-9-9 9'/%3E%3C/svg%3E")!important;background-attachment:fixed!important;background-size:300px 300px!important}
body::before{display:none!important}
body .game-screen,body #screen-pvp{background-color:rgba(238,240,242,.90)!important;background-image:inherit!important}
#main-content,.tab{background:transparent!important}
.panel,.case-detail-card,.upgrade-control-card,.upgrade-gift-panel,.upgrade-range-card,.upgrade-stat,.upgrade-result{background:rgba(255,255,255,.94)!important;backdrop-filter:blur(5px)}
/* Ежедневная рулетка — отдельная тёмно-синяя сцена как на референсе. */
#tab-wheel .games-header{color:#18253b!important;text-shadow:none!important}
#tab-wheel .panel:first-of-type{position:relative;overflow:hidden;padding:22px 14px 20px!important;border:1px solid rgba(104,142,198,.28)!important;border-radius:28px!important;background:radial-gradient(ellipse at 50% 45%,#263f65 0%,#1b2c49 52%,#111c32 100%)!important;box-shadow:0 16px 38px rgba(14,27,49,.25),inset 0 1px 0 rgba(255,255,255,.12)!important;color:#ffffff!important}
#tab-wheel .panel:first-of-type:before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.12;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='130' height='130' fill='none' stroke='%23b8d5ff' stroke-width='1.5'%3E%3Cpath d='M22 20l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1zM90 80q15-18 30 0t0 0M20 95h25m-12-12v24'/%3E%3C/svg%3E")}
#tab-wheel .panel:first-of-type>div:first-child{position:relative;color:#d7e6ff!important;letter-spacing:1.1px;font-size:11px!important}
.fw-stage{position:relative;width:min(480px,86vw)!important;margin:14px auto 22px!important;aspect-ratio:1;filter:drop-shadow(0 15px 18px rgba(0,0,0,.38))}
#wheel-canvas{width:100%!important;height:auto!important;border-radius:50%;box-shadow:0 0 0 7px #303d52,0 0 0 12px rgba(124,150,188,.18),inset 0 0 0 3px rgba(255,255,255,.2)!important;transition:transform 5.2s cubic-bezier(.10,.72,.08,1)!important}
.fw-pointer{top:-8px!important;border-left:17px solid transparent!important;border-right:17px solid transparent!important;border-top:31px solid #2685ff!important;filter:drop-shadow(0 3px 5px rgba(0,0,0,.45))!important}
.fw-center-emblem{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:29%;height:29%;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;z-index:4;background:radial-gradient(circle at 35% 25%,#425d86,#15233d 72%);border:5px solid #8ea4c3;box-shadow:0 5px 0 #101a2c,0 9px 20px rgba(0,0,0,.5),inset 0 2px 5px rgba(255,255,255,.22);pointer-events:none}
.fw-center-emblem span{font-size:clamp(28px,9vw,52px);line-height:1;filter:drop-shadow(0 3px 3px rgba(0,0,0,.35))}
.fw-center-emblem small{font-size:9px;font-weight:1000;letter-spacing:1.5px;color:#dceaff}
#wheel-result{position:relative;color:#a8f2c6!important;font-size:15px!important;text-shadow:0 2px 8px rgba(0,0,0,.4)}
#wheel-btn{position:relative;border:0!important;border-radius:18px!important;background:linear-gradient(180deg,#4aa9ff,#1976e8)!important;color:#ffffff!important;box-shadow:0 6px 0 #1053a9,0 10px 22px rgba(16,103,214,.35)!important;font-weight:1000!important;letter-spacing:.5px;padding:16px 20px!important}
#wheel-btn:disabled{filter:saturate(.55);opacity:.78}
#wheel-timer{position:relative;color:#d3e2f8!important}
#tab-wheel .panel:nth-of-type(2){background:rgba(255,255,255,.96)!important;border:1px solid #e2e8f0!important;border-radius:23px!important}
#tab-wheel .panel:nth-of-type(2)>div:first-child{color:#26364f}
.fw-prizes{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:9px!important}
.fw-prize{display:grid;grid-template-columns:42px 1fr;grid-template-rows:auto auto;align-items:center;text-align:left;gap:2px 9px;padding:9px 11px!important;border:1px solid #e2e8f0!important;border-radius:15px!important;background:linear-gradient(145deg,#ffffff,#f4f7fb)!important;color:#202b3d!important;box-shadow:0 3px 10px rgba(30,50,80,.06)}
.fw-prize img,.fw-prize-emoji{grid-row:1/3;width:40px;height:40px;object-fit:contain;display:grid;place-items:center;font-size:27px}
.fw-prize b{font-size:13px;font-weight:950}.fw-prize small{font-size:9px;letter-spacing:.7px;color:#8995a7;font-weight:900}
@media(max-width:380px){.fw-stage{width:min(390px,84vw)!important}.fw-prize{padding:8px!important;grid-template-columns:34px 1fr}.fw-prize img,.fw-prize-emoji{width:32px;height:32px}}
</style>
<script>
/* Звуковая полировка: короткие многослойные звуки для колеса, выигрыша и нажатий. */
(function(){
  function ctx(){try{if(typeof tuchaSoundsEnabled!=="undefined"&&!tuchaSoundsEnabled)return null;var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;window.tuchaAudioCtx=window.tuchaAudioCtx||new C();if(window.tuchaAudioCtx.state==="suspended")window.tuchaAudioCtx.resume();return window.tuchaAudioCtx;}catch(e){return null;}}
  window.tuchaFx=function(kind){var c=ctx();if(!c)return;var t=c.currentTime;
    function tone(f1,f2,d,wave,vol,delay){var o=c.createOscillator(),g=c.createGain(),at=t+(delay||0);o.type=wave||"sine";o.frequency.setValueAtTime(f1,at);if(f2)o.frequency.exponentialRampToValueAtTime(f2,at+d);g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(vol||.045,at+.012);g.gain.exponentialRampToValueAtTime(.0001,at+d);o.connect(g);g.connect(c.destination);o.start(at);o.stop(at+d+.02);}
    if(kind==="spin"){for(var i=0;i<9;i++)tone(260+i*24,180+i*18,.075,"triangle",.025,i*.13);}
    else if(kind==="tick")tone(950,620,.035,"square",.018);
    else if(kind==="win"){[523,659,784,1047,1318].forEach(function(f,i){tone(f,f*1.04,.24,"sine",.055,i*.09);});}
    else if(kind==="tap")tone(520,680,.055,"sine",.025);
  };
  var oldSpin=window.spinWheel;
  if(typeof oldSpin==="function")window.spinWheel=async function(){if(wheelBusy)return;window.tuchaFx("spin");return oldSpin.apply(this,arguments);};
  var oldTick=window.wheelTick;
  if(typeof oldTick==="function")window.wheelTick=function(){return oldTick.apply(this,arguments);};
  document.addEventListener("click",function(e){if(e.target.closest("#wheel-btn"))window.tuchaFx("tap");},true);
})();
</script>

<style id="ny26">
/* ===== NEW YEAR 26: снег, гирлянда, полировка игр ===== */
#ny-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:10001}
body::after{content:"";position:fixed;inset:0;pointer-events:none;z-index:9997;
  box-shadow:inset 0 0 70px rgba(170,220,255,.38),inset 0 0 150px rgba(255,255,255,.22)}
/* гирлянда под шапкой */
header::after,header::before{content:"";position:absolute;left:0;right:0;bottom:-15px;height:15px;pointer-events:none}
header::before{background:
  radial-gradient(circle at 12px 9px,#ff4d5a 0 4px,transparent 5.5px) 0 0/96px 15px repeat-x,
  radial-gradient(circle at 60px 9px,#35d07f 0 4px,transparent 5.5px) 0 0/96px 15px repeat-x;
  filter:drop-shadow(0 0 4px rgba(255,90,100,.8));animation:nyBlinkA 1.6s ease-in-out infinite}
header::after{background:
  radial-gradient(circle at 36px 9px,#60a1eb 0 4px,transparent 5.5px) 0 0/96px 15px repeat-x,
  radial-gradient(circle at 84px 9px,#4db8ff 0 4px,transparent 5.5px) 0 0/96px 15px repeat-x;
  filter:drop-shadow(0 0 4px rgba(96,161,235,.9));animation:nyBlinkB 1.6s ease-in-out infinite}
@keyframes nyBlinkA{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes nyBlinkB{0%,100%{opacity:.35}50%{opacity:1}}
/* шапка Деда Мороза на аватаре */
.top-profile{position:relative;overflow:visible}
.top-profile::after{content:"";position:absolute;left:-4px;top:-10px;width:26px;height:22px;transform:rotate(-18deg);z-index:2;
  background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 34'><path d='M4 28C6 10 18 2 34 6 30 8 28 14 30 22Z' fill='%23e5283a'/><rect x='2' y='24' width='30' height='8' rx='4' fill='%23fff'/><circle cx='34' cy='6' r='4.5' fill='%23fff'/></svg>") center/contain no-repeat;pointer-events:none}
/* сугробы на баннерах — мягкий сплошной сугроб вместо «зубчиков» */
.hub-hero{position:relative}
.hub-hero::after{content:"";position:absolute;left:-3%;right:-3%;top:-9px;height:20px;z-index:3;pointer-events:none;
  background:
    radial-gradient(ellipse 62% 100% at 18% 65%,#ffffff 58%,transparent 100%) 0 2px/58px 18px repeat-x,
    radial-gradient(ellipse 52% 95% at 62% 72%,#f2f9ff 55%,transparent 100%) 18px 4px/76px 16px repeat-x,
    linear-gradient(#ffffff,#ffffff) 0 15px/100% 7px no-repeat;
  filter:blur(1.1px) drop-shadow(0 3px 3px rgba(110,160,210,.4))}
/* кнопка снега */
#ny-toggle{position:fixed;left:8px;top:96px;z-index:9999;width:30px;height:30px;border-radius:50%;border:1px solid rgba(120,180,230,.5);
  background:rgba(255,255,255,.75);backdrop-filter:blur(6px);font-size:15px;line-height:1;padding:0;opacity:.8}
#ny-music{position:fixed;left:8px;top:132px;z-index:9999;width:30px;height:30px;border-radius:50%;border:1px solid rgba(120,180,230,.5);background:rgba(255,255,255,.75);backdrop-filter:blur(6px);font-size:15px;line-height:1;padding:0;opacity:.85}
#ny-music.off{opacity:.45;filter:grayscale(1)}
#ny-toggle.off{opacity:.45;filter:grayscale(1)}
/* блеск главных кнопок */
.mx-btn,.upgrade-action{position:relative;overflow:hidden}
.mx-btn:not(:disabled)::after,.upgrade-action:not(:disabled)::after{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;
  background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-18deg);animation:nyShine 3.6s ease-in-out infinite;pointer-events:none}
@keyframes nyShine{0%,55%{left:-60%}100%{left:130%}}
.mx-btn:active,.upgrade-action:active{transform:translateY(2px) scale(.985)}
/* конфетти-снежинки при выигрыше */
.ny-conf{position:fixed;top:-20px;z-index:9999;pointer-events:none;font-size:16px;animation:nyFall var(--d,1.4s) cubic-bezier(.2,.6,.4,1) forwards}
@keyframes nyFall{to{transform:translate(var(--x,0),105vh) rotate(var(--r,360deg));opacity:0}}
/* АПГРЕЙД: быстрый разгон + резкий «удар» при остановке */
.upgrade-wheel-ring.preview-spinning{animation-duration:.36s!important}
.upgrade-wheel-wrap.ny-thump{animation:nyThump .38s ease-out}
@keyframes nyThump{0%{transform:scale(1)}30%{transform:scale(1.06)}60%{transform:scale(.98)}100%{transform:scale(1)}}
/* МИНЫ: серия, риск, авто-вывод */
#mx-extra{display:flex;flex-direction:column;gap:8px;margin:2px 0 10px}
.mxe-row{display:none;grid-template-columns:1fr 1.3fr auto;gap:8px;align-items:stretch}
#mx-extra.on .mxe-row{display:grid}
.mxe-streak,.mxe-risk,.mxe-rand{border-radius:14px;border:2px solid rgba(63,141,231,.45);background:rgba(255,255,255,.88);padding:7px 8px;
  display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900;color:#082546;line-height:1.1}
.mxe-streak b{font-size:20px}.mxe-streak span{font-size:19px}.mxe-streak small,.mxe-risk small,.mxe-rand small{font-size:9px;opacity:.7;font-weight:800}
.mxe-streak{flex-direction:row;gap:4px;flex-wrap:wrap}
.mxe-streak.s1{border-color:#3386e5;box-shadow:0 0 12px rgba(51,134,229,.45)}
.mxe-streak.s2{border-color:#3789e6;box-shadow:0 0 16px rgba(55,137,230,.6);animation:nyPulse .8s infinite}
.mxe-streak.s3{border-color:#e5283a;box-shadow:0 0 22px rgba(229,40,58,.75);animation:nyPulse .55s infinite}
@keyframes nyPulse{50%{transform:scale(1.05)}}
.mxe-risk b{font-size:19px}.mxe-risk.ok b{color:#16a34a}.mxe-risk.mid b{color:#1869c6}.mxe-risk.bad b{color:#e11d48}
.mxe-rand{font-size:20px;min-width:74px;background:linear-gradient(145deg,#ffffff,#cadff8)}
.mxe-rand:active{transform:scale(.95)}
.mxe-auto{display:flex;align-items:center;gap:6px}
.mxe-auto span{font-size:11px;font-weight:900;color:#0f3e74;white-space:nowrap}
.mxe-auto button{flex:1;border:2px solid #5097e9;background:#d8e8fa;color:#0b305a;border-radius:999px;padding:6px 0;font-weight:900;font-size:12px}
.mxe-auto button.on{background:linear-gradient(180deg,#60a1eb,#398ae6);box-shadow:0 2px 0 #1869c6;color:#292929}
@media(prefers-reduced-motion:reduce){header::before,header::after,.mx-btn::after,.upgrade-action::after,.mxe-streak{animation:none!important}}
</style>
<script id="ny26-js">
/* ===== NEW YEAR 26 ===== */
(function(){
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){}return null;}
  /* --- снег: лёгкий canvas, мелкие снежинки, пауза в фоне --- */
  var cv=document.createElement("canvas");cv.id="ny-snow";document.body.appendChild(cv);
  var cx=cv.getContext("2d"),W=0,H=0,dpr=Math.min(2,window.devicePixelRatio||1),fl=[],on=true,raf=0,last=0;
  function size(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
    var n=Math.max(70,Math.min(150,Math.round(W/3)));if(reduce)n=14;
    while(fl.length<n)fl.push(mk(true));fl.length=n;}
  function mk(init){var r=.8+Math.random()*2.2;return{x:Math.random()*W,y:init?Math.random()*H:-6,r:r,v:.25+r*.28,ph:Math.random()*6.28,sw:.4+Math.random()*.9,o:.45+Math.random()*.5};}
  function tick(t){
    raf=requestAnimationFrame(tick);var dt=Math.min(40,t-last)/16.7;last=t;
    cx.clearRect(0,0,W,H);
    for(var i=0;i<fl.length;i++){var f=fl[i];
      f.y+=f.v*dt;f.ph+=.012*dt;f.x+=Math.sin(f.ph)*f.sw*.5*dt;f.rot=(f.rot||0)+.01*dt;
      if(f.y>H+6||f.x<-10||f.x>W+10){fl[i]=mk(false);fl[i].x=Math.random()*W;continue;}
      cx.globalAlpha=f.o;
      var grd=cx.createRadialGradient(f.x,f.y,0,f.x,f.y,f.r*1.8);
      grd.addColorStop(0,"#ffffff");grd.addColorStop(.6,"rgba(255,255,255,.75)");grd.addColorStop(1,"rgba(230,245,255,0)");
      cx.shadowColor="rgba(140,190,235,.55)";cx.shadowBlur=f.r>2.4?5:2.5;
      if(f.r>2.4){
        /* крупный хлопик — мягкая шестилучевая снежинка */
        cx.save();cx.translate(f.x,f.y);cx.rotate(f.rot);
        cx.strokeStyle="rgba(255,255,255,.85)";cx.lineWidth=Math.max(.6,f.r*.22);cx.lineCap="round";
        for(var k=0;k<6;k++){cx.beginPath();cx.moveTo(0,0);cx.lineTo(0,f.r*1.8);cx.stroke();cx.rotate(1.0472);}
        cx.restore();
        cx.fillStyle=grd;cx.beginPath();cx.arc(f.x,f.y,f.r*.95,0,6.283);cx.fill();
      }else{
        cx.fillStyle=grd;cx.beginPath();cx.arc(f.x,f.y,f.r,0,6.283);cx.fill();
      }
    }
    cx.globalAlpha=1;cx.shadowBlur=0;
  }
  function start(){if(!raf&&on&&!document.hidden){last=performance.now();raf=requestAnimationFrame(tick);}}
  function stop(){if(raf){cancelAnimationFrame(raf);raf=0;}cx.clearRect(0,0,W,H);}
  size();addEventListener("resize",size);
  document.addEventListener("visibilitychange",function(){document.hidden?stop():start();});
  var tg=document.createElement("button");tg.id="ny-toggle";tg.type="button";tg.textContent="❄";tg.title="Снег";tg.setAttribute("aria-label","Включить или выключить снег");
  if(!on)tg.classList.add("off");
  tg.onclick=function(){on=!on;ls("ny_snow",on?"on":"off");tg.classList.toggle("off",!on);on?start():stop();};
  document.body.appendChild(tg);if(on)start();
  /* --- падающие снежинки/звёзды при выигрыше --- */
  var lastBurst=0,sy=["❄","❄","✨","⭐","🎄","❄"];
  window.nyBurst=function(n){
    var now=Date.now();if(now-lastBurst<1200||reduce)return;lastBurst=now;
    for(var i=0;i<(n||16);i++){var e=document.createElement("i");e.className="ny-conf";e.textContent=sy[i%sy.length];
      e.style.left=(8+Math.random()*84)+"vw";e.style.setProperty("--x",(Math.random()*120-60)+"px");
      e.style.setProperty("--r",(Math.random()*720-360)+"deg");e.style.setProperty("--d",(1.1+Math.random()*.9)+"s");
      e.style.fontSize=(12+Math.random()*12)+"px";document.body.appendChild(e);setTimeout(function(x){x.remove();},2200,e);}
  };
  var n0=window.notify;if(typeof n0==="function")window.notify=function(t){n0.apply(this,arguments);if(t==="success"||t===undefined)window.nyBurst();};
  /* --- ЗВУК: тики колеса, победа/проигрыш, новогодняя музыка (всё синтезируется, без файлов) --- */
  var AC=null;
  function ac(){try{if(typeof tuchaSoundsEnabled!=="undefined"&&!tuchaSoundsEnabled)return null;
    var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
    AC=AC||window.tuchaAudioCtx||new C();window.tuchaAudioCtx=AC;if(AC.state==="suspended")AC.resume();return AC;}catch(e){return null;}}
  function tone(f,t0,dur,type,vol,dest){var c=AC;var o=c.createOscillator(),g=c.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f,t0);
    g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(vol,t0+.008);g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
    o.connect(g);g.connect(dest||c.destination);o.start(t0);o.stop(t0+dur+.03);}
  var lastTick=0;
  function tick(speed){var c=ac();if(!c)return;var n=performance.now();if(n-lastTick<22)return;lastTick=n;
    var f=900+Math.min(1,speed/1000)*700;tone(f,c.currentTime,.05,"triangle",.07);}
  function whoosh(){var c=ac();if(!c)return;var t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.type="sawtooth";
    o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(700,t+.35);g.gain.setValueAtTime(.0001,t);
    g.gain.exponentialRampToValueAtTime(.05,t+.1);g.gain.exponentialRampToValueAtTime(.0001,t+.45);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.5);}
  function resultSnd(win){var c=ac();if(!c)return;var t=c.currentTime;
    if(win){[523.25,659.25,783.99,1046.5,1318.5].forEach(function(f,i){tone(f,t+i*.09,.55,"sine",.12);tone(f*2,t+i*.09,.35,"triangle",.03);});}
    else{tone(220,t,.35,"sawtooth",.07);tone(165,t+.18,.5,"sawtooth",.07);tone(110,t+.36,.7,"triangle",.09);}}
  /* --- АПГРЕЙД: быстрый старт, потом плавное замедление. 7 с — несколько оборотов, 3 с — 1–2 оборота --- */
  var TURNS={slow:9,normal:6,fast:2};
  window.upgradeStopSpin=async function(el,isWin,chance){
    var T=UPGRADE_SPEEDS[upgradeSpeed]||7500,start=upgradeReadRotation(el);
    el.classList.remove("preview-spinning");el.style.animation="none";el.style.transition="none";el.style.transform="rotate("+start+"deg)";
    var k=.06+.88*Math.random(),roll=isWin?chance*k:chance+(100-chance)*k;
    var theta=(((180-chance*1.8)+roll*3.6)%360+360)%360,cur=((start%360)+360)%360,delta=((theta-cur)%360+360)%360;
    var V0=1000,want=TURNS[upgradeSpeed]||6;
    var D=delta+360*Math.max(1,Math.round(want-delta/360));
    var n=Math.max(1.6,V0*(T/1000)/D);                       /* степень замедления: скорость на старте = скорости разгона, без рывка */
    var prevStep=0;
    await new Promise(function(res){var t0=performance.now();
      (function f(now){var t=Math.min(1,(now-t0)/T),e=1-Math.pow(1-t,n),a=D*e;
        el.style.transform="rotate("+(start+a)+"deg)";
        var step=Math.floor(a/30);if(step!==prevStep){prevStep=step;tick(D*n/T*Math.pow(1-t,n-1));}
        t<1?requestAnimationFrame(f):res();})(t0);});
    el.style.transform="rotate("+(start+D)+"deg)";
    resultSnd(isWin);try{haptic(isWin?"heavy":"medium");}catch(e){}
    var w=el.parentElement;if(w){w.classList.remove("ny-thump");void w.offsetWidth;w.classList.add("ny-thump");setTimeout(function(){w.classList.remove("ny-thump");},450);}
  };
  var pu=window.playUpgrade;
  if(typeof pu==="function")window.playUpgrade=function(){
    var r=pu.apply(this,arguments);
    var ring=document.getElementById("upgrade-wheel-ring");
    if(ring&&ring.classList.contains("preview-spinning")){whoosh();
      var iv=setInterval(function(){if(!ring.classList.contains("preview-spinning")){clearInterval(iv);return;}tick(1000);},30);}
    return r;};
  /* --- МУЗЫКА: нежная новогодняя музыкальная шкатулка, кнопка 🎵 --- */
  var mus={on:false,timer:0,next:0,step:0,gain:null};
  var CH=[[261.63,329.63,392],[220,261.63,329.63],[174.61,220,261.63],[196,246.94,293.66]];   /* C Am F G */
  var MEL=[0,2,1,2,0,1,2,1];
  function musTick(){var c=AC;if(!c||!mus.on)return;
    while(mus.next<c.currentTime+.4){var bar=Math.floor(mus.step/8)%4,i=mus.step%8,ch=CH[bar],t=mus.next;
      var f=ch[MEL[i]]*(i%4===3?2:1);tone(f*2,t,.9,"sine",.5,mus.gain);tone(f*4,t,.35,"triangle",.1,mus.gain);
      if(i===0){tone(ch[0]/2,t,1.6,"triangle",.35,mus.gain);}
      if(i%2===1){tone(3200+Math.random()*600,t,.08,"square",.02,mus.gain);}      /* бубенчики */
      mus.next+=.36;mus.step++;}
  }
  function musStart(){var c=ac();if(!c)return false;if(!mus.gain){mus.gain=c.createGain();mus.gain.gain.value=.16;mus.gain.connect(c.destination);}
    mus.on=true;mus.next=c.currentTime+.1;clearInterval(mus.timer);mus.timer=setInterval(musTick,120);musTick();return true;}
  function musStop(){mus.on=false;clearInterval(mus.timer);}
  var mb=document.createElement("button");mb.id="ny-music";mb.type="button";mb.textContent="🎵";mb.title="Музыка";mb.className="off";mb.setAttribute("aria-label","Включить или выключить музыку");
  mb.onclick=function(){if(mus.on){musStop();mb.classList.add("off");ls("ny_music","off");}else if(musStart()){mb.classList.remove("off");ls("ny_music","on");}};
  document.body.appendChild(mb);
  /* если музыка была включена раньше — запускаем её при первом касании экрана (Telegram разрешает звук только после жеста) */
  if(ls("ny_music")==="on"){var first=function(){document.removeEventListener("pointerdown",first,true);if(!mus.on&&musStart())mb.classList.remove("off");};
    document.addEventListener("pointerdown",first,true);}
  document.addEventListener("visibilitychange",function(){if(document.hidden){if(mus.on)clearInterval(mus.timer);}else if(mus.on){mus.next=AC.currentTime+.1;clearInterval(mus.timer);mus.timer=setInterval(musTick,120);}});
  /* --- МИНЫ: серия, шанс безопасной клетки, случайная клетка, авто-вывод --- */
  var auto=0,fired=false;
  function initMines(){
    var main=document.getElementById("mx-main");if(!main||document.getElementById("mx-extra"))return;
    var d=document.createElement("div");d.id="mx-extra";
    d.innerHTML='<div class="mxe-row"><div id="mxe-streak" class="mxe-streak"><b>🔥</b><span id="mxe-n">0</span><small>подряд</small></div>'+
      '<div id="mxe-risk" class="mxe-risk"><small>Шанс безопасной клетки</small><b id="mxe-v">—</b></div>'+
      '<button type="button" id="mxe-rand" class="mxe-rand">🎲<small>Случайная</small></button></div>'+
      '<div class="mxe-auto"><span>🎯 Авто-вывод</span><button type="button" data-x="0" class="on">Выкл</button><button type="button" data-x="2">x2</button><button type="button" data-x="5">x5</button><button type="button" data-x="10">x10</button></div>';
    main.parentNode.insertBefore(d,main);
    d.querySelector(".mxe-auto").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
      auto=Number(b.dataset.x)||0;d.querySelectorAll(".mxe-auto button").forEach(function(x){x.classList.toggle("on",x===b);});
      try{haptic("light");}catch(_){}});
    document.getElementById("mxe-rand").onclick=function(){
      if(typeof minesState==="undefined"||minesState!=="playing")return;
      var cells=[].slice.call(document.getElementById("mx-board").children).filter(function(c){return !c.disabled&&!c.classList.contains("open");});
      if(!cells.length)return;var a=new Uint32Array(1);crypto.getRandomValues(a);cells[a[0]%cells.length].click();};
  }
  function updMines(){
    var d=document.getElementById("mx-extra");if(!d||typeof minesState==="undefined")return;
    var g=minesGame,pl=minesState==="playing"&&g;d.classList.toggle("on",!!pl);
    if(!pl){fired=false;return;}
    var op=(g.opened||[]).length,sz=MX_SIZES[g.size||minesSize],cells=sz?sz.cells:25,
        mines=Number(g.mines||g.mines_count||(document.getElementById("mx-slider")||{}).value)||1,
        p=Math.max(0,Math.min(1,(cells-mines-op)/Math.max(1,cells-op)));
    document.getElementById("mxe-n").textContent=op;
    document.getElementById("mxe-streak").className="mxe-streak"+(op>=10?" s3":op>=6?" s2":op>=3?" s1":"");
    var r=document.getElementById("mxe-risk");r.className="mxe-risk "+(p>=.75?"ok":p>=.5?"mid":"bad");
    document.getElementById("mxe-v").textContent=Math.round(p*100)+"%";
    if(auto>0&&!fired&&Number(g.mult)>=auto&&!minesBusy&&!minesWait){fired=true;
      setTimeout(function(){if(minesState==="playing"&&!minesBusy){try{minesToast("Авто-вывод x"+auto,"забираем выигрыш");}catch(e){}minesCashout();}},500);}
  }
  initMines();
  if(typeof window.minesRefreshUI==="function"){var o=window.minesRefreshUI;window.minesRefreshUI=function(){o.apply(this,arguments);try{updMines();}catch(e){}};}
  /* --- сеть: плашка «нет соединения» --- */
  var off=document.createElement("div");off.style.cssText="position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:10000;background:#e11d48;color:#fff;font:800 12px system-ui;padding:8px 14px;border-radius:999px;display:none";
  off.textContent="Нет соединения. Ждём сеть…";document.body.appendChild(off);
  addEventListener("offline",function(){off.style.display="block";});addEventListener("online",function(){off.style.display="none";});
})();
</script>
<style id="tucha-v28">
/* ===== TUCHA v28: темы, Апгрейд, Кейсы, Профиль, Вывод ===== */
body{--k-pan:#ffffff;--k-line:#e3e7ee;--k-ink:#171b24;--k-mut:#8a929e;--k-acc:#3390ec;--k-tile:#f3f6fa;--k-ok:#19c37d;--k-bad:#ff5b6e;--k-ring:#e6ebf2}
body.dark{--k-pan:#11161d;--k-line:#1f2733;--k-ink:#e8ebf0;--k-mut:#7b8594;--k-acc:#2f80ff;--k-tile:#151b24;--k-ok:#22c55e;--k-bad:#f0475b;--k-ring:#1b222c}
.gfx{position:absolute;width:0;height:0;overflow:hidden}

/* ---------- ТЁМНАЯ ТЕМА (как в видео) ---------- */
html body.dark{background:#0b0e13!important;color:var(--k-ink)!important}
html body.dark #main-content,html body.dark .tab{background:transparent!important}
html body.dark #main-header{background:#0d1117!important;border-bottom:1px solid var(--k-line)!important;box-shadow:none!important}
html body.dark .top-username{color:#e8ebf0!important}
html body.dark .top-balance,html body.dark .balance{background:#161c25!important;border:1px solid var(--k-line)!important;color:#ffffff!important;box-shadow:none!important}
html body.dark nav#main-nav{background:rgba(13,17,23,.97)!important;border-top:1px solid var(--k-line)!important;box-shadow:none!important}
html body.dark nav#main-nav button{color:#7b8594!important}
html body.dark nav#main-nav button.active{color:#ffffff!important}
html body.dark nav#main-nav button.active .nav-icon{filter:drop-shadow(0 0 6px #2f80ff)}
html body.dark .games-header,html body.dark .hub-sub,html body.dark .cs-sub{color:#e8ebf0!important}
html body.dark .panel,html body.dark .panel[style],html body.dark .promo-card{background:var(--k-pan)!important;border:1px solid var(--k-line)!important;color:var(--k-ink)!important;box-shadow:none!important}
html body.dark .panel *,html body.dark .promo-card *{color:inherit}
html body.dark #tab-profile div[style*="#fff4c2"],html body.dark #tab-profile div[style*="fff4c2"]{background:#161c25!important}
html body.dark input,html body.dark select{background:#0d1117!important;color:#e8ebf0!important;border:1px solid var(--k-line)!important}
html body.dark .promo-input{background:#0d1117!important;color:#ffffff!important}
html body.dark .game-card{background:var(--k-pan)!important;border:1px solid var(--k-line)!important;box-shadow:none!important}
html body.dark .cs-card{background:var(--k-pan)!important;border:1px solid var(--k-line)!important;box-shadow:none!important;color:var(--k-ink)!important}
html body.dark .cs-name{color:#e8ebf0!important}
html body.dark .cs-price{color:#4da3ff!important}
html body.dark .cs-range{color:var(--k-mut)!important}
html body.dark .inventory-item{background:var(--k-pan)!important;border:1px solid var(--k-line)!important;box-shadow:none!important;color:var(--k-ink)!important}
html body.dark .inventory-item-name{color:#e8ebf0!important}
html body.dark .inventory-item-price{color:#4da3ff!important}
html body.dark .primary,html body.dark .primary.gold{background:linear-gradient(180deg,#3b8bff,#2563eb)!important;color:#ffffff!important;box-shadow:none!important;border-radius:12px!important;text-shadow:none!important}
html body.dark .primary.green{background:linear-gradient(180deg,#27c25f,#16a34a)!important}
html body.dark .primary.red{background:linear-gradient(180deg,#f0566a,#d63048)!important}
html body.dark .primary:disabled{background:#1a212b!important;color:#6b7686!important}
html body.dark .deposit-sheet,html body.dark .cs-modal-box{background:#11161d!important;border:1px solid var(--k-line)!important;color:var(--k-ink)!important}
html body.dark .deposit-sheet label,html body.dark .deposit-head{color:#e8ebf0!important}
html body.dark .deposit-sheet div[style*="fff8d6"]{background:#161c25!important;border-color:var(--k-line)!important;color:#aab3c0!important}
html body.dark .qty-btn{background:#161c25!important;color:#e8ebf0!important;border:1px solid var(--k-line)!important}
html body.dark #screen-upgrade{background:#0b0e13!important;color:var(--k-ink)!important}
html body.dark #screen-upgrade .game-top-bar{background:#0d1117!important;border-bottom:1px solid var(--k-line)!important}
html body.dark #screen-upgrade .game-back-btn{color:#ffffff!important;background:#161c25!important;border:1px solid var(--k-line)!important}

/* ---------- ХАБ: быстрые кнопки ---------- */
.hub-quick{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 0 14px}
.hub-quick button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 4px;border-radius:16px;border:1px solid var(--k-line);background:var(--k-pan);color:var(--k-ink);font-weight:900;font-size:11px;cursor:pointer}
.hub-quick button b{font-size:20px;line-height:1}
.hub-quick button:active{transform:scale(.97)}
.hub-label{font-size:12px;font-weight:900;letter-spacing:.08em;text-transform:uppercase;color:var(--k-mut);margin:14px 2px 8px}
.games-grid{display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important}
.game-card{border-radius:20px!important;overflow:hidden}
.top-withdraw{margin-left:auto;margin-right:8px;border:1px solid var(--k-line);background:var(--k-pan);color:var(--k-ink);border-radius:999px;padding:7px 11px;font-weight:900;font-size:12px;cursor:pointer;white-space:nowrap}

/* ---------- ПРОФИЛЬ-МЕНЮ ---------- */
.prof-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:6px}
.prof-menu{display:flex;flex-direction:column;gap:8px;margin-top:14px;text-align:left}
.prof-row{display:flex;align-items:center;gap:12px;width:100%;padding:13px 14px;border-radius:16px;border:1px solid var(--k-line);background:var(--k-pan);color:var(--k-ink);font-weight:900;font-size:14px;cursor:pointer;text-align:left}
.prof-row .pi{font-size:20px;width:26px;text-align:center}
.prof-row .pt{flex:1}
.prof-row .pc{opacity:.5;font-size:18px;transition:transform .2s}
.prof-row.open .pc{transform:rotate(90deg)}
.prof-sw{width:42px;height:24px;border-radius:99px;background:#9aa4b2;position:relative;transition:.2s}
.prof-sw::after{content:"";position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#ffffff;transition:.2s}
body.dark .prof-sw{background:var(--k-acc)}body.dark .prof-sw::after{left:21px}
.prof-sec{display:none;margin-top:2px}.prof-sec.open{display:block}
.prof-sec .promo-card{margin:0}

/* ---------- ВЫВОД ---------- */
.wd-note{margin:10px 0;padding:12px;border-radius:14px;background:var(--k-tile);border:1px solid var(--k-line);font-size:12px;font-weight:800;line-height:1.5;color:var(--k-ink)}
.wd-bal{font-size:22px;font-weight:950;text-align:center;margin:8px 0}

/* ---------- АПГРЕЙД (как в видео) ---------- */
.u2{padding:10px 12px 90px;color:var(--k-ink);max-width:760px;margin:0 auto}
.u2-title{font-size:20px;font-weight:950;letter-spacing:.04em;text-transform:uppercase;margin:4px 2px 10px}
.u2-stage{display:grid;grid-template-columns:1fr minmax(120px,170px) 1fr;gap:8px;align-items:center;padding:12px;border-radius:22px;background:var(--k-pan);border:1px solid var(--k-line)}
.u2-side{min-height:150px;border-radius:16px;background:var(--k-tile);border:1px solid var(--k-line);padding:8px 6px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:4px}
.u2-lab{font-size:9px;font-weight:900;letter-spacing:.12em;color:var(--k-mut)}
.u2-ic{width:64px;height:64px;display:flex;align-items:center;justify-content:center}
.u2-ic img,.u2-ic svg{max-width:100%;max-height:100%;object-fit:contain}
.u2-nm{font-size:11px;font-weight:900;line-height:1.15}
.u2-pr{font-size:14px;font-weight:950;color:#1b74da}
.u2-empty{font-size:11px;color:var(--k-mut);font-weight:800;padding:6px}
.u2-bet{display:flex;align-items:center;gap:4px;margin-top:2px}
.u2-bet button{width:24px;height:24px;border-radius:8px;border:1px solid var(--k-line);background:var(--k-pan);color:var(--k-ink);font-weight:900;cursor:pointer}
.u2-bet input{width:64px;text-align:center;font-weight:900;border-radius:8px;padding:4px 2px;font-size:13px;background:var(--k-pan);color:var(--k-ink);border:1px solid var(--k-line)}
.u2-ringwrap{position:relative;width:100%;aspect-ratio:1;max-width:170px;margin:auto}
.u2-ringwrap svg{width:100%;height:100%;display:block}
.u2-track{stroke:var(--k-ring)}
.u2-arc{stroke:#1b74da;transition:stroke .3s,stroke-dasharray .35s}
.u2-ringwrap.won .u2-arc{stroke:var(--k-ok)}.u2-ringwrap.lost .u2-arc{stroke:var(--k-bad)}
.u2-rotor{position:absolute;inset:0;transform:rotate(0deg)}
.u2-rotor i{position:absolute;left:50%;top:-1px;width:0;height:0;margin-left:-6px;border-left:6px solid transparent;border-right:6px solid transparent;border-top:11px solid #ffffff;filter:drop-shadow(0 0 3px rgba(0,0,0,.5))}
body:not(.dark) .u2-rotor i{border-top-color:#171b24}
.u2-center{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;text-align:center}
.u2-pct{font-size:24px;font-weight:950;line-height:1}
.u2-cap{font-size:8px;font-weight:900;letter-spacing:.1em;color:var(--k-mut);margin-top:3px}
.u2-ringwrap.won .u2-pct{color:var(--k-ok)}.u2-ringwrap.lost .u2-pct{color:var(--k-bad)}
.u2-mults{display:grid;grid-template-columns:repeat(5,1fr);margin:12px auto 8px;border-radius:14px;border:1px solid var(--k-line);background:var(--k-pan);overflow:hidden}
.u2-mults button{padding:11px 0;border:0;background:transparent;color:var(--k-mut);font-weight:900;font-size:13px;cursor:pointer}
.u2-mults button.on{background:var(--k-acc);color:#ffffff}
.u2-go{width:100%;padding:14px;border-radius:14px;border:1px solid var(--k-line);background:var(--k-acc);color:#ffffff;font-weight:950;font-size:15px;cursor:pointer}
.u2-go:disabled{background:var(--k-pan);color:var(--k-mut);cursor:default}
.u2-msg{min-height:18px;text-align:center;font-size:12px;font-weight:900;margin:8px 0;color:var(--k-mut)}
.u2-msg.ok{color:var(--k-ok)}.u2-msg.bad{color:var(--k-bad)}
.u2-cols{display:grid;grid-template-columns:1fr;gap:14px;margin-top:8px}
@media(min-width:680px){.u2-cols{grid-template-columns:1fr 1fr}}
.u2-ch{display:flex;align-items:center;gap:6px;margin-bottom:8px}
.u2-ch h3{margin:0;font-size:14px;font-weight:950;flex:1}
.u2-ch button{border:1px solid var(--k-line);background:var(--k-pan);color:var(--k-mut);border-radius:10px;padding:6px 8px;font-size:11px;font-weight:900;cursor:pointer}
.u2-ch input{width:84px;border-radius:10px;padding:6px 8px;font-size:11px;background:var(--k-pan);color:var(--k-ink);border:1px solid var(--k-line)}
.u2-list{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-height:300px;overflow:auto;padding:2px}
.u2-t{border-radius:14px;border:1px solid var(--k-line);background:var(--k-tile);padding:8px 4px;text-align:center;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px;color:var(--k-ink)}
.u2-t .u2-ic{width:46px;height:46px}
.u2-t.sel{border-color:var(--k-acc);box-shadow:0 0 0 1px var(--k-acc) inset}
.u2-t .u2-nm{font-size:10px}.u2-t .u2-pr{font-size:12px}
.u2-spin .u2-t{pointer-events:none}

/* ---------- КЕЙСЫ (вертикальные барабаны) ---------- */
#cs-detail{padding-bottom:20px}
.cs3-top{display:flex;align-items:center;gap:8px;margin-bottom:8px}
.cs3-top .case-back{width:38px;height:38px;padding:0;border-radius:12px;font-size:18px;display:flex;align-items:center;justify-content:center;background:var(--k-pan)!important;color:var(--k-ink)!important;border:1px solid var(--k-line)!important;margin:0!important}
.cs3-top #cs-title{flex:1;text-align:center;font-weight:950;font-size:16px;color:var(--k-ink)}
.cs3-top #cs-title small{display:block;font-size:11px;color:var(--k-mut);font-weight:800}
#cs-turbo{width:44px;height:38px;border-radius:12px;border:1px solid var(--k-line);background:var(--k-pan);color:var(--k-ink);font-size:16px;cursor:pointer;padding:0}
#cs-turbo.active{background:var(--k-acc);color:#ffffff}
.cs3-stage{position:relative;height:300px;border-radius:20px;background:var(--k-pan);border:1px solid var(--k-line);overflow:hidden}
.cs3-cols{position:absolute;inset:0;display:flex;gap:6px;padding:0 6px}
.cs3-col{flex:1;min-width:0;position:relative;overflow:hidden;-webkit-mask-image:linear-gradient(transparent,#000000 14%,#000000 86%,transparent);mask-image:linear-gradient(transparent,#000000 14%,#000000 86%,transparent)}
.cs3-track{position:absolute;left:0;right:0;top:0;will-change:transform}
.cs3-col.idle .cs3-track{animation:cs3drift 40s linear infinite}
@keyframes cs3drift{from{transform:translateY(0)}to{transform:translateY(var(--per,-800px))}}
.cs3-line{position:absolute;left:0;right:0;top:50%;height:2px;margin-top:-1px;background:#2f80ff;box-shadow:0 0 10px #2f80ff;z-index:5;pointer-events:none}
.cs3-line::before,.cs3-line::after{content:"";position:absolute;top:-6px;border:7px solid transparent}
.cs3-line::before{left:0;border-left-color:#ffffff;border-left-width:9px}
.cs3-line::after{right:0;border-right-color:#ffffff;border-right-width:9px}
.cs3-it{height:92px;margin-bottom:8px;border-radius:16px;background:var(--k-tile);border:1px solid var(--k-line);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;color:var(--k-ink);box-sizing:border-box;overflow:hidden}
.cs3-it .ic{width:46px;height:46px;display:flex;align-items:center;justify-content:center}
.cs3-it .ic img,.cs3-it .ic svg{max-width:100%;max-height:100%;object-fit:contain}
.cs3-it b{font-size:11px;font-weight:950;color:#1b74da}
.cs3-it.win{border-color:#2f80ff;box-shadow:0 0 14px rgba(47,128,255,.6)}
.cs3-ctrl{display:grid;grid-template-columns:1.1fr 1fr;gap:8px;margin:10px 0}
#cs-open{height:100%;min-height:78px;font-size:15px;border-radius:16px!important}
.cs3-side{border-radius:16px;border:1px solid var(--k-line);background:var(--k-pan);padding:8px;display:flex;flex-direction:column;gap:8px}
.cs3-mode{display:grid;grid-template-columns:1fr 1fr;border-radius:10px;overflow:hidden;border:1px solid var(--k-line)}
.cs3-mode button{border:0;background:transparent;color:var(--k-mut);font-weight:900;font-size:12px;padding:8px 0;cursor:pointer}
.cs3-mode button.on{background:var(--k-acc);color:#ffffff}
.cs3-side .cs-qty,#cs-qty{display:grid;grid-template-columns:repeat(5,1fr);gap:4px}
#cs-qty button{border:1px solid var(--k-line);background:var(--k-tile);color:var(--k-mut);border-radius:9px;padding:7px 0;font-weight:900;font-size:12px;cursor:pointer}
#cs-qty button.active{background:var(--k-acc);color:#ffffff;border-color:var(--k-acc)}
.cs3-sub{text-align:center;font-size:11px;font-weight:900;letter-spacing:.1em;color:var(--k-mut);margin:14px 0 8px;text-transform:uppercase}
.cs3-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.cs3-p{position:relative;border-radius:16px;border:1px solid var(--k-line);background:var(--k-pan);padding:10px 4px 8px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:3px;color:var(--k-ink)}
.cs3-p .ic{width:54px;height:54px;display:flex;align-items:center;justify-content:center}
.cs3-p .ic img,.cs3-p .ic svg{max-width:100%;max-height:100%;object-fit:contain}
.cs3-p .nm{font-size:10px;font-weight:800;color:var(--k-mut)}
.cs3-p b{font-size:13px;font-weight:950}
.cs3-p em{position:absolute;top:6px;right:7px;font-style:normal;font-size:9px;font-weight:900;color:var(--k-mut)}
#cs-msg{text-align:center;min-height:16px;font-size:12px;font-weight:900;color:var(--k-bad)}
.cs-tile{background:var(--k-tile)!important;border:1px solid var(--k-line)!important;color:var(--k-ink)!important}
.cs-tile b{color:#1b74da!important}
.cs-tile svg{width:46px;height:46px}

html body.dark .top-profile{background:#161c25!important;border:1px solid var(--k-line)!important;box-shadow:none!important}
html body.dark .top-profile .top-username{color:#e8ebf0!important}
html body.dark .u2-bet input,html body.dark .u2-ch input{background:var(--k-pan)!important;color:var(--k-ink)!important;border:1px solid var(--k-line)!important}
html body.dark .top-withdraw{background:#161c25!important;color:#e8ebf0!important}
.u2-title{display:none}
html body.dark nav#main-nav button.active{background:rgba(47,128,255,.16)!important;border-radius:14px!important}

</style>
<script id="tucha-v28-js">
/* ===== TUCHA v28 ===== */
(function(){
"use strict";
var G=window;
function q(id){return document.getElementById(id);}
function fx(v){return money(v);}
function esc2(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}

/* ---------- ТЕМА ---------- */
function setTheme(t){
  var dark=false;
  document.body.classList.toggle("dark",dark);
  document.documentElement.classList.toggle("dark",dark);
  try{localStorage.setItem("tucha_theme",dark?"dark":"light");}catch(e){}
  try{var c=dark?"#0d1117":"#fffde2";G.Telegram&&Telegram.WebApp&&(Telegram.WebApp.setHeaderColor&&Telegram.WebApp.setHeaderColor(c),Telegram.WebApp.setBackgroundColor&&Telegram.WebApp.setBackgroundColor(dark?"#0b0e13":"#ffffff"));}catch(e){}
}
G.toggleTheme=function(){setTheme(document.body.classList.contains("dark")?"light":"dark");haptic("light");};
var saved=null;try{saved=localStorage.getItem("tucha_theme");}catch(e){}
setTheme("light");

/* ---------- ИКОНКИ ДОЛЛАРОВ ---------- */
G.csIcon=function(p){
  var v=Number(p&&p.value)||0;
  if(p&&p.type==="gift"&&p.img) return '<img src="'+esc2(p.img)+'" alt="'+esc2(p.name||"Подарок")+'">';
  var isCoin=v<=2.50;
  return '<img style="width:54px;height:54px;object-fit:contain;display:block" class="cs-currency-icon" src="'+(isCoin?"./coin.png":"./mone.png")+'" alt="'+(isCoin?"Монетка":"Деньги")+'">';
};
G.csTile=function(p){
  var lab=p.type==="gift"?"<i>"+esc2(displayGiftName(p.name,p.img))+"</i>":'<i>'+(Number(p.value)<=2.50?"Монетка":"Деньги")+'</i>';
  return '<div class="cs-tile">'+G.csIcon(p)+"<b>$"+fx(p.value)+"</b>"+lab+"</div>";
};

/* ---------- ВЫВОД ---------- */
G.openWithdraw=function(){
  var m=q("withdraw-modal");if(!m)return;
  var b=q("wd-bal");if(b)b.textContent="$"+fx(balance);
  m.classList.add("active");haptic();
};
G.closeWithdraw=function(){var m=q("withdraw-modal");if(m)m.classList.remove("active");};
G.wdContact=function(){
  var a=Number((q("wd-amount")||{}).value)||0;
  if(a<=0){q("wd-status").textContent="Укажи сумму вывода.";return;}
  if(a>balance+1e-9){q("wd-status").textContent="Сумма больше баланса.";return;}
  var txt="Хочу вывести $"+fx(a)+". Мой ID: "+userId+(userName?" (@"+userName+")":"");
  try{navigator.clipboard&&navigator.clipboard.writeText(txt);}catch(e){}
  q("wd-status").textContent="Текст заявки скопирован. Отправь его в поддержку.";
  var url="https://t.me/tuchasupport_bot";
  try{if(G.Telegram&&Telegram.WebApp&&Telegram.WebApp.openTelegramLink)Telegram.WebApp.openTelegramLink(url);else window.open(url,"_blank");}catch(e){window.open(url,"_blank");}
};

/* ---------- ПРОФИЛЬ-МЕНЮ ---------- */
G.profToggle=function(id){
  var s=q("prof-sec-"+id),r=q("prof-row-"+id);if(!s)return;
  var open=!s.classList.contains("open");
  document.querySelectorAll(".prof-sec").forEach(function(x){x.classList.remove("open");});
  document.querySelectorAll(".prof-row[data-sec]").forEach(function(x){x.classList.remove("open");});
  if(open){s.classList.add("open");if(r)r.classList.add("open");setTimeout(function(){s.scrollIntoView({behavior:"smooth",block:"nearest"});},50);}
  haptic("light");
};
var _sw=G.switchTab;
G.switchTab=function(name){
  if(name==="promos"){_sw("profile");G.profToggle("promo");return;}
  _sw(name);
};
G.openPromoFromHub=function(){G.switchTab("profile");setTimeout(function(){var s=q("prof-sec-promo");if(s&&!s.classList.contains("open"))G.profToggle("promo");},30);};

/* ---------- АПГРЕЙД ---------- */
var RTP=92,MAXC=85,MINC=1,MAXWIN=500,MAXBET=100;
var CASH=[0.2,0.3,0.4,0.5,0.6,0.75,1,1.5,2,3,4,5,7.5,10,15,25,50,100,250,500];
var U={src:{t:"money"},bet:1,dst:null,busy:false,mySort:"asc",dstSort:"asc",myQ:"",dstQ:"",rot:0,mult:0};
function chanceOf(s,t){return(s>0&&t>s)?Math.floor(RTP*s/t*100)/100:0;}
function giftsOf(){return(Array.isArray(inventory)?inventory:[]).filter(function(x){return x&&x.id!=null&&Number(x.price)>0;});}
function srcVal(){
  if(U.src.t==="money")return Math.round((Number(U.bet)||0)*100)/100;
  var it=giftsOf().find(function(x){return String(x.id)===String(U.src.id);});
  if(!it){U.src={t:"money"};return Math.round((Number(U.bet)||0)*100)/100;}
  return Number(it.price)||0;
}
function srcItem(){
  if(U.src.t==="money")return{type:"cash",value:srcVal(),name:"Баланс"};
  var it=giftsOf().find(function(x){return String(x.id)===String(U.src.id);});
  return it?{type:"gift",value:Number(it.price),name:displayGiftName(it.name,it.img),img:it.img}:null;
}
function dstVal(){return U.dst?(U.dst.t==="cash"?U.dst.amount:U.dst.price):0;}
function dstItem(){
  if(!U.dst)return null;
  return U.dst.t==="cash"?{type:"cash",value:U.dst.amount,name:"Доллары"}:{type:"gift",value:U.dst.price,name:U.dst.name,img:U.dst.img};
}
function tgts(){
  var out=CASH.map(function(a){return{t:"cash",amount:a,name:"$"+fx(a)};});
  (G.UPGRADE_GIFTS||[]).forEach(function(g){out.push({t:"gift",name:g.name,price:g.price,img:g.img});});
  return out;
}
function sideHtml(it,isSrc){
  if(!it)return '<div class="u2-lab">'+(isSrc?"ИСХОДНЫЙ":"РЕЗУЛЬТАТ")+'</div><div class="u2-empty">'+(isSrc?"Выбери подарок или баланс":"Выбери цель справа")+'</div>';
  var h='<div class="u2-lab">'+(isSrc?"ИСХОДНЫЙ":"РЕЗУЛЬТАТ")+'</div><div class="u2-ic">'+G.csIcon(it)+'</div><div class="u2-nm">'+esc2(it.name)+'</div>';
  if(isSrc&&U.src.t==="money")h+='<div class="u2-bet"><button onclick="u2Bet(-1)">−</button><input id="u2-bet" type="number" min="0.01" step="0.01" value="'+fx(U.bet)+'" oninput="u2BetIn(this.value)"><button onclick="u2Bet(1)">+</button></div>';
  else h+='<div class="u2-pr">$'+fx(it.value)+'</div>';
  return h;
}
function tileHtml(it,sel,fn){
  return '<div class="u2-t'+(sel?" sel":"")+'" onclick="'+fn+'"><div class="u2-ic">'+G.csIcon(it)+'</div><div class="u2-nm">'+esc2(it.name)+'</div><div class="u2-pr">$'+fx(it.value)+'</div></div>';
}
function pctText(c){return(Math.round(c*10)/10).toFixed(1).replace(".",",")+"%";}
function u2ChanceTone(c){
  if(!(c>0))return "chance-green";
  return c<45 ? "chance-yellow" : "chance-green";
}
function paintRing(){
  var s=srcVal(),t=dstVal(),c=chanceOf(s,t),C=2*Math.PI*84,a=q("u2-arc"),ring=q("u2-ring");
  var safe=Math.max(0,Math.min(100,c));
  /* Цветная дуга остаётся неподвижной снизу и растёт пропорционально шансу. */
  if(a){
    a.setAttribute("stroke-dasharray",(C*safe/100)+" "+C);
    a.setAttribute("transform","rotate("+(90-safe*1.8)+" 100 100)");
  }
  if(ring){ring.classList.remove("chance-red","chance-yellow","chance-green");ring.classList.add(u2ChanceTone(c));}
  var p=q("u2-pct");if(p)p.textContent=c>0?pctText(c):"—";
  var cap=q("u2-cap");
  if(cap)cap.textContent=c>0?(c<45?"СРЕДНИЙ ШАНС":"ВЫСОКИЙ ШАНС"):"ВЫБЕРИ ЦЕЛЬ";
  return c;
}
function validate(){
  var s=srcVal(),t=dstVal();
  if(U.src.t==="money"){
    if(!(s>=0.01))return"Укажи ставку.";
    if(s>MAXBET)return"Максимальная ставка $"+MAXBET+".";
    if(s>balance+1e-9)return"Недостаточно средств.";
  }
  if(!U.dst)return"Выбери цель апгрейда.";
  if(!(t>s))return"Цель должна быть дороже исходного.";
  if(t>MAXWIN)return"Максимальный выигрыш $"+MAXWIN+".";
  var c=chanceOf(s,t);
  if(c<MINC)return"Шанс меньше "+MINC+"%. Выбери цель подешевле.";
  if(c>MAXC)return"Шанс больше "+MAXC+"%. Выбери цель подороже.";
  return"";
}
G.u2Render=function(){
  if(!q("u2"))return;
  q("u2-src").innerHTML=sideHtml(srcItem(),true);
  q("u2-dst").innerHTML=sideHtml(dstItem(),false);
  // мои подарки
  var my=giftsOf().map(function(x){return{id:x.id,type:"gift",value:Number(x.price),name:displayGiftName(x.name,x.img),img:x.img};});
  var Q=U.myQ.toLowerCase();if(Q)my=my.filter(function(x){return x.name.toLowerCase().indexOf(Q)>=0;});
  my.sort(function(a,b){return U.mySort==="asc"?a.value-b.value:b.value-a.value;});
  var h=tileHtml({type:"cash",value:balance,name:"Баланс"},U.src.t==="money","u2PickSrc(\'money\')");
  h+=my.map(function(x){return tileHtml(x,U.src.t==="gift"&&String(U.src.id)===String(x.id),"u2PickSrc(\'gift\',\'"+esc2(x.id)+"\')");}).join("");
  q("u2-my").innerHTML=h;
  // цели
  var s=srcVal(),list=tgts().filter(function(x){var v=x.t==="cash"?x.amount:x.price,c=chanceOf(s,v);return c>=MINC&&c<=MAXC&&v<=MAXWIN;});
  var Q2=U.dstQ.toLowerCase();if(Q2)list=list.filter(function(x){return x.name.toLowerCase().indexOf(Q2)>=0;});
  list.sort(function(a,b){var av=a.t==="cash"?a.amount:a.price,bv=b.t==="cash"?b.amount:b.price;return U.dstSort==="asc"?av-bv:bv-av;});
  q("u2-dst-list").innerHTML=list.length?list.map(function(x,i){
    var sel=U.dst&&U.dst.t===x.t&&(x.t==="cash"?U.dst.amount===x.amount:U.dst.name===x.name);
    var it=x.t==="cash"?{type:"cash",value:x.amount,name:"Доллары"}:{type:"gift",value:x.price,name:x.name,img:x.img};
    return tileHtml(it,sel,"u2PickDst("+JSON.stringify(x.t==="cash"?{t:"cash",amount:x.amount}:{t:"gift",name:x.name}).replace(/"/g,"&quot;")+")");
  }).join(""):'<div class="u2-empty" style="grid-column:1/-1">Нет подходящих целей — измени ставку или исходный подарок.</div>';
  document.querySelectorAll("#u2-mults button").forEach(function(b){b.classList.toggle("on",Number(b.dataset.x)===U.mult);});
  paintRing();
  var err=U.dst?validate():"";
  var go=q("u2-go");if(go)go.disabled=U.busy||!U.dst||!!err;
  var m=q("u2-msg");if(m&&!U.busy&&!U.keepMsg){m.className="u2-msg"+(err&&U.dst?" bad":"");m.textContent=U.dst?err:"Выбери исходный предмет и цель.";}
};
G.u2PickSrc=function(t,id){if(U.busy)return;U.src=t==="money"?{t:"money"}:{t:"gift",id:id};U.mult=0;U.keepMsg=false;resetRing();G.u2Render();haptic("light");};
G.u2PickDst=function(d){
  if(U.busy)return;
  if(d.t==="cash")U.dst={t:"cash",amount:d.amount};
  else{var g=(G.UPGRADE_GIFTS||[]).find(function(x){return x.name===d.name;});if(!g)return;U.dst={t:"gift",name:g.name,price:g.price,img:g.img};}
  U.mult=0;U.keepMsg=false;resetRing();G.u2Render();haptic("light");
};
G.u2Bet=function(dir){var step=U.bet>=10?1:(U.bet>=1?0.5:0.1);U.bet=Math.max(0.01,Math.min(MAXBET,Math.round((U.bet+dir*step)*100)/100));U.keepMsg=false;G.u2Render();};
G.u2BetIn=function(v){U.bet=Math.max(0,Math.min(MAXBET,Number(v)||0));U.keepMsg=false;var s=srcVal(),t=dstVal();paintRing();var go=q("u2-go"),err=U.dst?validate():"";if(go)go.disabled=U.busy||!U.dst||!!err;var m=q("u2-msg");if(m){m.className="u2-msg"+(err&&U.dst?" bad":"");m.textContent=U.dst?err:"";}};
G.u2Mult=function(x){
  if(U.busy)return;
  var s=srcVal();if(!(s>0))return;
  var want=s*x;U.mult=x;
  if(U.src.t==="money"){
    var a=Math.min(MAXWIN,Math.round(want*100)/100);U.dst={t:"cash",amount:a};
  }else{
    var best=null,bd=1e9;
    tgts().forEach(function(it){var v=it.t==="cash"?it.amount:it.price;if(v<=s)return;var c=chanceOf(s,v);if(c<MINC||c>MAXC)return;var d=Math.abs(v-want);if(d<bd){bd=d;best=it;}});
    if(!best){q("u2-msg").className="u2-msg bad";q("u2-msg").textContent="Для x"+x+" нет подходящей цели.";return;}
    U.dst=best.t==="cash"?{t:"cash",amount:best.amount}:{t:"gift",name:best.name,price:best.price,img:best.img};
  }
  U.keepMsg=false;resetRing();G.u2Render();haptic("light");
};
G.u2Sort=function(which){if(which==="my")U.mySort=U.mySort==="asc"?"desc":"asc";else U.dstSort=U.dstSort==="asc"?"desc":"asc";
  var b=q("u2-sort-"+which);if(b)b.textContent=(which==="my"?U.mySort:U.dstSort)==="asc"?"По росту ↑":"По убыв. ↓";G.u2Render();};
G.u2Search=function(which,v){if(which==="my")U.myQ=v||"";else U.dstQ=v||"";G.u2Render();};
function resetRing(){
  var r=q("u2-ring"),rot=q("u2-rotor");if(!r)return;
  r.classList.remove("won","lost");
  if(rot){rot.style.transition="none";rot.style.transform="rotate(0deg)";}
  paintRing();
}
function spinTo(c,win){
  return new Promise(function(res){
    var rotor=q("u2-rotor");if(!rotor){res();return;}
    /* Указатель обходит окружность, а цветная дуга с шансом остаётся снизу. */
    var half=Math.max(0,Math.min(100,c))*1.8;
    var end;
    if(win){
      end=180+(Math.random()*2-1)*Math.max(.5,half*.92);
    }else{
      var outside=360-Math.min(360,half*2);
      end=(180+half+Math.random()*Math.max(.1,outside))%360;
    }
    rotor.style.transition="none";
    rotor.style.transform="rotate(0deg)";
    void rotor.getBoundingClientRect();
    var total=360*4+end,ms=3400;
    rotor.style.transition="transform "+ms+"ms cubic-bezier(.12,.72,.18,1)";
    rotor.style.transform="rotate("+total+"deg)";
    var hv=setInterval(function(){haptic("light");},220);
    setTimeout(function(){clearInterval(hv);},ms*.86);
    setTimeout(res,ms+260);
  });
}
G.u2Go=async function(){
  if(U.busy)return;
  var err=validate(),m=q("u2-msg");
  if(err){m.className="u2-msg bad";m.textContent=err;return;}
  if(!isDBConnected()){m.className="u2-msg bad";m.textContent="Нет связи с сервером.";return;}
  var s=srcVal(),d=U.dst,wasMoney=U.src.t==="money";
  U.busy=true;U.keepMsg=true;resetRing();q("u2").classList.add("u2-spin");q("u2-go").disabled=true;m.className="u2-msg";m.textContent="Крутим…";haptic("medium");
  try{
    var payload={action:"upgrade_play",mode:"target",request_id:"up_"+Date.now()+"_"+Math.random().toString(36).slice(2,10),src:wasMoney?"money":"gift",bet:s,gift_id:wasMoney?"":String(U.src.id),target_type:d.t,target_amount:d.t==="cash"?d.amount:0,target_name:d.t==="gift"?d.name:""};
    var r=await apiPost(payload);
    if(r.status!=="success")throw new Error(r.message||"Не удалось сыграть.");
    var c=Number(r.chance)||chanceOf(s,dstVal());
    var a=q("u2-arc"),C=2*Math.PI*84,cc=Math.max(0,Math.min(100,c));if(a){a.setAttribute("stroke-dasharray",(C*cc/100)+" "+C);a.setAttribute("transform","rotate("+(90-cc*1.8)+" 100 100)");}
    q("u2-pct").textContent=pctText(c);
    q("u2-cap").textContent=c<=10?"НИЗКИЙ ШАНС":(u2ChanceTone(c)==="chance-yellow"?"СРЕДНИЙ ШАНС":"ВЫСОКИЙ ШАНС");
    await spinTo(c,!!r.win);
    q("u2-ring").classList.add(r.win?"won":"lost");
    q("u2-pct").textContent=r.win?"Успех":"Провал";q("u2-cap").textContent=r.win?"ТЫ ПОЛУЧИЛ":"ПОПРОБУЙ ЕЩЁ";
    balance=Number(r.balance);if(!Number.isFinite(balance))balance=0;
    try{inventory=JSON.parse(r.inventory||"[]");}catch(e){}
    inventoryVersion=Number(r.inventory_version)||inventoryVersion;
    if(wasMoney){playerTurnover+=s;try{renderGameLevels();}catch(e){}}else U.src={t:"money"};
    updateBalanceUI();try{saveLocal();}catch(e){}
    try{renderInventory();}catch(e){}
    m.className="u2-msg "+(r.win?"ok":"bad");
    m.textContent=r.win?("Победа! "+(d.t==="cash"?"+$"+fx(d.amount):d.name+" — в инвентаре")):"Не повезло. Предмет сгорел.";
    r.win?notify("success"):notify("error");
  }catch(e){
    m.className="u2-msg bad";m.textContent=String(e.message||e);notify("error");U.keepMsg=true;
  }finally{
    U.busy=false;q("u2").classList.remove("u2-spin");
    setTimeout(function(){U.keepMsg=false;},50);
    G.u2Render();
  }
};
var _ri=G.renderInventory;
G.renderInventory=function(){_ri.apply(this,arguments);try{if(!U.busy)G.u2Render();}catch(e){}};
var _og=G.openGameScreen;
G.openGameScreen=function(id){_og.apply(this,arguments);if(id==="upgrade"){if(U.bet>balance)U.bet=Math.max(0.01,Math.min(1,balance));U.keepMsg=false;resetRing();G.u2Render();}};

/* ---------- КЕЙСЫ: вертикальные барабаны ---------- */
var CS_H=92,CS_GAP=8,CS_STEP=CS_H+CS_GAP,STAGE_H=300,csDemo=false;
function colItem(p){return '<div class="cs3-it"><div class="ic">'+G.csIcon(p)+'</div><b>$'+fx(p.value)+'</b></div>';}
function pickW(c){var tot=c.prizes.reduce(function(s,p){return s+(Number(p.chance)||0);},0),r=Math.random()*tot;for(var i=0;i<c.prizes.length;i++){r-=(Number(c.prizes[i].chance)||0);if(r<=0)return c.prizes[i];}return c.prizes[c.prizes.length-1];}
function qtyShow(){return csQtyList.filter(function(n){return n<=5;});}
G.csReelStop=function(){};
var HW=96,HGAP=8,HSTEP=HW+HGAP;
function hItem(p){return '<div class="cs3-hit"><div class="ic">'+G.csIcon(p)+'</div><b>$'+fx(p.value)+'</b></div>';}
function hFrame(inner){return '<div class="cs3-hreel"><div class="cs3-htrack idle" id="cs-htrack">'+inner+'</div><i class="cs3-ptr t"></i><i class="cs3-ptr b"></i></div>';}
G.csReelIdle=function(){
  if(!csCur)return;
  var cols=q("cs-cols");if(!cols)return;
  var stage=cols.parentNode,sorted=csCur.prizes.slice().sort(function(a,b){return a.value-b.value;});
  if(csQty===1){
    stage.classList.add("hmode");
    var items=[];for(var r=0;r<8;r++)items=items.concat(sorted);
    cols.innerHTML=hFrame(items.map(hItem).join(""));
    var tr=q("cs-htrack");if(tr)tr.style.setProperty("--per",(-(sorted.length*4*HSTEP))+"px");
    return;
  }
  stage.classList.remove("hmode");
  var n=csQty,html="";
  for(var k=0;k<n;k++){
    var items2=[];for(var r2=0;r2<4;r2++){var arr=sorted.slice();if(k%2)arr.reverse();items2=items2.concat(arr);}
    var per=-(sorted.length*CS_STEP*2);
    html+='<div class="cs3-col idle"><div class="cs3-track" style="--per:'+per+'px;animation-delay:'+(-k*3)+'s">'+items2.concat(items2).map(colItem).join("")+'</div></div>';
  }
  cols.innerHTML=html;
};
function animateH(winP,c,ms){
  return new Promise(function(res){
    var track=q("cs-htrack");if(!track){res();return;}
    var stageW=track.parentNode.clientWidth||340,N=52,W=40,items=[];
    track.classList.remove("idle");track.style.animation="none";track.style.transform="translateX(0)";
    for(var i=0;i<N;i++)items.push(i===W?winP:pickW(c));
    track.innerHTML=items.map(hItem).join("");
    var target=W*HSTEP+HW/2-stageW/2+(Math.random()-.5)*HW*.6;
    var t0=performance.now();
    (function step(now){
      var k=Math.min(1,(now-t0)/ms),e=1-Math.pow(1-k,4);
      track.style.transform="translateX("+(-target*e)+"px)";
      if(k<1)requestAnimationFrame(step);
      else{var w=track.children[W];if(w)w.classList.add("win");setTimeout(res,450);}
    })(performance.now());
  });
}
G.csTile=G.csTile;
G.csPrizeCell=function(p){
  var ch=Number.isFinite(Number(p.chance))?'<em>'+(Number(p.chance)<1?Number(p.chance).toFixed(2):Number(p.chance).toFixed(1).replace(/\.0$/,""))+"%</em>":"";
  return '<div class="cs3-p">'+ch+'<div class="ic">'+G.csIcon(p)+'</div><b>$'+fx(p.value)+'</b>'+(p.type==="gift"?'<span class="nm">'+esc2(displayGiftName(p.name,p.img))+"</span>":"")+"</div>";
};
G.csRenderDetail=function(){
  var c=csCur;if(!c)return;
  var sorted=c.prizes.slice().sort(function(a,b){return b.value-a.value;});
  q("cs-title").innerHTML=esc2(c.name)+"<small>$"+fx(c.price)+"</small>";
  q("cs-prizes").innerHTML=sorted.map(G.csPrizeCell).join("");
  q("cs-qty").innerHTML=qtyShow().map(function(n){return '<button class="'+(n===csQty?"active":"")+'" onclick="csSetQty('+n+')">x'+n+"</button>";}).join("");
  q("cs-turbo").classList.toggle("active",csTurbo);
  q("cs-mode-real").classList.toggle("on",!csDemo);q("cs-mode-demo").classList.toggle("on",csDemo);
  q("cs-open").textContent=csDemo?"Открыть (демо)":"Открыть · $"+fx(c.price*csQty);
};
G.csSetQty=function(n){if(csBusy)return;csQty=n;G.csRenderDetail();G.csReelIdle();haptic();};
G.csSetMode=function(demo){if(csBusy)return;csDemo=!!demo;G.csRenderDetail();haptic();};
G.csOpenDetail=function(id){
  csCur=csCases.find(function(c){return c.id===id;});if(!csCur)return;
  if(qtyShow().indexOf(csQty)<0)csQty=1;csQty=1;
  q("cs-msg").textContent="";q("cs-list").style.display="none";q("cs-detail").style.display="block";
  G.csRenderDetail();G.csReelIdle();haptic();
};
G.csBack=function(){if(csBusy)return;q("cs-detail").style.display="none";q("cs-list").style.display="block";haptic();};
function animateCol(col,winP,c,ms,delay){
  return new Promise(function(res){
    var track=col.querySelector(".cs3-track");col.classList.remove("idle");track.style.animation="none";track.style.transform="translateY(0)";
    var N=44,W=36,items=[];
    for(var i=0;i<N;i++)items.push(i===W?winP:pickW(c));
    track.innerHTML=items.map(colItem).join("");
    var target=W*CS_STEP+CS_H/2-STAGE_H/2+(Math.random()-.5)*CS_H*.5;
    var t0=performance.now()+delay;
    (function step(now){
      if(now<t0){requestAnimationFrame(step);return;}
      var k=Math.min(1,(now-t0)/ms),e=1-Math.pow(1-k,4);
      track.style.transform="translateY("+(-target*e)+"px)";
      if(k<1)requestAnimationFrame(step);
      else{var w=track.children[W];if(w)w.classList.add("win");setTimeout(res,250);}
    })(performance.now());
  });
}
G.csOpen=async function(){
  if(csBusy||!csCur)return;
  var c=csCur,cost=Math.round(c.price*csQty*100)/100,msg=q("cs-msg");msg.textContent="";
  if(!csDemo){
    if(!isDBConnected()){msg.textContent="Нет связи с сервером.";return;}
    if(balance+1e-9<cost){msg.textContent="Недостаточно средств. Пополни баланс.";notify("error");return;}
  }
  csBusy=true;q("cs-open").disabled=true;q("cs-open").textContent="Открываем…";haptic("medium");
  try{
    var res,d=null;
    if(csDemo){
      // Демо не затрагивает баланс и инвентарь. Для тренировочного режима чаще показываем призы.
      res=[];
      for(var i=0;i<csQty;i++){
        var demoWeights=c.prizes.map(function(p){var v=Number(p.value)||0;var boost=(p.type==="gift"?2.8:(v>=c.price?2.1:1.25));return Math.max(.01,(Number(p.chance)||1)*boost);});
        var total=demoWeights.reduce(function(a,b){return a+b;},0),roll=Math.random()*total,pick=c.prizes[0];
        for(var j=0;j<c.prizes.length;j++){roll-=demoWeights[j];if(roll<=0){pick=c.prizes[j];break;}}
        res.push(pick);
      }
    }
    else{
      var reqId="cs_"+Date.now()+"_"+Math.random().toString(36).slice(2,10);
      d=await apiPost({action:"cases_open",case_id:c.id,qty:csQty,request_id:reqId});
      if(d.status!=="success")throw new Error(d.message||"Не удалось открыть кейс.");
      res=d.results;
    }
    var base=csTurbo?900:4200,st=csTurbo?110:380;
    if(res.length===1){
      if(!q("cs-htrack"))G.csReelIdle();
      await animateH(res[0],c,base+400);
    }else{
      var cols=Array.prototype.slice.call(document.querySelectorAll("#cs-cols .cs3-col"));
      if(cols.length!==res.length){G.csReelIdle();cols=Array.prototype.slice.call(document.querySelectorAll("#cs-cols .cs3-col"));}
      await Promise.all(cols.map(function(col,i){return animateCol(col,res[i],c,base+i*st*0.4,i*st*0.3);}));
    }
    if(d){
      balance=Number(d.balance);if(!Number.isFinite(balance))balance=0;
      try{inventory=JSON.parse(d.inventory||"[]");}catch(e){}
      inventoryVersion=Number(d.inventory_version)||inventoryVersion;
      renderInventory();updateBalanceUI();try{saveLocal();}catch(e){}
      playerTurnover+=Number(d.cost)||0;try{renderGameLevels();}catch(e){}
    }
    var total=res.reduce(function(s,p){return s+Number(p.value);},0);
    q("cs-modal-grid").className="cs-modal-grid"+(res.length===1?" one":"");
    q("cs-modal-grid").innerHTML=res.map(function(p,i){return G.csTile(p).replace('class="cs-tile"','class="cs-tile" style="animation-delay:'+(csTurbo?0:i*0.07)+'s"');}).join("");
    q("cs-modal-total").textContent=csDemo?("Демо: $"+fx(total)+" (не зачисляется)"):("Итого: $"+fx(total)+" (кейс стоил $"+fx(cost)+")");
    q("cs-modal").classList.add("active");notify("success");
  }catch(e){msg.textContent=String(e.message||e);notify("error");}
  finally{csBusy=false;q("cs-open").disabled=false;G.csRenderDetail();G.csReelIdle();}
};
G.csToggleTurbo=function(){if(csBusy)return;csTurbo=!csTurbo;G.csRenderDetail();haptic();};

csQtyList=[1,2,3,4,5];
/* ---------- старт ---------- */
setTimeout(function(){try{G.u2Render();}catch(e){}},300);
})();

</script>

<style id="tucha-v29-polish">
/* Спокойная графитовая тема: читаемые серые поверхности, без случайных белых блоков */
html body.dark{
  --k-pan:#20262f;--k-line:#343d49;--k-ink:#edf1f6;--k-mut:#a0aab8;
  --k-acc:#398cf5;--k-tile:#292f39;--k-ok:#35c98a;--k-bad:#ff6577;--k-ring:#3a424e;
  background:#171c23!important;color:#edf1f6!important;
}
html body.dark::before{display:none!important}
html body.dark #main-content,html body.dark .tab,html body.dark .game-screen,
html body.dark #screen-mines,html body.dark #screen-pvp,html body.dark #screen-crash,
html body.dark #screen-snake,html body.dark #screen-roulette,html body.dark #screen-upgrade,
html body.dark #screen-tower{background:#171c23!important;color:#edf1f6!important}
html body.dark header#main-header,html body.dark .game-top-bar{
  background:#1d232c!important;border-color:#343d49!important;box-shadow:none!important
}
html body.dark .panel,html body.dark .promo-card,html body.dark .cs3-stage,
html body.dark .u2-stage,html body.dark .u2-side,html body.dark .u2-mults,
html body.dark .roulette-stage,html body.dark .roulette-nav-tabs,
html body.dark .dice-result-wrapper,html body.dark .dice-info-box,
html body.dark .tower-container,html body.dark .grid,html body.dark .mx-wrap,
html body.dark .mx-sheet,html body.dark .mx-win-card{
  background:#20262f!important;border-color:#343d49!important;color:#edf1f6!important;box-shadow:none!important
}
html body.dark .mx-top,html body.dark .mx-sheet-wrap .mx-sheet,
html body.dark .mx-cell,html body.dark .mx-step,html body.dark .mx-ladder,
html body.dark .u2-t,html body.dark .cs3-p,html body.dark .cs-tile,
html body.dark .prof-row,html body.dark .inventory-item,html body.dark .game-card,
html body.dark .roulette-opt-btn,html body.dark .tower-row,html body.dark .tower-cell{
  background:#292f39!important;border-color:#3a4451!important;color:#edf1f6!important
}
html body.dark .mx-cell:not(.open){background:linear-gradient(145deg,#343c48,#252c36)!important;border-bottom-color:#151a21!important}
html body.dark .mx-cell.safe,html body.dark .mx-cell.open.safe{background:linear-gradient(145deg,#244d48,#1e3e3a)!important}
html body.dark .mx-cell.mine,html body.dark .mx-cell.open.mine{background:linear-gradient(145deg,#63313a,#243140)!important}
html body.dark .mx-hint,html body.dark .mx-info,html body.dark .mx-hist-h,
html body.dark .hub-label,html body.dark .cs-sub{color:#aab4c2!important}
html body.dark .games-header,html body.dark .u2-title,html body.dark .cs3-top #cs-title,
html body.dark .top-username,html body.dark .game-back-btn,html body.dark .mx-backbtn{color:#f0f3f7!important}
html body.dark input,html body.dark select,html body.dark textarea{
  background:#252c36!important;color:#f0f3f7!important;border-color:#414b59!important
}
html body.dark .deposit-sheet,html body.dark .cs-modal-box,html body.dark .withdraw-sheet,
html body.dark .admin-panel,html body.dark .modal-content{background:#20262f!important;color:#edf1f6!important;border-color:#343d49!important}
html body.dark .prof-actions .primary,html body.dark .prof-row{box-shadow:none!important}
html body.dark .balance,html body.dark .top-balance,html body.dark .top-profile,
html body.dark .top-withdraw{background:#292f39!important;color:#edf1f6!important;border-color:#3a4451!important}
html body.dark nav#main-nav{background:#1d232c!important;border-color:#343d49!important}
html body.dark nav#main-nav button{color:#9ba6b4!important}
html body.dark nav#main-nav button.active{color:#ffffff!important;background:#293b54!important}
html body.dark .roulette-opt-btn.selected:not(.red-opt):not(.black-opt):not(.green-opt){background:#394252!important;color:#ffffff!important}
html body.dark .dice-result-val,html body.dark .dice-info-value,html body.dark .tower-mult{color:#f0f3f7!important}
html body.dark .mx-win{background:rgba(5,8,12,.82)!important}
html body.dark .mx-bet-box,html body.dark .mx-size-box,html body.dark .mx-chips{background:#252c36!important;border-color:#3a4451!important;color:#edf1f6!important}
html body.dark .mx-chips button,html body.dark .mx-size-box button{background:#303946!important;color:#edf1f6!important;border-color:#465261!important}
html body.dark .mx-size-box button.on{background:#347fe0!important;color:white!important}
html body.dark .u2-rotor i{border-top-color:#f4f6f8!important}
/* Деньги и вывод доступны только из профиля; в шапке остаётся только индикатор баланса */
.hub-quick{display:none!important}
#main-header .top-withdraw{display:none!important}
#main-header .top-balance{pointer-events:none!important;cursor:default!important}
#main-header .top-balance .balance-plus{display:none!important}
/* Чуть плотнее и чище сетка подарков апгрейда */
.u2-list{grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
.u2-t{min-width:0;overflow:hidden}
@media(max-width:380px){.u2-stage{grid-template-columns:minmax(0,1fr) 112px minmax(0,1fr);gap:5px;padding:8px}.u2-side{min-height:132px}.u2-ringwrap{max-width:112px}.u2-ic{width:52px;height:52px}}
.mx-demo-switch{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin:0 0 12px;padding:5px;border-radius:13px;background:#eef1f5}
.mx-demo-switch button{border:0;border-radius:10px;padding:10px 6px;font-size:12px;font-weight:950;background:transparent;color:#687385}
.mx-demo-switch button.active{background:#398cf5;color:white;box-shadow:0 3px 10px #398cf533}
html body.dark .mx-demo-switch{background:#171d26}
html body.dark .mx-demo-switch button{color:#aab4c2}
html body.dark .mx-demo-switch button.active{background:#347fe0;color:#ffffff}
.mx-demo-note{font-size:11px;font-weight:800;text-align:center;color:#7e8998;margin:0 0 8px}
html body.dark .mx-demo-note{color:#aab4c2}
</style>

<script id="tucha-v29-js">
(function(){
"use strict";
var $=function(id){return document.getElementById(id);};
var oldSetTheme=window.toggleTheme;
window.toggleTheme=function(){
  var dark=document.body.classList.contains("dark");
  document.body.classList.toggle("dark",!dark);
  document.documentElement.classList.toggle("dark",!dark);
  try{localStorage.setItem("tucha_theme",dark?"light":"dark");}catch(e){}
  try{if(window.Telegram&&Telegram.WebApp){Telegram.WebApp.setHeaderColor&&Telegram.WebApp.setHeaderColor(dark?"#fffde2":"#1d232c");Telegram.WebApp.setBackgroundColor&&Telegram.WebApp.setBackgroundColor(dark?"#fffde2":"#171c23");}}catch(e){}
  if(typeof haptic==="function")haptic("light");
};
/* Убираем старые быстрые кнопки полностью, а кнопки пополнения/вывода оставляем в профиле. */
document.querySelectorAll(".hub-quick").forEach(function(x){x.remove();});
var hdr=document.getElementById("main-header");
if(hdr){
  var wd=hdr.querySelector(".top-withdraw");if(wd)wd.remove();
  var bal=hdr.querySelector(".top-balance");if(bal){bal.removeAttribute("onclick");bal.setAttribute("aria-label","Текущий баланс");}
document.querySelectorAll(".game-screen .balance.clickable,.game-screen .mx-bal").forEach(function(b){b.removeAttribute("onclick");b.style.pointerEvents="none";b.style.cursor="default";});
}
/* Демо-режим Мин: локальная тренировка без ставок, запросов к серверу и изменения баланса. */
var demo=false,demoMines=[];
function ensureDemoUI(){
  var sheet=$("mx-sheet"),title=sheet&&sheet.querySelector(".mx-sheet-t");
  if(!sheet||$("mx-demo-switch"))return;
  var sw=document.createElement("div");sw.id="mx-demo-switch";sw.className="mx-demo-switch";
  sw.innerHTML='<button type="button" data-mode="real" class="active">Реальная игра</button><button type="button" data-mode="demo">Демо</button>';
  var note=document.createElement("div");note.id="mx-demo-note";note.className="mx-demo-note";note.textContent="В демо-режиме баланс не меняется.";
  title.insertAdjacentElement("afterend",sw);sw.insertAdjacentElement("afterend",note);
  sw.addEventListener("click",function(e){var b=e.target.closest("button[data-mode]");if(!b)return;demo=b.dataset.mode==="demo";sw.querySelectorAll("button").forEach(function(x){x.classList.toggle("active",x===b);});if(demo){var sl=$("mx-slider");if(sl){sl.value=sl.min;mxSliderUi();}}note.textContent=demo?"Тренировка: виртуальные выигрыши, минимум мин для более высокого шанса. Деньги не начисляются.":"Реальная игра: ставка и выплаты обрабатываются сервером.";var start=$("mx-start");if(start)start.textContent=demo?"Начать демо":"Сделать ставку";});
}
ensureDemoUI();
var realStart=window.minesStart,realOpen=window.minesOpen,realCashout=window.minesCashout;
function shuffleMines(total,count){var a=Array.from({length:total},function(_,i){return i;});for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a.slice(0,count);}
function demoFinish(win){
  var g=minesGame,board=$("mx-board"),payout=win?Math.floor(g.bet*g.mult*100)/100:0;
  minesState="finished";board.classList.remove("mx-idle");board.classList.add(win?"mx-won":"mx-lose");
  minesRevealRest(demoMines);
  minesRecord(g.bet,win?g.mult:0,win?payout:0);
  minesRefreshUI();
  minesInfo(win?"ДЕМО-ВЫИГРЫШ +$"+money(payout)+" · x"+Number(g.mult).toFixed(2):"ДЕМО: ПОПАЛ В МИНУ",win?"win":"lose");
  if(win){mxCash();$("mx-win-amt").textContent="+$"+money(payout);$("mx-win-sub").textContent="Демо-раунд · виртуальный выигрыш";$("mx-win").classList.add("on");clearTimeout(minesWinTimer);minesWinTimer=setTimeout(minesCloseWin,3000);notify("success");}
  else{mxBoom();notify("error");}
  var start=$("mx-start");if(start)start.textContent="Начать демо";
}
window.minesStart=async function(){
  if(!demo){return realStart.apply(this,arguments);}
  if(minesBusy)return;
  var size=minesSize,S=MX_SIZES[size],bet=Math.round((Number($("mx-bet").value)||0.1)*100)/100,mines=Number($("mx-slider").value);
  if(!S||mines<S.min||mines>S.max)return alert("Проверь количество мин.");
  if(!(bet>=0.01))return alert("Введи сумму для демо-раунда.");
  minesBusy=true;$("mx-start").disabled=true;
  try{
    demoMines=shuffleMines(S.cells,mines);
    minesGame={bet:bet,mines:mines,size:size,cells:S.cells,opened:[],mult:1,ladder:minesLadderLocal(mines,size)};
    minesState="playing";minesPaint(true);minesCloseSheet();mxStartSnd();minesToast("Демо запущено","открывай сундуки без мин");
    var hint=document.querySelector("#screen-mines .mx-hint");if(hint)hint.textContent="ДЕМО: тренировка без списания и начисления денег";
  }finally{minesBusy=false;$("mx-start").disabled=false;}
};
window.minesOpen=async function(i){
  if(!demo){return realOpen.apply(this,arguments);}
  if(minesState!=="playing"||minesBusy||minesWait)return;
  var g=minesGame,c=mxCell(i);if(!g||!c||c.disabled||g.opened.indexOf(i)>=0)return;
  minesWait=true;c.classList.add("pending");$("mx-board").classList.add("mx-wait");
  await new Promise(function(r){setTimeout(r,120);});
  c.classList.remove("pending");minesWait=false;
  if(demoMines.indexOf(i)>=0){minesFlip(i,"mine");demoFinish(false);return;}
  g.opened.push(i);g.mult=g.ladder[g.opened.length-1]||g.mult;minesFlip(i,"safe",{glow:true});mxGem(g.opened.length);
  if(g.opened.length>=g.cells-g.mines){demoFinish(true);return;}
  minesRefreshUI();minesInfo("ДЕМО · множитель x"+g.mult.toFixed(2),"");
};
window.minesCashout=async function(){
  if(!demo){return realCashout.apply(this,arguments);}
  if(minesBusy||minesWait||minesState!=="playing"||!minesGame.opened.length)return;
  demoFinish(true);
};
var oldSheet=window.minesOpenSheet;
window.minesOpenSheet=function(){if(minesState==="playing")return;ensureDemoUI();var sw=$("mx-demo-switch");if(sw)sw.querySelectorAll("button").forEach(function(b){b.classList.toggle("active",(b.dataset.mode==="demo")===demo);});var st=$("mx-start");if(st)st.textContent=demo?"Начать демо":"Сделать ставку";return oldSheet.apply(this,arguments);};
window.minesMainBtn=function(){if(minesBusy||minesWait)return;if(minesState==="playing")window.minesCashout();else window.minesOpenSheet();};
})();
</script>



<style id="tucha-upgrade-video-wheel-v36">
/* Апгрейд: внешний указатель вращается по окружности, шанс-дуга закреплена снизу. */
#screen-upgrade #u2 .u2-rotor{
  position:absolute!important;inset:0!important;
  transform-origin:50% 50%!important;
  pointer-events:none!important;z-index:3!important;
}
#screen-upgrade #u2 .u2-rotor i{
  position:absolute!important;left:50%!important;top:-1px!important;
  width:0!important;height:0!important;margin-left:-6px!important;
  border-left:6px solid transparent!important;
  border-right:6px solid transparent!important;
  border-top:11px solid #f7f8fb!important;
  filter:drop-shadow(0 1px 4px rgba(0,0,0,.8))!important;
}
#screen-upgrade #u2 #u2-arc-rotor{
  transform:none!important;
}
#screen-upgrade #u2 .u2-center{z-index:2!important}
#screen-upgrade #u2 #u2-arc{transition:stroke .25s ease,filter .25s ease}
#screen-upgrade #u2 #u2-ring.chance-red #u2-arc{stroke:#ff244d!important;filter:drop-shadow(0 0 7px rgba(255,36,77,.55))}
#screen-upgrade #u2 #u2-ring.chance-yellow #u2-arc{stroke:#2f84e5!important;filter:drop-shadow(0 0 7px rgba(47,132,229,.55))}
#screen-upgrade #u2 #u2-ring.chance-green #u2-arc{stroke:#22d879!important;filter:drop-shadow(0 0 7px rgba(34,216,121,.55))}
#screen-upgrade #u2 #u2-ring.chance-red{--u2-glow:rgba(255,36,77,.28)!important}
#screen-upgrade #u2 #u2-ring.chance-yellow{--u2-glow:rgba(47,132,229,.28)!important}
#screen-upgrade #u2 #u2-ring.chance-green{--u2-glow:rgba(34,216,121,.25)!important}
</style>


<style id="tucha-v30-dark-fix">
/* V30: единая графитовая палитра без белых карточек в тёмной теме */
html body.dark{
  background:#171c23!important;color:#eef2f7!important;
  --k-pan:#222a34;--k-line:#3a4654;--k-ink:#eef2f7;--k-mut:#aab5c3;
  --k-tile:#2b3440;--k-acc:#398cf5;--k-ok:#31c987;--k-bad:#ff687b;
}
html body.dark .tab,html body.dark .tab .panel,html body.dark #tab-profile .panel,
html body.dark #tab-games .panel,html body.dark #tab-cases .panel,
html body.dark #tab-inventory .panel,html body.dark #tab-wheel .panel,
html body.dark #tab-profile,html body.dark #main-content{
  background:#1b222b!important;color:#eef2f7!important;border-color:#394451!important;
}
html body.dark #tab-profile .panel{
  background:linear-gradient(145deg,#252e39,#202832)!important;
  border:1px solid #3a4654!important;box-shadow:0 10px 28px rgba(0,0,0,.22)!important;
}
html body.dark #tab-profile h2,html body.dark #username,
html body.dark #tab-profile .panel *{color:inherit}
html body.dark #tab-profile #username{color:#f4f6fa!important}
html body.dark .tab .panel [style*="background:#fff"],
html body.dark .tab .panel [style*="background: #fff"],
html body.dark .tab .panel [style*="background:white"],
html body.dark .game-screen [style*="background:#fff"],
html body.dark .game-screen [style*="background: #fff"],
html body.dark .game-screen [style*="background:white"]{
  background:#2a333e!important;color:#eef2f7!important;border-color:#414d5b!important;
}
html body.dark .tab button:not(.primary):not(.active):not(.on),
html body.dark .game-screen button:not(.primary):not(.active):not(.on):not(.mx-cell){
  color:#e5eaf0!important;border-color:#465261!important;
}
html body.dark .tab input,html body.dark .tab select,html body.dark .tab textarea,
html body.dark .game-screen input,html body.dark .game-screen select,html body.dark .game-screen textarea{
  background:#252e39!important;color:#f1f4f8!important;border-color:#465261!important;
}
html body.dark .tab input::placeholder,html body.dark .game-screen input::placeholder{color:#9ca8b7!important}
html body.dark .game-top-bar,html body.dark .game-screen .panel,
html body.dark .game-screen .card,html body.dark .game-screen .sheet,
html body.dark .game-screen .modal-content{
  background:#202832!important;color:#eef2f7!important;border-color:#3a4654!important;
}
/* Профиль: баланс, имя и строки меню читаются на сером фоне */
html body.dark #tab-profile .balance,
html body.dark #tab-profile .prof-row,
html body.dark #tab-profile .prof-menu,
html body.dark #tab-profile .prof-actions{color:#eef2f7!important}
html body.dark #tab-profile .prof-row{background:#2a333e!important;border-color:#414d5b!important}
html body.dark #tab-profile .prof-row .pt{color:#edf2f7!important}
html body.dark #tab-profile .prof-row .pc{color:#aab5c3!important}
html body.dark #tab-profile .prof-actions .primary.green{background:linear-gradient(135deg,#20b96a,#159653)!important;color:#ffffff!important}
html body.dark #tab-profile .prof-actions .primary:not(.green){background:linear-gradient(135deg,#3b8be6,#1b78e2)!important;color:#222222!important}
/* Колесо и игровые экраны */
html body.dark .fw-stage,html body.dark .fw-result,html body.dark .fw-prizes,
html body.dark .fw-prize,html body.dark .roulette-stage,html body.dark .roulette-wheel-wrap{
  background:#252e39!important;border-color:#3d4957!important;color:#eef2f7!important;
}
html body.dark .fw-prizes>*,html body.dark .fw-result>*{color:#eef2f7!important}
html body.dark .fw-pointer{filter:drop-shadow(0 2px 4px rgba(0,0,0,.5))}
/* Апгрейд: ровные карточки источника/цели, баланс и подарки в одной системе */
html body.dark #u2 .u2-stage{background:linear-gradient(145deg,#222a34,#1e252e)!important;border-color:#3d4855!important}
html body.dark #u2 .u2-side{background:#2b3440!important;border-color:#465261!important;color:#f0f3f7!important}
html body.dark #u2 .u2-side .u2-lab{color:#aab5c3!important}
html body.dark #u2 .u2-side .u2-nm{color:#edf2f7!important}
html body.dark #u2 .u2-side .u2-pr{color:#60a1eb!important}
html body.dark #u2 .u2-bet button{background:#354150!important;color:#f2f5f8!important;border-color:#536171!important}
html body.dark #u2 .u2-bet input{background:#202832!important;color:#ffffff!important;border-color:#536171!important}
html body.dark #u2 .u2-mults{background:#252e39!important;border-color:#3d4957!important}
html body.dark #u2 .u2-mults button{color:#bdc7d3!important}
html body.dark #u2 .u2-mults button.active,html body.dark #u2 .u2-mults button.on{background:#347fe0!important;color:#ffffff!important}
html body.dark #u2 .u2-go{background:linear-gradient(135deg,#398cf5,#246bd0)!important;color:#ffffff!important}
html body.dark #u2 .u2-ch h3{color:#edf2f7!important}
html body.dark #u2 .u2-ch button{background:#29333e!important;color:#dbe3ec!important;border-color:#465261!important}
html body.dark #u2 .u2-list .u2-t{background:#29333e!important;border-color:#414d5b!important;color:#eef2f7!important}
html body.dark #u2 .u2-list .u2-t.selected{border-color:#398cf5!important;box-shadow:0 0 0 1px #398cf5!important}
html body.dark #u2 .u2-msg{color:#b9c4d1!important}
html body.dark #u2 .u2-msg.ok{color:#42d69b!important}
html body.dark #u2 .u2-msg.bad{color:#ff7c8c!important}
html body.dark #u2 .u2-ringwrap .u2-center{color:#f5f7fa!important}
html body.dark #u2 .u2-track{stroke:#3b4653!important}
html body.dark #u2 .u2-rotor i{border-top-color:#f5f7fa!important}
/* Мины: модалка и поля ставки не должны становиться белыми/чёрными пятнами */
html body.dark .mx-sheet,html body.dark .mx-sheet-wrap,html body.dark .mx-sheet-t,
html body.dark .mx-bet-box,html body.dark .mx-size-box,html body.dark .mx-chips,
html body.dark .mx-info,html body.dark .mx-hist,html body.dark .mx-win-card{
  background:#242d37!important;color:#eef2f7!important;border-color:#3d4957!important;
}
html body.dark .mx-sheet button:not(.mx-cell),html body.dark .mx-sheet label,
html body.dark .mx-sheet span,html body.dark .mx-sheet strong{color:#edf2f7!important}
html body.dark .mx-sheet .mx-start,html body.dark #mx-start{
  background:linear-gradient(135deg,#398cf5,#2471d8)!important;color:#ffffff!important;
}
/* Кейсы: затемнённая лента и сохранённая зелёная кнопка открытия как в референсе */
html body.dark .cs3-stage,html body.dark .cs3-col,html body.dark .cs3-it,
html body.dark .cs3-ctrl,html body.dark .cs3-side,html body.dark .cs3-grid .cs-tile,
html body.dark .cs-modal-box{
  background:#202832!important;border-color:#3b4653!important;color:#eef2f7!important;
}
html body.dark .cs3-it b,html body.dark .cs3-sub,html body.dark .cs-msg{color:#dce4ed!important}
html body.dark .cs-open,html body.dark #cs-open{
  background:linear-gradient(180deg,#20bd69,#138747)!important;border:1px solid #35d889!important;
  color:#ffffff!important;box-shadow:0 4px 0 #0c6535,0 8px 18px rgba(16,185,95,.18)!important;
}
html body.dark .cs-open:disabled{opacity:.55!important}
html body.dark .cs3-mode,html body.dark .cs3-mode button,
html body.dark #cs-qty,html body.dark #cs-qty button{
  background:#252e39!important;color:#dce4ed!important;border-color:#465261!important;
}
html body.dark .cs3-mode button.on,html body.dark #cs-qty button.active{background:#347fe0!important;color:#ffffff!important}
html body.dark .cs-modal{background:rgba(5,9,14,.78)!important}
html body.dark .cs-modal-box{background:linear-gradient(155deg,#29333e,#202832)!important}
html body.dark .cs-modal-head,html body.dark .cs-modal-total{color:#f3f6fa!important}
html body.dark .cs-tile{background:#2b3440!important;border-color:#465261!important;color:#eef2f7!important}
/* Снег возвращён; кнопка переключения остаётся доступной */
#ny-snow{display:block!important;pointer-events:none!important}
html body.dark #ny-toggle,html body.dark #ny-music{background:rgba(39,49,61,.9)!important;color:#f4f7fb!important;border-color:#526174!important}
@media(max-width:520px){
 html body.dark #u2 .u2-stage{grid-template-columns:minmax(0,1fr) 112px minmax(0,1fr)!important;gap:6px!important;padding:9px!important}
 html body.dark #u2 .u2-side{min-height:138px!important;padding:7px 4px!important}
 html body.dark #u2 .u2-ic{width:54px!important;height:54px!important}
}
</style>
<script id="tucha-v30-fixes">
(function(){
  /* Snow should start enabled after this update; the on-screen snow button can still disable it. */
  try{localStorage.setItem("ny_snow","on");}catch(e){}
  /* Upgrade result feedback: make the win/loss label explicit and keep it visible until next choice. */
  var msg=document.getElementById("u2-msg");
  if(msg && !msg.dataset.v30){msg.dataset.v30="1";}
  /* Give the single-case result modal a larger hero tile, while multi-case results stay in a grid. */
  var modal=document.getElementById("cs-modal-grid");
  if(modal){
    var obs=new MutationObserver(function(){
      modal.classList.toggle("one",modal.children.length===1);
    });
    obs.observe(modal,{childList:true});
  }
})();
</script>

<style id="tucha-upgrade-wheel-reference-fix">
/* Апгрейд: одна вращающаяся стрелка сверху; цветная дуга неподвижна снизу */
#screen-upgrade #u2 .u2-ringwrap{
  --u2-tone:#36d17c;--u2-glow:rgba(54,209,124,.34);
  isolation:isolate;overflow:visible;
}
#screen-upgrade #u2 .u2-ringwrap.chance-red{--u2-tone:#ff3154;--u2-glow:rgba(255,35,75,.42)}
#screen-upgrade #u2 .u2-ringwrap.chance-yellow{--u2-tone:#3a8ae6;--u2-glow:rgba(58,138,230,.38)}
#screen-upgrade #u2 .u2-ringwrap.chance-green{--u2-tone:#35d17b;--u2-glow:rgba(53,209,123,.38)}
#screen-upgrade #u2 .u2-ringwrap:before{
  content:"";position:absolute;inset:12%;border-radius:50%;z-index:0;pointer-events:none;
  background:radial-gradient(circle,var(--u2-glow) 0%,rgba(10,14,20,.10) 67%,transparent 76%);
  filter:blur(9px);transition:background .25s ease,filter .25s ease;
}
#screen-upgrade #u2 .u2-ringwrap>svg{position:relative;z-index:1;overflow:visible}
#screen-upgrade #u2 .u2-track{stroke:#303a47!important}
#screen-upgrade #u2 .u2-arc{
  stroke:var(--u2-tone)!important;filter:drop-shadow(0 0 5px var(--u2-glow));
  transition:stroke .25s ease,filter .25s ease;
}
#screen-upgrade #u2 .u2-ringwrap.won .u2-arc,
#screen-upgrade #u2 .u2-ringwrap.lost .u2-arc{stroke:var(--u2-tone)!important}
/* Не блокировать transform: JS вращает этот слой */
#screen-upgrade #u2 .u2-rotor{
  position:absolute!important;inset:0!important;z-index:5!important;
  pointer-events:none!important;transform-origin:50% 50%!important;
  transform:rotate(0deg);will-change:transform;
}
#screen-upgrade #u2 .u2-rotor i{
  position:absolute!important;left:50%!important;top:-2px!important;bottom:auto!important;
  width:0!important;height:0!important;margin-left:-7px!important;
  border-left:7px solid transparent!important;border-right:7px solid transparent!important;
  border-top:13px solid #ffffff!important;border-bottom:0!important;
  filter:drop-shadow(0 0 4px rgba(0,0,0,.75))!important;
}
#screen-upgrade #u2 .u2-center{
  z-index:2;inset:17%;border-radius:50%;
  background:radial-gradient(circle at 50% 42%,rgba(22,28,38,.82),rgba(10,14,20,.98) 72%);
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.045),0 0 22px var(--u2-glow);
  transition:box-shadow .25s ease,background .25s ease;
}
#screen-upgrade #u2 .u2-pct{color:#f7f8fb!important;font-size:clamp(23px,6vw,30px);letter-spacing:-.04em}
#screen-upgrade #u2 .u2-cap{color:var(--u2-tone)!important;font-size:9px;letter-spacing:.12em;text-transform:uppercase}
@media(max-width:520px){
  #screen-upgrade #u2 .u2-ringwrap{max-width:112px}
  #screen-upgrade #u2 .u2-center{inset:17%}
  #screen-upgrade #u2 .u2-pct{font-size:21px}
  #screen-upgrade #u2 .u2-cap{font-size:7px}
}
</style>

<style id="tucha-v30-profile-contrast">
html body.dark #tab-profile .panel *{color:#eef2f7!important}
html body.dark #tab-profile .panel .balance-icon{color:#31cf91!important}
html body.dark #tab-profile .panel .global-balance{color:#f4f6fa!important}
html body.dark #tab-profile .prof-actions .primary.green{color:#ffffff!important}
html body.dark #tab-profile .prof-actions .primary:not(.green){color:#222222!important}
html body.dark #tab-profile .prof-sw{background:#398cf5!important}
html body.dark #tab-profile .prof-row .pc{color:#aab5c3!important}
</style>

<style id="tucha-v31">
/* ===== КЕЙСЫ: один кейс — горизонтальная лента (как в референсе), 2+ — вертикальные барабаны ===== */
.cs3-stage.hmode{height:150px;border-radius:18px}
.cs3-stage.hmode .cs3-cols{display:block;padding:0}
.cs3-stage.hmode .cs3-line{display:none}
.cs3-hreel{position:absolute;inset:0;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000000 12%,#000000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000000 12%,#000000 88%,transparent)}
.cs3-htrack{position:absolute;left:0;top:50%;margin-top:-56px;display:flex;gap:8px;will-change:transform}
.cs3-htrack.idle{animation:cs3hdrift 60s linear infinite}
@keyframes cs3hdrift{to{transform:translateX(var(--per,-1200px))}}
.cs3-hit{flex:0 0 96px;height:112px;border-radius:16px;background:var(--k-tile);border:1px solid var(--k-line);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px}
.cs3-hit .ic{width:56px;height:56px;display:flex;align-items:center;justify-content:center}
.cs3-hit .ic img,.cs3-hit .ic svg{max-width:100%;max-height:100%;object-fit:contain}
.cs3-hit b{font-size:12px;font-weight:950;color:#1b74da}
.cs3-hit.win{border-color:#2f80ff;box-shadow:0 0 18px rgba(47,128,255,.65),inset 0 0 14px rgba(47,128,255,.18)}
.cs3-ptr{position:absolute;left:50%;margin-left:-8px;width:0;height:0;border:8px solid transparent;z-index:6;pointer-events:none;filter:drop-shadow(0 0 6px rgba(47,128,255,.8))}
.cs3-ptr.t{top:-1px;border-top:10px solid #ffffff;border-bottom:0}
.cs3-ptr.b{bottom:-1px;border-bottom:10px solid #ffffff;border-top:0}
#cs-open:disabled{filter:saturate(.7)}

/* ===== МИНЫ: тёмная шторка ставки. Раньше #screen-mines .mx-sheet (id) перебивал dark-правила и шторка оставалась белой ===== */
html body.dark #screen-mines .mx-sheet-wrap,html body.dark .mx-sheet-wrap{background:rgba(4,8,13,.72)!important}
html body.dark #screen-mines .mx-sheet{background:#1a2029!important;color:#eef2f7!important;border:1px solid #2f3a47!important;border-bottom:0!important;box-shadow:0 -14px 40px rgba(0,0,0,.55)!important}
html body.dark #screen-mines .mx-sheet-t{background:transparent!important;border:0!important;color:#f3f6fa!important}
html body.dark #screen-mines .mx-x{background:#2b3541!important;color:#dfe7f0!important}
html body.dark #screen-mines .mx-bet-box,html body.dark #screen-mines .mx-size-box,html body.dark #screen-mines .mx-mines-box{background:#222a35!important;border:1px solid #36424f!important;box-shadow:none!important}
html body.dark #screen-mines .mx-bet-box i{color:#31cf91!important}
html body.dark #screen-mines #mx-bet{background:transparent!important;border:0!important;color:#f4f7fb!important}
html body.dark #screen-mines .mx-chips{background:transparent!important;border:0!important;padding:0!important}
html body.dark #screen-mines .mx-chips button,html body.dark #screen-mines .mx-sizes button{background:#2c3642!important;border:1px solid #435062!important;color:#e6ecf3!important;box-shadow:none!important}
html body.dark #screen-mines .mx-chips button:active{background:#38475a!important}
html body.dark #screen-mines .mx-sizes button.on{background:#17406b!important;border-color:#398cf5!important;color:#ffffff!important}
html body.dark #screen-mines .mx-mines-head b{color:#f3f6fa!important}
html body.dark #screen-mines .mx-mines-head small{color:#9fb0c4!important}
html body.dark #screen-mines .mx-badge{background:#17406b!important;color:#9ccfff!important}
html body.dark #screen-mines #mx-slider{background:linear-gradient(90deg,#398cf5 var(--p,13%),#374454 var(--p,13%))!important}
html body.dark #screen-mines #mx-slider::-webkit-slider-thumb{background:#ffffff;border-color:#398cf5}
html body.dark #screen-mines .mx-sheet span:not(.mx-bomb):not(.mx-badge),html body.dark #screen-mines .mx-sheet label{background:transparent!important}
html body.dark #screen-mines .mx-demo-switch{background:#222a35!important}
html body.dark #screen-mines .mx-demo-switch button{background:transparent!important;color:#aab6c5!important}
html body.dark #screen-mines .mx-demo-switch button.active{background:#2f7fe0!important;color:#ffffff!important}
html body.dark #screen-mines #mx-start{background:linear-gradient(180deg,#3d94fa,#2471d8)!important;color:#ffffff!important;border:0!important;box-shadow:0 4px 0 #1a56a6!important}
/* плавающие кнопки (снег, музыка, звук) не должны лежать поверх шторки/окон */
body.mx-sheet-open #ny-toggle,body.mx-sheet-open #ny-music,body.mx-sheet-open #tucha-sound-toggle,
body.cs-modal-open #ny-toggle,body.cs-modal-open #ny-music,body.cs-modal-open #tucha-sound-toggle{display:none!important}
/* FIX: Апгрейд — одна общая прокрутка вместо вложенных */
#screen-upgrade{overflow-y:auto!important;-webkit-overflow-scrolling:touch;overscroll-behavior-y:contain;touch-action:pan-y}
#screen-upgrade #u2{padding-bottom:120px!important;flex:0 0 auto}
#screen-upgrade .u2-list{max-height:none!important;overflow:visible!important}
#screen-upgrade .u2-cols{touch-action:pan-y}
</style>
<script id="tucha-v31-js">
(function(){
  /* прячем плавающие кнопки, пока открыта шторка Мин или окно выигрыша кейса */
  function watch(id,cls){
    var el=document.getElementById(id);if(!el)return;
    function sync(){document.body.classList.toggle(cls,el.classList.contains("open")||el.classList.contains("active"));}
    new MutationObserver(sync).observe(el,{attributes:true,attributeFilter:["class"]});sync();
  }
  watch("mx-sheet","mx-sheet-open");watch("cs-modal","cs-modal-open");
})();
</script>
<style id="tucha-snake">
/* ===== ЗМЕЙКА ===== */
body{--sn-bg:linear-gradient(180deg,#e9f5ff,#cfe6fb);--sn-pan:#ffffff;--sn-line:#b9d6f0;--sn-ink:#16324d;--sn-mut:#5f7d99;--sn-acc:#1fa65a;--sn-gold:#186ac7}
body.dark{--sn-bg:linear-gradient(180deg,#0f1b2b,#14263a);--sn-pan:#1c2a3b;--sn-line:#2f4560;--sn-ink:#eaf2fb;--sn-mut:#93a8bf;--sn-acc:#2ccf78;--sn-gold:#60a1eb}
html body #screen-snake.game-screen{background:var(--sn-bg)!important;color:var(--sn-ink)!important;overflow-y:auto;-webkit-overflow-scrolling:touch}
#screen-snake .snk-wrap{max-width:460px;margin:0 auto;padding:10px 12px calc(24px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;gap:10px;touch-action:none;user-select:none;-webkit-user-select:none}
.snk-rec{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:16px;background:var(--sn-pan);border:1px solid var(--sn-line)}
.snk-rec>div{flex:1;min-width:0}.snk-rec small{display:block;font-size:10px;font-weight:800;color:var(--sn-mut)}
.snk-rec b{display:block;font-size:14px;font-weight:950;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.snk-cup{font-size:24px}.snk-rec em{font-style:normal;font-weight:950;font-size:17px;color:var(--sn-gold)}
.snk-hud{display:flex;align-items:center;gap:8px}
.snk-chip{padding:7px 11px;border-radius:12px;background:var(--sn-pan);border:1px solid var(--sn-line);font-weight:900;font-size:14px;white-space:nowrap}
.snk-tiers{flex:1;display:flex;gap:5px;justify-content:center}
.snk-tiers span{flex:1;text-align:center;font-size:10px;font-weight:900;padding:5px 2px;border-radius:10px;background:var(--sn-pan);border:1px solid var(--sn-line);color:var(--sn-mut);line-height:1.15}
.snk-tiers span b{display:block;font-size:11px;color:var(--sn-ink)}
.snk-tiers span.ok{border-color:var(--sn-acc);color:var(--sn-acc);box-shadow:0 0 10px rgba(44,207,120,.45)}
.snk-board{position:relative;width:100%;aspect-ratio:1;border-radius:18px;overflow:hidden;border:2px solid var(--sn-line);box-shadow:0 10px 26px rgba(10,30,60,.25)}
.snk-board canvas{display:block;width:100%;height:100%;touch-action:none}
.snk-ov{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;padding:14px;text-align:center;background:rgba(8,18,32,.78);color:#ffffff;backdrop-filter:blur(3px)}
.snk-ov.hide{display:none}
.snk-ov h3{margin:0;font-size:22px;font-weight:950}.snk-ov p{margin:0;font-size:12px;font-weight:800;opacity:.85;line-height:1.35}
.snk-big{font-size:42px;font-weight:950;color:#60a1eb}
.snk-packs{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;width:100%}
.snk-packs button{border:0;border-radius:13px;padding:9px 2px;background:rgba(255,255,255,.14);color:#ffffff;font-weight:900;font-size:12px;line-height:1.25}
.snk-packs button b{display:block;font-size:15px;color:#60a1eb}.snk-packs button:active{transform:scale(.96)}
.snk-btn{border:0;border-radius:14px;padding:12px 26px;font-weight:950;font-size:15px;color:#ffffff;background:linear-gradient(180deg,#34d77f,#14a85a);box-shadow:0 4px 0 #0c7a40}
.snk-btn:disabled{opacity:.5;filter:grayscale(.6)}.snk-btn:active{transform:translateY(2px);box-shadow:0 2px 0 #0c7a40}
.snk-msg{min-height:15px;font-size:12px;font-weight:900;color:#ffb4bd}.snk-msg.ok{color:#8ff0b8}
.snk-padwrap{display:flex;justify-content:center;padding-top:4px}
.snk-pad{position:relative;width:156px;height:156px;border-radius:50%;background:radial-gradient(circle at 50% 40%,var(--sn-pan),rgba(0,0,0,.08));border:2px solid var(--sn-line);box-shadow:inset 0 0 18px rgba(0,0,0,.18),0 6px 16px rgba(10,30,60,.2);touch-action:none}
.snk-pad i{position:absolute;font-style:normal;font-size:13px;color:var(--sn-mut);opacity:.8}
.snk-pad .u{left:50%;top:8px;transform:translateX(-50%)}.snk-pad .d{left:50%;bottom:8px;transform:translateX(-50%)}
.snk-pad .l{left:10px;top:50%;transform:translateY(-50%)}.snk-pad .r{right:10px;top:50%;transform:translateY(-50%)}
.snk-knob{position:absolute;left:50%;top:50%;width:62px;height:62px;margin:-31px 0 0 -31px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff6a6a,#d3202f 70%);box-shadow:0 5px 12px rgba(0,0,0,.35),inset 0 -4px 8px rgba(0,0,0,.25);transition:transform .08s}
.snk-knob.drag{transition:none}
/* рекордная карточка и игра не должны перекрываться плавающими кнопками снега/музыки */
</style>
<style id="tucha-v32-fixes">
/* ===== v32: Новый год в тёмной теме, иконки Апгрейда, мелкие правки ===== */
/* снег, гирлянда, шапка и сугробы теперь и в тёмной теме — подсвечены под тёмный фон */
html body.dark::after{box-shadow:inset 0 0 60px rgba(70,130,230,.22),inset 0 0 150px rgba(120,180,255,.09)!important}
html body.dark header::before{filter:drop-shadow(0 0 6px rgba(255,90,100,.95))}
html body.dark header::after{filter:drop-shadow(0 0 6px rgba(96,161,235,1))}
html body.dark .hub-hero::after,html body.dark .game-card::after{filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}
html body.dark #ny-toggle,html body.dark #ny-music{background:rgba(29,39,53,.9);border-color:rgba(130,180,240,.5);color:#ffffff}
html body.dark nav#main-nav button.active .nav-icon{filter:drop-shadow(0 0 7px #ff5a6a) drop-shadow(0 0 4px #4db8ff)}
html body.dark .games-header::before{content:"❄ ";color:#8fc4ff}html body.dark .games-header::after{content:" ❄";color:#8fc4ff}
/* сугроб на карточках игр (в обеих темах) */
.game-card{position:relative}
.game-card::after{content:"";position:absolute;left:0;right:0;top:0;height:13px;z-index:3;pointer-events:none;border-radius:inherit;
  background:radial-gradient(circle at 12px 0,#ffffff 0 9px,transparent 10px) 0 0/24px 13px repeat-x,radial-gradient(circle at 26px 0,#eaf6ff 0 7px,transparent 8px) 0 0/38px 10px repeat-x}
/* плавающие кнопки снега/музыки и сам снег не мешают играм */
body:has(.game-screen.active) #ny-toggle,body:has(.game-screen.active) #ny-music{display:none!important}

/* баннер Змейки: запасной вид, пока нет картинки snake.png */
.hub-hero.hub-banner.snk-nobanner{background:linear-gradient(135deg,#14b86a,#0a6b45 60%,#0e3f5c)!important}
.hub-hero.hub-banner.snk-nobanner::before{display:flex!important;content:"🐍  ЗМЕЙКА · лови яблоки, забирай $";position:absolute;inset:0;align-items:center;justify-content:center;color:#ffffff;font-weight:950;font-size:clamp(15px,4.6vw,22px);text-shadow:0 2px 8px rgba(0,0,0,.4);z-index:2}
/* АПГРЕЙД: иконки одного размера (раньше подарки тянулись каждый в свой размер, а деньги вылезали из рамки) */
html body #u2 .u2-ic{flex:0 0 auto;display:flex;align-items:center;justify-content:center;overflow:hidden}
html body #u2 .u2-side .u2-ic{width:64px!important;height:64px!important}
html body #u2 .u2-t .u2-ic{width:48px!important;height:48px!important}
html body #u2 .u2-ic img,html body #u2 .u2-ic svg{width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;object-fit:contain!important;display:block}
html body #u2 .u2-nm{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media(max-width:380px){html body #u2 .u2-side .u2-ic{width:52px!important;height:52px!important}}
</style>
<script id="tucha-snake-js">
/* ===== ЗМЕЙКА: клиент. Правила и генератор яблок совпадают с snake.gs — сервер переигрывает забег ===== */
(function(){
"use strict";
var N=15,DX=[0,1,0,-1],DY=[-1,0,1,0],G=window;
var SNAKE_GROW_EVERY=2; // рост каждое N-е яблоко (как в Code.gs)
var S={att:1,packs:[],board:null,prize:null,tiers:[{apples:50},{apples:100},{apples:150}],rec:{score:0,name:""},
  loaded:false,busy:false,playing:false,paused:false,score:0,t:0,dir:1,q:[],moves:[],body:[],occ:null,apple:-1,rng:null,run:null,fin:null,tm:0};
var cv,cx,size=0,cell=0,pad,knob;
function q(i){return document.getElementById(i);}
function E(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function rid(){return(G.crypto&&crypto.randomUUID)?crypto.randomUUID():Date.now()+"-"+Math.random().toString(36).slice(2);}
function mul(a){return function(){a|=0;a=(a+0x6D2B79F5)|0;var t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};}
function tickMs(s){return Math.max(90,150-Math.floor(s*1.2));}
function dark(){return document.body.classList.contains("dark");}
function sz(){var b=q("snk-board");if(!b)return;var w=Math.round(b.clientWidth||320),d=Math.min(2,G.devicePixelRatio||1);
  if(w===size&&cv.width===Math.round(w*d))return;size=w;cv.width=Math.round(w*d);cv.height=Math.round(w*d);cx.setTransform(d,0,0,d,0,0);cell=w/N;}
function spawn(){var f=[],i;for(i=0;i<N*N;i++)if(!S.occ[i])f.push(i);return f.length?f[Math.floor(S.rng()*f.length)]:-1;}
function reset(seed){S.rng=mul(seed);S.occ=new Uint8Array(N*N);S.body=[[7,7],[6,7],[5,7]];S.body.forEach(function(p){S.occ[p[1]*N+p[0]]=1;});
  S.apple=spawn();S.dir=1;S.q=[];S.moves=[];S.score=0;S.t=0;q("snk-score").textContent="0";tiers();}
/* ---------- отрисовка ---------- */
function ball(x,y,r,c1,c2){var g=cx.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);g.addColorStop(0,c1);g.addColorStop(1,c2);cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r,0,6.2832);cx.fill();}
function snkPos(j,t){var to=S.body[j],fr=S.prev&&S.prev[j];if(!fr||t>=1)return to;return[fr[0]+(to[0]-fr[0])*t,fr[1]+(to[1]-fr[1])*t];}
function draw(now){
  if(!cx)return;var d=dark(),i,j,t=1;
  if(S.playing&&!S.paused&&S.prev&&S.tickAt)t=Math.min(1,Math.max(0,((now||performance.now())-S.tickAt)/tickMs(S.score)));
  cx.clearRect(0,0,size,size);
  for(j=0;j<N;j++)for(i=0;i<N;i++){cx.fillStyle=((i+j)&1)?(d?"#112636":"#e4f2ff"):(d?"#0e2030":"#d6eafc");cx.fillRect(i*cell,j*cell,cell+.5,cell+.5);}
  if(S.apple>=0){var ax=(S.apple%N+.5)*cell,ay=(Math.floor(S.apple/N)+.5)*cell,r=cell*.38;
    ball(ax,ay,r,"#ff8a8a","#d4142b");cx.fillStyle="#2e9e4f";cx.beginPath();cx.ellipse(ax+r*.35,ay-r*.95,r*.42,r*.22,-.6,0,6.2832);cx.fill();
    cx.strokeStyle="#6b3a12";cx.lineWidth=Math.max(1.5,cell*.07);cx.beginPath();cx.moveTo(ax,ay-r*.7);cx.lineTo(ax-r*.05,ay-r*1.15);cx.stroke();}
  var b=S.body,n=b.length,P=[];for(i=0;i<n;i++)P.push(snkPos(i,t));
  for(i=n-1;i>=0;i--){var x=(P[i][0]+.5)*cell,y=(P[i][1]+.5)*cell,rr=cell*(i===0?.47:.42-Math.min(.08,i*.003));
    if(i===0)ball(x,y,rr,"#7dffb0","#12a152");else (i%2)?ball(x,y,rr,"#58e68f","#0f9b4b"):ball(x,y,rr,"#ff7a85","#c8203a");}
  if(n){var h=b[0],hx=(P[0][0]+.5)*cell,hy=(P[0][1]+.5)*cell,dx=DX[S.dir],dy=DY[S.dir],px=-dy,py=dx,er=cell*.11;
    [-1,1].forEach(function(s){var ex=hx+dx*cell*.14+px*s*cell*.17,ey=hy+dy*cell*.14+py*s*cell*.17;
      cx.fillStyle="#fff";cx.beginPath();cx.arc(ex,ey,er*1.25,0,6.2832);cx.fill();cx.fillStyle="#10202e";cx.beginPath();cx.arc(ex+dx*er*.4,ey+dy*er*.4,er*.65,0,6.2832);cx.fill();});
    cx.save();cx.translate(hx,hy);cx.rotate(Math.atan2(dy,dx)+Math.PI/2);
    cx.fillStyle="#e5283a";cx.beginPath();cx.moveTo(-cell*.3,-cell*.18);cx.lineTo(cell*.02,-cell*.74);cx.lineTo(cell*.3,-cell*.18);cx.closePath();cx.fill();
    cx.fillStyle="#fff";cx.fillRect(-cell*.32,-cell*.26,cell*.64,cell*.1);cx.beginPath();cx.arc(cell*.02,-cell*.74,cell*.07,0,6.2832);cx.fill();cx.restore();}
}
// плавный цикл кадров, пока открыт экран Змейки
function snkLoop(now){var s=q("screen-snake");if(!s||!s.classList.contains("active")){S.raf=0;return;}
  if(cx){if(S.playing&&!S.paused&&S.nextAt&&now>=S.nextAt)step(now);draw(now);}
  S.raf=requestAnimationFrame(snkLoop);}
/* ---------- интерфейс ---------- */
function tiers(){var el=q("snk-tiers");if(!el)return;el.innerHTML=S.tiers.map(function(t){return'<span class="'+(S.score>=t.apples?"ok":"")+'"><b>'+t.apples+' 🍎</b></span>';}).join("");}
function recUI(){q("snk-rec-name").textContent=S.rec.score>0?S.rec.name:"Пока никого";q("snk-rec-score").textContent=S.rec.score+" 🍎";}
function attUI(){q("snk-att").textContent=S.att;}
function ov(html){var o=q("snk-ov");o.classList.remove("hide");o.innerHTML=html;}
function ovHide(){q("snk-ov").classList.add("hide");}
function menu(msg,ok){
  ov('<h3>🐍 Змейка</h3><p>Игра бесплатная. Собирай яблоки. Стена или свой хвост — конец забега.<br>Возрождение с того же места: $0.10 (до 3 раз за забег).</p>'
   +'<button class="snk-btn" id="snk-play" '+(S.busy?"disabled":"")+' onclick="snkPlay()">'+(S.busy?"…":"ИГРАТЬ")+'</button>'
   +'<div class="snk-msg '+(ok?"ok":"")+'" id="snk-msg">'+E(msg||"")+'</div>');
}
function over(r,err){
  if(r){var up=r.rejected?'<p>Результат отклонён: слишком быстро.</p>':r.payout>0?'<p>Выплата <b>+$'+money(r.payout)+'</b> на баланс 🎉</p>':'<p>До $'+money(S.tiers[0].reward)+' нужно '+S.tiers[0].apples+' 🍎</p>';
    ov('<h3>'+(r.new_record?"🏆 Новый рекорд!":"Забег окончен")+'</h3><div class="snk-big">'+r.score+' 🍎</div>'+up
     +'<button class="snk-btn" id="snk-play" '+(S.att<1?"disabled":"")+' onclick="snkPlay()">ЕЩЁ РАЗ · осталось '+S.att+'</button><button class="snk-btn" style="background:rgba(255,255,255,.16);box-shadow:none" onclick="snkMenu()">Меню / купить попытки</button>');
  }else ov('<h3>'+(err?"Нет связи":"Считаем…")+'</h3><div class="snk-big">'+S.score+' 🍎</div>'+(err?'<p>'+E(err)+'</p><button class="snk-btn" onclick="snkSend()">ОТПРАВИТЬ ЕЩЁ РАЗ</button>':'<p>Сервер проверяет забег</p>'));
}
/* ---------- игра ---------- */
function input(d){if(!S.playing||S.paused)return;var last=S.q.length?S.q[S.q.length-1]:S.dir;if(d===last||d===(last+2)%4||S.q.length>=2)return;S.q.push(d);}
function step(now){
  if(!S.playing||S.paused)return;
  var m=S.q.length?S.q.shift():-1,nd=S.dir;
  if(m>=0&&m!==S.dir&&m!==(S.dir+2)%4)nd=m;
  var h=S.body[0],nx=h[0]+DX[nd],ny=h[1]+DY[nd];
  var hi=ny*N+nx,eat=hi===S.apple,grow=eat&&((S.score+1)%SNAKE_GROW_EVERY===0);
  var tl=S.body[S.body.length-1],tailFree=!grow&&tl[0]===nx&&tl[1]===ny;
  if(nx<0||ny<0||nx>=N||ny>=N||(S.occ[hi]&&!tailFree))return die();
  var tn=now||performance.now();
  if(nd!==S.dir){S.dir=nd;S.moves.push(S.t+":"+nd);}
  S.t++;
  S.prev=S.body.map(function(p){return[p[0],p[1]];});S.tickAt=tn;S.nextAt=tn+tickMs(S.score);
  if(!grow){S.occ[tl[1]*N+tl[0]]=0;}
  S.body.unshift([nx,ny]);S.occ[hi]=1;
  if(!grow)S.body.pop();
  if(eat){S.score++;q("snk-score").textContent=S.score;tiers();haptic("light");S.apple=spawn();if(S.apple<0){draw();return end();}}
}
function end(){S.playing=false;clearTimeout(S.tm);draw();notify("error");S.fin={request_id:rid(),run_id:S.run.id,moves:S.moves.join(","),ticks:S.t};send();}
function die(){S.playing=false;S.dead=true;S.q=[];clearTimeout(S.tm);draw();notify("error");
  ov('<h3>Конец забега</h3><p>Яблок: '+S.score+'</p><button class="snk-btn" onclick="snkRevive()">ВОЗРОДИТЬСЯ · $0.10</button><button class="snk-btn" onclick="snkEnd()">ЗАВЕРШИТЬ</button>');}
G.snkRevive=async function(){
  if(!S.dead||S.busy)return;S.busy=true;
  try{var d=await apiPost({action:"snake_revive",request_id:rid(),run_id:S.run.id,tick:S.t});
    if(d.status!=="success")throw new Error(d.message||"Не удалось возродиться.");
    balance=Number(d.balance);updateBalanceUI();saveLocal();
    S.busy=false;S.dead=false;ovHide();S.playing=true;S.paused=false;S.prev=null;S.tickAt=performance.now();S.nextAt=performance.now()+600;
  }catch(e){S.busy=false;ov('<h3>Не получилось</h3><p>'+E(e&&e.message||"Ошибка")+'</p><button class="snk-btn" onclick="snkRevive()">ПОПРОБОВАТЬ</button><button class="snk-btn" onclick="snkEnd()">ЗАВЕРШИТЬ</button>');}
};
G.snkEnd=function(){if(!S.dead)return;S.dead=false;S.fin={request_id:rid(),run_id:S.run.id,moves:S.moves.join(","),ticks:Math.max(1,S.t)};send();};
function boardUI(){
  var sc=q("screen-snake");if(!sc)return;var el=q("snk-board-box");
  if(!el){el=document.createElement("div");el.id="snk-board-box";el.style.cssText="margin:8px 12px;padding:10px;border-radius:14px;background:rgba(255,255,255,.75);font-size:13px;line-height:1.5";
    var b=sc.querySelector(".game-back-btn");if(b&&b.parentNode)b.parentNode.insertBefore(el,b.nextSibling);else sc.insertBefore(el,sc.firstChild);}
  var bd=S.board,pr=S.prize,t="<b>Лидеры недели</b> (по яблокам)";
  if(pr&&pr.name)t+="<br>🎁 Приз недели: "+E(pr.name);
  if(bd&&bd.top&&bd.top.length)t+="<br>"+bd.top.map(function(r,i){return(i+1)+". "+E(r.name)+" — "+r.score;}).join("<br>");
  else t+="<br>Пока пусто";
  el.innerHTML=t;
}
async function send(){
  over(null);
  try{var d=await apiPost({action:"snake_finish",request_id:S.fin.request_id,run_id:S.fin.run_id,moves:S.fin.moves,ticks:S.fin.ticks});
    if(d.status!=="success")throw new Error(d.message||"Ошибка сервера.");
    S.fin=null;S.run=null;balance=Number(d.balance);S.att=Number(d.attempts)||0;if(d.record)S.rec=d.record;
    playerTurnover+=0.02;if(d.payout>0)notify("success");updateBalanceUI();saveLocal();recUI();attUI();over(d);
  }catch(e){over(null,e&&e.message||"Не удалось отправить результат.");}
}
G.snkSend=function(){if(S.fin)send();};
G.snkMenu=function(){if(!S.playing&&!S.fin)menu();};
G.snkBuy=async function(id){
  if(S.busy)return;S.busy=true;menu("Покупаем…",true);
  try{var d=await apiPost({action:"snake_buy",request_id:rid(),pack:id});if(d.status!=="success")throw new Error(d.message||"Не удалось купить.");
    balance=Number(d.balance);S.att=Number(d.attempts)||0;updateBalanceUI();saveLocal();attUI();S.busy=false;notify("success");menu("Попытки куплены ✓",true);
  }catch(e){S.busy=false;menu(e&&e.message||"Ошибка покупки.");}
};
G.snkPlay=async function(){
  if(S.busy||S.playing)return;S.busy=true;menu("Запускаем…",true);
  try{var d=await apiPost({action:"snake_start",request_id:rid()});if(d.status!=="success")throw new Error(d.message||"Не удалось начать.");
    S.run={id:d.run_id};S.att=Number(d.attempts)||0;attUI();S.busy=false;reset(Number(d.seed));sz();ovHide();draw();
    S.playing=true;S.paused=false;haptic("medium");S.prev=null;S.tickAt=performance.now();S.nextAt=performance.now()+500;
  }catch(e){S.busy=false;menu(e&&e.message||"Ошибка запуска.");}
};
async function load(){
  try{var d=await apiPost({action:"snake_state"});if(d.status==="success"){S.att=Number(d.attempts)||0;S.packs=[];if(d.tiers)S.tiers=d.tiers;if(d.record)S.rec=d.record;S.board=d.board||null;S.prize=d.prize||null;boardUI();
      if(Number.isFinite(Number(d.balance))){balance=Number(d.balance);updateBalanceUI();}S.loaded=true;}
    else menu(d.message||"Ошибка загрузки.");
  }catch(e){menu("Нет связи с сервером.");}
  recUI();attUI();tiers();if(!S.playing&&!S.fin)menu();
}
G.snkOpen=function(){if(!S.raf)S.raf=requestAnimationFrame(snkLoop);
  try{tg&&tg.disableVerticalSwipes&&tg.disableVerticalSwipes();}catch(e){}
  cv=q("snk-cv");cx=cv.getContext("2d");sz();
  if(!S.playing&&!S.fin){reset(1);S.body=[[7,7],[6,7],[5,7]];S.apple=-1;draw();menu("Загрузка…",true);}
  load();
};
G.snkClose=function(){
  try{tg&&tg.enableVerticalSwipes&&tg.enableVerticalSwipes();}catch(e){}
  if(S.playing||S.dead){S.playing=false;S.dead=false;clearTimeout(S.tm);S.fin={request_id:rid(),run_id:S.run.id,moves:S.moves.join(","),ticks:Math.max(1,S.t)};send();}  // выход = конец забега, счёт засчитывается
};
/* ---------- управление: джойстик, свайп, клавиши ---------- */
function bind(){
  pad=q("snk-pad");knob=q("snk-knob");var drag=false,R=44,kx=0,ky=0,lx=0,ly=0;
  function mv(e){
    kx+=e.clientX-lx;ky+=e.clientY-ly;lx=e.clientX;ly=e.clientY;
    var m=Math.hypot(kx,ky);if(m>R){kx*=R/m;ky*=R/m;m=R;}
    knob.style.transform="translate("+kx+"px,"+ky+"px)";
    if(m>12)input(Math.abs(kx)>Math.abs(ky)?(kx>0?1:3):(ky>0?2:0));
  }
  pad.addEventListener("pointerdown",function(e){drag=true;kx=0;ky=0;lx=e.clientX;ly=e.clientY;knob.classList.add("drag");try{pad.setPointerCapture(e.pointerId);}catch(_){}mv(e);e.preventDefault();});
  pad.addEventListener("pointermove",function(e){if(drag)mv(e);});
  function up(){drag=false;kx=0;ky=0;knob.classList.remove("drag");knob.style.transform="";}
  pad.addEventListener("pointerup",up);pad.addEventListener("pointercancel",up);
  var sx=0,sy=0,b=q("snk-board");
  b.addEventListener("touchstart",function(e){var t=e.touches[0];sx=t.clientX;sy=t.clientY;},{passive:true});
  b.addEventListener("touchmove",function(e){if(!S.playing)return;var t=e.touches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.hypot(dx,dy)>22){input(Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0));sx=t.clientX;sy=t.clientY;}e.preventDefault();},{passive:false});
  document.addEventListener("keydown",function(e){var s=q("screen-snake");if(!s||!s.classList.contains("active"))return;
    var k={ArrowUp:0,KeyW:0,ArrowRight:1,KeyD:1,ArrowDown:2,KeyS:2,ArrowLeft:3,KeyA:3}[e.code];if(k!==undefined){input(k);e.preventDefault();}});
  document.addEventListener("visibilitychange",function(){if(!S.playing)return;
    if(document.hidden){S.paused=true;clearTimeout(S.tm);}
    else if(S.paused){S.paused=false;ov('<h3>Пауза</h3><button class="snk-btn" onclick="snkResume()">ПРОДОЛЖИТЬ</button>');}});
  addEventListener("resize",function(){if(q("screen-snake").classList.contains("active")){sz();draw();}});
}
G.snkResume=function(){if(!S.playing)return;ovHide();S.paused=false;S.nextAt=performance.now()+600;};
bind();
})();
</script>
<style id="tucha-snake-fit">
#screen-snake .snk-wrap{touch-action:pan-y;max-width:none;padding:4px 4px 16px}
#screen-snake .snk-board{width:100%;margin:0 auto;border-radius:14px}
#screen-snake .snk-pad{touch-action:none}
#screen-snake .snk-padwrap{padding-bottom:12px}
</style>

<style id="ice-arena-css">
/* ===== ЛЕДЯНАЯ АРЕНА — оформление (как в референсе) ===== */
#screen-pvp.ia-screen, html body.dark #screen-pvp.ia-screen, body #screen-pvp.ia-screen {
  background: radial-gradient(120% 55% at 50% 0%, #1d426e 0%, #1b1040 45%, #0b0820 100%) !important;
  color: #f1f5f9;
}
#screen-pvp.ia-screen [hidden] { display: none !important; }
#screen-pvp.ia-screen .game-top-bar {
  background: rgba(11,8,32, .8) !important; border-bottom: 1px solid rgba(255,255,255, .08) !important; box-shadow: none !important;
}
#screen-pvp.ia-screen .game-back-btn { color: #e2e8f0 !important; }
.ia-top-title { font-size: 15px; font-weight: 900; color: #ffffff; }

.ia-wrap { max-width: 560px; margin: 0 auto; padding: 12px 12px 40px; display: flex; flex-direction: column; gap: 12px; }

/* мини-карточки сверху */
.ia-mini-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.ia-mini {
  background: rgba(20,16,48, .85); border: 1px solid rgba(255,255,255, .08); border-radius: 16px; padding: 10px 12px;
  display: flex; flex-direction: column; gap: 2px; min-width: 0;
}
.ia-mini small { font-size: 9px; font-weight: 900; letter-spacing: 1px; color: #22d3ee; }
.ia-mini.gold small { color: #2a81e4; }
.ia-mini b { font-size: 14px; color: #ffffff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ia-mini span { font-size: 12px; font-weight: 800; color: #86efac; }
.ia-mini.gold span { color: #599dea; }

.ia-info-row { display: flex; align-items: center; gap: 10px; font-size: 12px; color: #94a3b8; font-weight: 700; }
.ia-info-row b { color: #ffffff; }
.ia-info-row span:nth-child(2) { margin-left: auto; }
.ia-help {
  width: 28px; height: 28px; border-radius: 50%; border: 1px solid rgba(255,255,255, .2);
  background: rgba(20,16,48, .8); color: #e2e8f0; font-weight: 900; font-size: 13px;
}
.ia-help-card {
  background: rgba(20,16,48, .9); border: 1px solid rgba(255,255,255, .1); border-radius: 14px;
  padding: 11px 13px; font-size: 12px; line-height: 1.5; color: #cbd5e1;
}

/* арена: плоская, с лучами от центра */
.ia-arena {
  position: relative; width: 100%; max-width: 380px; margin: 0 auto; aspect-ratio: 340 / 340;
  border-radius: 26px; overflow: hidden;
  border: 4px solid #2a2e38;
  box-shadow: 0 0 0 1px rgba(255,255,255, .1), 0 12px 30px rgba(0,0,0, .35);
  background: #1d96f0;
}
#ia-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.ia-big {
  position: absolute; left: 50%; top: 50%; transform: translate(-50%, -62%);
  font-size: 58px; font-weight: 950; color: #3889e6; line-height: 1; pointer-events: none;
  text-shadow: 0 3px 0 #125199, 0 0 18px rgba(56,137,230, .6); display: none;
}
.ia-biglbl {
  position: absolute; left: 50%; top: 50%; transform: translate(-50%, 6%);
  font-size: 11px; font-weight: 900; letter-spacing: 1.2px; color: #95c0f1; pointer-events: none; display: none;
  text-shadow: 0 1px 3px rgba(0,0,0, .5);
}
.ia-big.on, .ia-biglbl.on { display: block; }
.ia-big.launch { font-size: 22px; color: #ffffff; text-shadow: 0 2px 8px rgba(0,0,0, .5); }

.ia-status {
  min-height: 34px; display: flex; align-items: center; justify-content: center; text-align: center;
  padding: 8px 14px; border-radius: 14px; font-size: 12px; font-weight: 800;
  background: rgba(20,16,48, .85); border: 1px solid rgba(255,255,255, .1); color: #e2e8f0;
}
.ia-status.win { background: rgba(16,185,129, .18); border-color: #34d399; color: #bbf7d0; }
.ia-status.lose { background: rgba(244,63,94, .16); border-color: #fb7185; color: #fecdd3; }

/* кнопки под ареной */
.ia-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.ia-add, .ia-cancel { border-radius: 16px; padding: 15px 10px; font-weight: 950; font-size: 14px; letter-spacing: .5px; }
.ia-add {
  border: 2px solid #22d3ee; background: rgba(34,211,238, .08); color: #67e8f9;
  box-shadow: 0 0 14px rgba(34,211,238, .25) inset;
}
.ia-add:disabled { opacity: .4; pointer-events: none; }
.ia-cancel { border: 2px solid #fb7185; background: rgba(244,63,94, .1); color: #fda4af; }
.ia-cancel:disabled { opacity: .5; }
.ia-mine { text-align: center; font-size: 12px; font-weight: 800; color: #94a3b8; }

/* модальное окно ставки */
.ia-modal {
  position: fixed; inset: 0; z-index: 9999; background: rgba(4,2,14, .7);
  display: flex; align-items: flex-end; justify-content: center; padding: 14px;
}
.ia-sheet {
  width: 100%; max-width: 420px; background: #1a1438; border: 1px solid rgba(96,161,235, .4);
  border-radius: 24px; padding: 16px; display: flex; flex-direction: column; gap: 12px;
  box-shadow: 0 -8px 40px rgba(96,161,235, .3);
}
.ia-sheet-h { display: flex; align-items: center; justify-content: space-between; color: #ffffff; font-size: 16px; }
.ia-sheet-h button { background: none; border: 0; color: #94a3b8; font-size: 18px; }
#ia-bet-input {
  width: 100%; border-radius: 14px; border: 1px solid rgba(255,255,255, .15); background: rgba(0,0,0, .3);
  color: #ffffff; font-size: 26px; font-weight: 950; text-align: center; padding: 12px;
}
.ia-quick { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px; }
.ia-quick button {
  border-radius: 12px; border: 1px solid rgba(34,211,238, .35); background: rgba(34,211,238, .1);
  color: #a5f3fc; font-weight: 900; font-size: 12px; padding: 10px 0;
}
.ia-quick button:active { transform: scale(.95); }
.ia-min { text-align: center; font-size: 11px; color: #94a3b8; font-weight: 700; }
.ia-confirm {
  width: 100%; border: none; border-radius: 16px; padding: 15px; font-size: 15px; font-weight: 950; color: #ffffff;
  background: linear-gradient(180deg, #60a1eb, #3f8de7); box-shadow: 0 5px 0 #2066b6;
}
.ia-confirm:active { transform: translateY(3px); box-shadow: 0 2px 0 #2066b6; }
.ia-confirm:disabled { background: #3f3a5c; box-shadow: none; color: #8b87a6; pointer-events: none; }

/* стикеры */
.ia-emos { display: flex; gap: 6px; justify-content: center; flex-wrap: wrap; }
.ia-emos button {
  width: 40px; height: 40px; border-radius: 13px; font-size: 19px; line-height: 1; padding: 0;
  border: 1px solid rgba(255,255,255, .12); background: rgba(20,16,48, .8);
}
.ia-emos button:active { transform: scale(.88); }
.ia-emo { position: absolute; font-size: 28px; pointer-events: none; z-index: 5; animation: iaEmo 1.7s ease-out forwards; }
@keyframes iaEmo {
  0% { opacity: 0; transform: translateY(10px) scale(.6); }
  15% { opacity: 1; transform: translateY(0) scale(1.1); }
  100% { opacity: 0; transform: translateY(-50px) scale(1); }
}

/* списки */
.ia-card {
  background: rgba(20,16,48, .85); border: 1px solid rgba(255,255,255, .08);
  border-radius: 20px; padding: 13px; box-shadow: 0 10px 26px rgba(0,0,0, .3);
}
.ia-card-h {
  display: flex; justify-content: space-between; margin-bottom: 10px;
  font-size: 11px; font-weight: 900; letter-spacing: .9px; color: #93bff1;
}
.ia-list { display: flex; flex-direction: column; gap: 6px; }
.ia-row {
  display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 14px;
  background: rgba(10,8,28, .7); border: 1px solid rgba(255,255,255, .05); color: #f1f5f9;
}
.ia-row.me { outline: 2px solid #22d3ee; }
.ia-row.won { background: rgba(16,185,129, .2); outline: 2px solid #34d399; }
.ia-av {
  width: 36px; height: 36px; border-radius: 50%; flex: 0 0 36px; overflow: hidden; border: 2px solid #ffffff;
  display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 14px; color: #0b1020;
}
.ia-av img { width: 100%; height: 100%; object-fit: cover; display: block; }
.ia-row .info { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.ia-row .n { font-size: 13px; font-weight: 800; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ia-row .sub { font-size: 11px; color: #94a3b8; font-weight: 700; }
.ia-row .sub b { color: #a5f3fc; }
.ia-row .a { font-size: 14px; font-weight: 950; color: #95c0f1; white-space: nowrap; }
.ia-empty { text-align: center; font-size: 13px; font-weight: 800; color: #64748b; padding: 8px; }
.ia-note { text-align: center; font-size: 11px; font-weight: 700; color: #64748b; }
.ia-note b { color: #cbd5e1; }

</style>
<script id="ice-arena-js">
/* =====================================================
   ЛЕДЯНАЯ АРЕНА — клиент режима PvP (оформление по референсу)
   Сервер: server.js (Render). Баланс: мост pvp_* в Code.gs.
   Механика: зоны по ставкам статичны. Шарик появляется при запуске,
   его полёт (физика, отскоки от стен и тумб) считает сервер,
   клиент проигрывает готовую траекторию и останавливает шарик в зоне победителя.
   ===================================================== */
(function () {
  "use strict";

  const WS_URL = window.ICE_ARENA_WS_URL || "https://4ed07nu3no4s-production-prqrvch8.europe-west1.suga.run";
  const TAU = Math.PI * 2;
  const CW = 340, CH = 340;           // логический размер арены (как PHYS.W / PHYS.H на сервере)
  const CX = 170, CY = 170;           // центр зон (как PHYS.CX / PHYS.CY)
  const R = 300;                      // радиус зон (обрезается рамкой арены)
  const CORNER = 24;
  const BALL_R = 10;
  const FRAME_MS = 1000 / 60;         // один шаг физики на сервере: 1/60 с
  const EMO = {fire: "🔥", heart: "❤️", like: "👍", dislike: "👎", sad: "😢", laugh: "😂", wow: "😱", money: "🤑", luck: "🍀"};
  const FALLBACK_COLOR = "#38bdf8";

  const $i = id => document.getElementById(id);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const mod = (x, m) => ((x % m) + m) % m;
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
  const uid = () => (typeof userId !== "undefined" ? String(userId) : "demo_user");
  const tgObj = () => (typeof tg !== "undefined" && tg ? tg : null);
  const set = (id, v) => { const e = $i(id); if (e) e.textContent = v; };
  const hapt = t => { if (typeof haptic === "function") haptic(t); };
  const notif = t => { if (typeof notify === "function") notify(t); };

  // Детерминированный генератор: у всех игроков одинаковый путь шарика
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const A = {
    ws: null, open: false, ready: false, st: null, hist: [], off: 0, tries: 0, rt: null,
    tick: null, raf: 0, dpr: 1, busy: false, busyT: null, cancelling: false,
    phaseKey: "", shownFor: "", imgs: {}, path: null, pathKey: "", sim: null,
    cdKey: "", cdTotal: 0, fx: [], emoLast: 0
  };
  const now = () => Date.now() + A.off;

  function status(text, kind) {
    const e = $i("ia-status"); if (!e) return;
    e.textContent = text;
    e.className = "ia-status" + (kind ? " " + kind : "");
  }

  /* ---------- ставки ---------- */
  function getBet() {
    const inp = $i("ia-bet-input");
    const v = parseFloat(String(inp ? inp.value : "0").replace(",", "."));
    return Math.round((v || 0) * 100) / 100;
  }
  function setBet(v) {
    const inp = $i("ia-bet-input"); if (!inp) return;
    inp.value = money(clamp(v, 0.2, 200));
    renderPanel(); hapt("light");
  }
  function setBusy(v) {
    A.busy = v; clearTimeout(A.busyT);
    if (v) A.busyT = setTimeout(() => { A.busy = false; renderPanel(); }, 30000);
  }
  function myRow() {
    const r = A.st;
    return r ? r.players.find(p => String(p.userid) === uid()) || null : null;
  }
  function canBetNow() {
    const r = A.st;
    return A.ready && !!r && (r.phase === "waiting" || r.phase === "countdown");
  }

  function iaOpenBet() {
    if (!canBetNow()) return status(A.ready ? "Ставки сейчас закрыты" : "Нет связи с ареной", "lose");
    const m = $i("ia-modal"); if (m) m.hidden = false;
    hapt("light");
  }
  function iaCloseBet() { const m = $i("ia-modal"); if (m) m.hidden = true; }

  function placeBet() {
    if (A.busy || !A.ready || !A.ws || A.ws.readyState !== 1) return;
    const a = getBet();
    if (!(a >= 0.2)) return status("Минимальная ставка — $0.20", "lose");
    if (a > 200) return status("Максимум $200 за раунд", "lose");
    if (a > balance) return status("Недостаточно средств", "lose");
    setBusy(true); iaCloseBet(); renderPanel(); hapt("medium");
    A.ws.send(JSON.stringify({type: "bet", amount: a}));
  }
  function cancelBet() {
    const r = A.st;
    if (!r || !A.ws || A.ws.readyState !== 1 || A.cancelling || A.busy) return;
    if (!(r.phase === "waiting" || r.phase === "countdown")) return;
    if (!myRow()) return;
    A.cancelling = true; renderPanel(); hapt("medium");
    A.ws.send(JSON.stringify({type: "cancel_bet"}));
    setTimeout(() => { A.cancelling = false; renderPanel(); }, 5000);
  }

  /* ---------- открытие / закрытие ---------- */
  function open() {
    A.open = true; A.tries = 0; A.shownFor = ""; A.phaseKey = "";
    const c = $i("ia-canvas");
    if (c) {
      A.dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = CW * A.dpr; c.height = CH * A.dpr;
    }
    buildEmos();
    if (!A.raf) A.raf = requestAnimationFrame(loop);
    if (!A.tick) A.tick = setInterval(ticker, 200);
    connect(); renderPanel(); renderLists(); ticker();
  }
  function close() {
    A.open = false; A.ready = false; A.st = null;
    clearTimeout(A.rt); clearInterval(A.tick); A.tick = null;
    cancelAnimationFrame(A.raf); A.raf = 0;
    iaCloseBet();
    if (A.ws) { try { A.ws.close(); } catch (e) {} A.ws = null; }
  }

  /* ---------- сеть ---------- */
  function connect() {
    if (!A.open) return;
    if (A.ws && (A.ws.readyState === 0 || A.ws.readyState === 1)) return;
    const t = tgObj();
    if (!t || !t.initData) return status("Открой игру через Telegram", "lose");
    status("Подключаемся к арене…", "");
    let ws;
    try { ws = new WebSocket(WS_URL); } catch (e) { return status("Неверный адрес сервера", "lose"); }
    A.ws = ws; A.ready = false;
    ws.onopen = () => { A.tries = 0; ws.send(JSON.stringify({type: "auth", initData: t.initData})); };
    ws.onmessage = e => { let m; try { m = JSON.parse(e.data); } catch (x) { return; } onMsg(m); };
    ws.onclose = () => {
      A.ready = false; if (A.ws === ws) A.ws = null;
      if (!A.open) return;
      status("Связь потеряна, переподключаюсь…", "lose"); renderPanel();
      A.rt = setTimeout(connect, Math.min(6000, 1000 + A.tries++ * 1000));
    };
    ws.onerror = () => {};
  }

  function onMsg(m) {
    if (m.type === "ready") { A.ready = true; status("На арене ✓ Нажми «Добавить»", ""); renderPanel(); }
    else if (m.type === "balance") { balance = Number(m.balance) || 0; updateBalanceUI(); saveLocal(); }
    else if (m.type === "state") applyState(m);
    else if (m.type === "bet_ok") { setBusy(false); notif("success"); renderPanel(); }
    else if (m.type === "cancel_ok") {
      A.cancelling = false; notif("success");
      status("Ставка отменена, $" + money(m.amount) + " вернулись ✓", "win"); renderPanel();
    }
    else if (m.type === "info") status(m.message, "");
    else if (m.type === "emote") { if (String(m.userid) !== uid()) floatEmo(m.id); }
    else if (m.type === "error") {
      setBusy(false); A.cancelling = false;
      status(m.message, "lose"); notif("error"); renderPanel();
    }
  }

  /* ---------- состояние раунда ---------- */
  function applyState(m) {
    const r = m.round;
    A.off = r.now - Date.now(); A.st = r; A.hist = m.history || [];
    if (r.phase === "countdown" && A.cdKey !== r.id) {
      A.cdKey = r.id; A.cdTotal = Math.max(1000, r.endsAt - now());
    }
    const key = r.id + ":" + r.phase;
    if (key !== A.phaseKey) {
      A.phaseKey = key;
      if (r.phase === "launch") { hapt("medium"); status("🧊 Шарик запущен!", ""); }
      if (r.phase === "result" && r.result && A.shownFor !== r.id) { A.shownFor = r.id; const left = animLeft(r); if (left > 0) setTimeout(() => { if (A.st && A.st.id === r.id) { renderLists(); ticker(); showWinner(r); } }, left); else showWinner(r); }
    }
    renderLists(); renderPanel(); ticker();
  }
  function showWinner(r) {
    const me = String(r.result.winner.userid) === uid(), pay = money(r.result.payout);
    status(me ? "🎉 Ты выиграл +$" + pay + "!" : "Победил " + r.result.winner.name + " · +$" + pay, me ? "win" : "");
    if (me) { burst(120); notif("success"); hapt("heavy"); } else hapt("light");
  }

  // Большой отсчёт в центре, банк, раунд, комиссия — раз в 200 мс
  function ticker() {
    const r = A.st;
    set("ia-pot", "$" + money(r ? r.total : 0));
    set("ia-round", r && r.id ? "#" + String(r.id).slice(0, 6) : "—");
    set("ia-fee", r ? r.fee + "%" : "8%");
    set("ia-count", "(" + (r ? r.players.length : 0) + ")");
    const big = $i("ia-big"), lbl = $i("ia-biglbl");
    if (!big || !lbl) return;
    big.className = "ia-big"; lbl.className = "ia-biglbl";
    if (!r) return;
    if (r.phase === "countdown") {
      const left = Math.max(0, Math.ceil((r.endsAt - now()) / 1000));
      big.textContent = String(left); big.classList.add("on");
      lbl.textContent = "ДО СТАРТА"; lbl.classList.add("on");
    } else if (r.phase === "launch") {
      big.textContent = ""; lbl.textContent = "ИДЁТ РОЗЫГРЫШ"; lbl.classList.add("on");
    } else if (r.phase === "locking") {
      lbl.textContent = "СТАВКИ ЗАКРЫТЫ"; lbl.classList.add("on");
    } else if (r.phase === "result" && r.result && animLeft(r) > 0) {
      big.textContent = ""; lbl.textContent = "ИДЁТ РОЗЫГРЫШ"; lbl.classList.add("on");
    } else if (r.phase === "result" && r.result) {
      big.textContent = r.result.winner.name; big.classList.add("on", "launch");
      lbl.textContent = "ПОБЕДИТЕЛЬ"; lbl.classList.add("on");
    } else {
      lbl.textContent = r.players.length ? "ЖДЁМ ВТОРОГО ИГРОКА" : "ЖДЁМ ИГРОКОВ"; lbl.classList.add("on");
    }
  }

  function avatarHtml(p, size) {
    const bg = p.color || FALLBACK_COLOR;
    const ph = p.photo ? `<img src="${esc(p.photo)}" referrerpolicy="no-referrer" alt="">` : esc(String(p.name || "?").trim().charAt(0).toUpperCase() || "?");
    return `<div class="ia-av" style="background:${bg};width:${size}px;height:${size}px;flex-basis:${size}px">${ph}</div>`;
  }

  function renderLists() {
    const r = A.st;
    // мини-карточки: последний раунд и крупнейший выигрыш из истории
    const last = A.hist[0];
    set("ia-last-name", last ? last.name : "—");
    set("ia-last-val", last ? "+$" + money(last.payout) : "");
    let lucky = null;
    A.hist.forEach(h => { if (!lucky || h.payout > lucky.payout) lucky = h; });
    set("ia-lucky-name", lucky ? lucky.name : "—");
    set("ia-lucky-val", lucky ? "+$" + money(lucky.payout) : "");

    const box = $i("ia-players"), hist = $i("ia-hist");
    if (box) {
      if (!r || !r.players.length) box.innerHTML = '<div class="ia-empty">Пока никто не в арене. Будь первым!</div>';
      else {
        const won = r.result && r.phase === "result" && animLeft(r) <= 0 ? String(r.result.winner.userid) : "";
        box.innerHTML = r.players.map(p => {
          const pct = r.total > 0 ? (p.amount / r.total * 100).toFixed(1) : "0.0";
          const me = String(p.userid) === uid();
          const cls = "ia-row" + (me ? " me" : "") + (won === String(p.userid) ? " won" : "");
          return `<div class="${cls}">${avatarHtml(p, 36)}` +
            `<div class="info"><span class="n">${esc(p.name)}${me ? " (ты)" : ""}</span>` +
            `<span class="sub"><b>${pct}%</b> Шанс</span></div>` +
            `<span class="a">$${money(p.amount)}</span></div>`;
        }).join("");
      }
    }
    if (hist) {
      hist.innerHTML = A.hist.length
        ? A.hist.map(h => `<div class="ia-row"><div class="info"><span class="n">🏆 ${esc(h.name)}</span>` +
          `<span class="sub">банк $${money(h.total)}</span></div><span class="a">+$${money(h.payout)}</span></div>`).join("")
        : '<div class="ia-empty">Раундов ещё не было</div>';
    }
  }

  function renderPanel() {
    const add = $i("ia-add"), cb = $i("ia-cancel"), go = $i("ia-go"), inp = $i("ia-bet-input"), mine = $i("ia-mine");
    if (!add) return;
    const r = A.st, canBet = canBetNow(), m = myRow();
    add.disabled = !canBet || A.busy;
    add.textContent = A.busy ? "ОТПРАВЛЯЕМ…" : "ДОБАВИТЬ";
    if (go) { go.disabled = !canBet || A.busy; go.textContent = A.busy ? "ОТПРАВЛЯЕМ…" : "ПОДТВЕРДИТЬ"; }
    if (inp) inp.disabled = A.busy;
    if (cb) {
      const openNow = !!r && (r.phase === "waiting" || r.phase === "countdown");
      cb.hidden = !(openNow && m); cb.disabled = A.cancelling || A.busy;
    }
    if (mine) {
      const amt = m ? m.amount : 0;
      const share = m && r.total > 0 ? " · шанс " + (m.amount / r.total * 100).toFixed(1) + "%" : "";
      mine.textContent = "Ты в раунде: $" + money(amt) + share;
    }
  }

  /* ---------- стикеры ---------- */
  function buildEmos() {
    const b = $i("ia-emos");
    if (!b || b.dataset.b) return;
    b.dataset.b = "1";
    Object.keys(EMO).forEach(k => {
      const e = document.createElement("button");
      e.type = "button"; e.textContent = EMO[k];
      e.onclick = () => sendEmo(k);
      b.appendChild(e);
    });
  }
  function sendEmo(k) {
    const n = Date.now(); if (n - A.emoLast < 120) return; A.emoLast = n;
    floatEmo(k);
    if (A.ws && A.ws.readyState === 1 && A.ready) A.ws.send(JSON.stringify({type: "emote", id: k}));
    hapt("light");
  }
  function floatEmo(k) {
    const arena = document.querySelector(".ia-arena"); if (!arena || !EMO[k]) return;
    const el = document.createElement("div");
    el.className = "ia-emo"; el.textContent = EMO[k];
    el.style.left = (25 + Math.random() * 50) + "%";
    el.style.top = (10 + Math.random() * 40) + "%";
    arena.appendChild(el);
    setTimeout(() => el.remove(), 1700);
  }

  /* ---------- отрисовка ---------- */
  function photo(url) {
    if (!url) return null;
    if (!A.imgs[url]) { const im = new Image(); im.referrerPolicy = "no-referrer"; im.src = url; A.imgs[url] = im; }
    return A.imgs[url];
  }
  function loop() {
    if (!A.open) { A.raf = 0; return; }
    A.raf = requestAnimationFrame(loop);
    draw();
  }
  function roundRect(x, c, w, h, r) {
    c.beginPath();
    c.moveTo(r, 0); c.lineTo(w - r, 0); c.arcTo(w, 0, w, r, r);
    c.lineTo(w, h - r); c.arcTo(w, h, w - r, h, r);
    c.lineTo(r, h); c.arcTo(0, h, 0, h - r, r);
    c.lineTo(0, r); c.arcTo(0, 0, r, 0, r);
    c.closePath();
  }
  /* ---------- ШАРИК: стрелка → запуск → плавная остановка ----------
     Победителя выбирает сервер. Клиент по id раунда (детерминированно, у всех одинаково)
     подбирает направление и силу запуска так, чтобы шарик остановился в зоне победителя. */
  const SPIN_MS = 1500;                      // стрелка крутится
  const FLY_MS = 7000;                       // полёт шарика ровно 7 секунд
  const ANIM_MS = SPIN_MS + FLY_MS;          // весь розыгрыш: 8.5 с (на сервере launchMs = 8500)
  const BALL_PW = 1.7;                       // профиль торможения: скорость ~ (1-u)^1.7 (чем меньше, тем дольше шарик едет быстро), в конце ровно 0
  function hash32(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return h >>> 0;
  }
  /* ---------- ЗОНЫ: поле делится на многоугольники, площадь зоны = доле ставки ---------- */
  const ZONE_PAL = [["#8cefe3", "#27bcc6"], ["#fbb4da", "#f06aa8"], ["#fde68a", "#f2a516"], ["#cbbcff", "#8a63f2"],
    ["#9df0b4", "#22b45a"], ["#fdc08a", "#f26d1d"], ["#fda4a4", "#e24343"], ["#a5d8ff", "#3b82f6"]];
  function clipPoly(p, nx, ny, c) {
    const out = [];
    for (let i = 0; i < p.length; i++) {
      const a = p[i], b = p[(i + 1) % p.length], da = nx * a[0] + ny * a[1] - c, db = nx * b[0] + ny * b[1] - c;
      if (da <= 0) out.push(a);
      if ((da < 0 && db > 0) || (da > 0 && db < 0)) { const t = da / (da - db); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
    }
    return out;
  }
  function polyArea(p) { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; }
  // Режет выпуклый многоугольник наклонной линией: первая часть получает долю frac площади
  function splitPoly(p, frac, rnd) {
    if (p.length < 3) return [p, p];
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    p.forEach(q => { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); });
    const ang = ((x1 - x0) >= (y1 - y0) ? 0 : Math.PI / 2) + (rnd() - 0.5) * 0.6, nx = Math.cos(ang), ny = Math.sin(ang);
    let lo = 1e9, hi = -1e9;
    p.forEach(q => { const d = nx * q[0] + ny * q[1]; lo = Math.min(lo, d); hi = Math.max(hi, d); });
    const target = polyArea(p) * frac;
    for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (polyArea(clipPoly(p, nx, ny, mid)) < target) lo = mid; else hi = mid; }
    const c = (lo + hi) / 2;
    return [clipPoly(p, nx, ny, c), clipPoly(p, -nx, -ny, -c)];
  }
  function layoutZones(players, seed) {
    const rnd = rng(seed), out = new Array(players.length);
    (function rec(idx, poly) {
      if (idx.length === 1) { out[idx[0]] = poly; return; }
      const sum = idx.reduce((s, i) => s + players[i].amount, 0);
      let acc = 0, k = 1, best = 1e18;
      for (let j = 1; j < idx.length; j++) { acc += players[idx[j - 1]].amount; const d = Math.abs(acc - sum / 2); if (d < best) { best = d; k = j; } }
      const left = idx.slice(0, k), right = idx.slice(k);
      const two = splitPoly(poly, left.reduce((s, i) => s + players[i].amount, 0) / sum, rnd);
      rec(left, two[0]); rec(right, two[1]);
    })(players.map((p, i) => i), [[0, 0], [CW, 0], [CW, CH], [0, CH]]);
    return out;
  }
  function zoneInfo(p) {
    let a = 0, cx = 0, cy = 0;
    for (let i = 0; i < p.length; i++) { const u = p[i], v = p[(i + 1) % p.length], f = u[0] * v[1] - v[0] * u[1]; a += f; cx += (u[0] + v[0]) * f; cy += (u[1] + v[1]) * f; }
    if (p.length < 3 || Math.abs(a) < 1e-6) return {poly: p, cx: CX, cy: CY, r: 0, sgn: 1};
    cx /= 3 * a; cy /= 3 * a;
    const sgn = a > 0 ? 1 : -1;
    let m = 1e9;
    for (let i = 0; i < p.length; i++) {
      const u = p[i], v = p[(i + 1) % p.length], ex = v[0] - u[0], ey = v[1] - u[1], L = Math.hypot(ex, ey);
      if (L > 1e-6) m = Math.min(m, sgn * (ex * (cy - u[1]) - ey * (cx - u[0])) / L);
    }
    return {poly: p, cx: cx, cy: cy, r: Math.max(0, m), sgn: sgn};
  }
  function zonesOf(r) {
    const key = r.id + "|" + r.players.map(p => p.userid + ":" + p.amount).join(",");
    if (!A.zn || A.zn.key !== key) A.zn = {key: key, list: layoutZones(r.players, hash32(String(r.id))).map(zoneInfo)};
    return A.zn.list;
  }
  // В какой зоне точка и насколько далеко она от границы зоны (в пикселях)
  function zoneAt(r, x, y) {
    const zs = zonesOf(r);
    for (let i = 0; i < zs.length; i++) {
      const p = zs[i].poly; let m = 1e9;
      for (let j = 0; j < p.length; j++) {
        const u = p[j], v = p[(j + 1) % p.length], ex = v[0] - u[0], ey = v[1] - u[1], L = Math.hypot(ex, ey);
        if (L > 1e-6) m = Math.min(m, zs[i].sgn * (ex * (y - u[1]) - ey * (x - u[0])) / L);
      }
      if (p.length > 2 && m >= 0) return {i: i, m: m};
    }
    return {i: -1, m: 0};
  }
  function flyOnce(ang, dist, N) {
    const T = N / 60, v0 = dist * (BALL_PW + 1) / T, dt = 1 / 60;
    const lo = BALL_R, hiX = CW - BALL_R, hiY = CH - BALL_R;
    const traj = new Float32Array((N + 1) * 2);
    let x = CX, y = CY, vx = Math.cos(ang), vy = Math.sin(ang);
    traj[0] = x; traj[1] = y;
    for (let f = 1; f <= N; f++) {
      const sp = v0 * Math.pow(1 - (f - 1) / N, BALL_PW);
      x += vx * sp * dt; y += vy * sp * dt;
      if (x < lo)  { x = lo + (lo - x);  vx = Math.abs(vx); }
      if (x > hiX) { x = hiX - (x - hiX); vx = -Math.abs(vx); }
      if (y < lo)  { y = lo + (lo - y);  vy = Math.abs(vy); }
      if (y > hiY) { y = hiY - (y - hiY); vy = -Math.abs(vy); }
      traj[f * 2] = x; traj[f * 2 + 1] = y;
    }
    return traj;
  }
  // Быстрый прогон: только конечная точка (без записи пути), для подбора направления
  function flyEnd(ang, dist, N, out) {
    const T = N / 60, v0 = dist * (BALL_PW + 1) / T, dt = 1 / 60, lo = BALL_R, hiX = CW - BALL_R, hiY = CH - BALL_R;
    let x = CX, y = CY, vx = Math.cos(ang), vy = Math.sin(ang);
    for (let f = 1; f <= N; f++) {
      const q = 1 - (f - 1) / N, sp = v0 * Math.pow(q, BALL_PW) * dt;
      x += vx * sp; y += vy * sp;
      if (x < lo)  { x = 2 * lo - x;  vx = Math.abs(vx); }
      if (x > hiX) { x = 2 * hiX - x; vx = -Math.abs(vx); }
      if (y < lo)  { y = 2 * lo - y;  vy = Math.abs(vy); }
      if (y > hiY) { y = 2 * hiY - y; vy = -Math.abs(vy); }
    }
    out.x = x; out.y = y;
  }
  function buildSim(r, winIdx, N) {
    const rnd = rng(hash32(String(r.id) + "|" + r.players.map(p => p.userid + ":" + p.amount).join(",")));
    const plan = [[BALL_R, 500], [4, 500], [0, 1200]], pt = {x: 0, y: 0};
    for (let mi = 0; mi < plan.length; mi++) {
      for (let k = 0; k < plan[mi][1]; k++) {
        const ang = rnd() * TAU, dist = 1500 + rnd() * 900;
        flyEnd(ang, dist, N, pt);
        const z = zoneAt(r, pt.x, pt.y);
        if (z.i === winIdx && z.m >= plan[mi][0]) return {traj: flyOnce(ang, dist, N), ang: ang, N: N};
      }
    }
    // крайний случай (очень узкая зона): дотягиваем шарик до центра зоны победителя
    const ang = rnd() * TAU, traj0 = flyOnce(ang, 1800, N), n0 = traj0.length / 2, EXTRA = 45;
    const zc = zonesOf(r)[winIdx], tx = zc.cx, ty = zc.cy;
    const fx = traj0[(n0 - 1) * 2], fy = traj0[(n0 - 1) * 2 + 1];
    const traj = new Float32Array((n0 + EXTRA) * 2);
    traj.set(traj0);
    for (let e = 1; e <= EXTRA; e++) { const u = easeOut(e / EXTRA); traj[(n0 - 1 + e) * 2] = fx + (tx - fx) * u; traj[(n0 - 1 + e) * 2 + 1] = fy + (ty - fy) * u; }
    return {traj: traj, ang: ang, N: N + EXTRA};
  }
  function getSim(r) {
    if (!r || !r.result || !r.result.winner || !r.players || !r.players.length || !(r.total > 0)) return null;
    const winIdx = r.players.findIndex(p => String(p.userid) === String(r.result.winner.userid));
    if (winIdx < 0) return null;
    const spinMs = SPIN_MS, flyMs = FLY_MS;
    const key = r.id + "|" + r.result.winner.userid;
    if (!A.sim || A.sim.key !== key) {
      const s = buildSim(r, winIdx, Math.round(flyMs / FRAME_MS));
      A.sim = {key: key, spinMs: spinMs, flyMs: flyMs, traj: s.traj, ang: s.ang, N: s.N};
    }
    return A.sim;
  }
  function animStart(r) { return r.launchEndsAt - r.launchMs; }
  // Победитель «раскрыт» только когда шарик остановился
  function animLeft(r) { return r && r.phase === "result" ? Math.max(0, animStart(r) + ANIM_MS - now()) : 0; }
  // Состояние шарика: появление → вращение стрелки → полёт → остановка. До запуска шарика нет.
  function ballPos(r, t) {
    if (!r || !(r.phase === "launch" || r.phase === "result")) return null;
    const sim = getSim(r);
    if (!sim) return null;
    const n = sim.traj.length / 2;
    const el = Math.max(0, t - animStart(r));
    if (el < sim.spinMs) {
      const u = clamp(el / sim.spinMs);
      const arrow = sim.ang - TAU * 4 * Math.pow(1 - u, 3);       // быстро крутится и замедляется на нужном направлении
      const pop = clamp(el / 260), scale = pop < 1 ? 1 + Math.sin(pop * Math.PI) * 0.25 : 1;
      return {x: CX, y: CY, mode: "spin", arrow: arrow, arrowA: 1, scale: pop * scale, i: 0, f: 0};
    }
    const f = Math.min(n - 1, (el - sim.spinMs) / FRAME_MS);
    const i = Math.floor(f), k = Math.min(n - 1, i + 1), u = f - i;
    return {
      x: sim.traj[i * 2] + (sim.traj[k * 2] - sim.traj[i * 2]) * u,
      y: sim.traj[i * 2 + 1] + (sim.traj[k * 2 + 1] - sim.traj[i * 2 + 1]) * u,
      mode: f >= n - 1 ? "rest" : "fly", arrow: sim.ang, arrowA: clamp(1 - f / 9), scale: 1, i: i, f: f
    };
  }
  function draw() {
    const c = $i("ia-canvas");
    if (!c || !c.width) return;
    const x = c.getContext("2d"), t = now(), r = A.st;
    x.setTransform(A.dpr, 0, 0, A.dpr, 0, 0);
    x.clearRect(0, 0, CW, CH);
    x.save();
    roundRect(x, x, CW, CH, CORNER); x.clip();
    const bg = x.createLinearGradient(0, 0, 0, CH);
    bg.addColorStop(0, "#22d3ee"); bg.addColorStop(1, "#0e7fa0");
    x.fillStyle = bg; x.fillRect(0, 0, CW, CH);
    drawZones(x, r);
    drawLabels(x, r);
    drawBall(x, r, t);
    roundRect(x, x, CW, CH, CORNER); x.lineWidth = 6; x.strokeStyle = "#fff"; x.stroke();   // белая рамка поля
    x.restore();
    drawFx(x);
  }
  function polyPath(x, p) { x.beginPath(); for (let i = 0; i < p.length; i++) { if (i) x.lineTo(p[i][0], p[i][1]); else x.moveTo(p[i][0], p[i][1]); } x.closePath(); }
  // Узор из летучих мышей для своей зоны (плитка рисуется один раз)
  function batPattern(x) {
    if (A.bat) return A.bat;
    const c = document.createElement("canvas"); c.width = 64; c.height = 56;
    const g = c.getContext("2d");
    g.fillStyle = "rgba(255,255,255,.26)";
    const half = () => {
      g.beginPath(); g.moveTo(0, -3); g.lineTo(-2, -8); g.lineTo(-3.5, -3.5);
      g.quadraticCurveTo(-8, -7, -14, -3); g.quadraticCurveTo(-11, 0, -11.5, 6);
      g.quadraticCurveTo(-8, 3, -6.5, 7); g.quadraticCurveTo(-4, 4, 0, 9); g.closePath(); g.fill();
    };
    [[16, 14], [48, 42]].forEach(q => { g.save(); g.translate(q[0], q[1]); half(); g.scale(-1, 1); half(); g.restore(); });
    return (A.bat = x.createPattern(c, "repeat"));
  }
  // Зоны: каждая — многоугольник с площадью по доле ставки, белые границы, своя зона синяя с узором
  function drawZones(x, r) {
    x.save();
    if (!r || !r.players.length || !(r.total > 0)) {
      const g = x.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, "#4bbcff"); g.addColorStop(1, "#1a8fe8");
      x.fillStyle = g; x.fillRect(0, 0, CW, CH); x.fillStyle = batPattern(x); x.fillRect(0, 0, CW, CH);
      x.restore(); return;
    }
    const zs = zonesOf(r), me = uid();
    const won = r.result && r.phase === "result" && animLeft(r) <= 0 ? String(r.result.winner.userid) : null;
    r.players.forEach((p, i) => {
      const z = zs[i], mine = String(p.userid) === me, pal = ZONE_PAL[i % ZONE_PAL.length];
      let y0 = 1e9, y1 = -1e9; z.poly.forEach(q => { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); });
      const g = x.createLinearGradient(0, y0, 0, y1 + 1);
      if (mine) { g.addColorStop(0, "#47bbff"); g.addColorStop(1, "#1a98ff"); } else { g.addColorStop(0, pal[0]); g.addColorStop(1, pal[1]); }
      polyPath(x, z.poly); x.fillStyle = g; x.fill();
      if (mine) { x.fillStyle = batPattern(x); x.fill(); }
    });
    x.lineJoin = "round"; x.lineWidth = 2.5; x.strokeStyle = "#fff";
    r.players.forEach((p, i) => { polyPath(x, zs[i].poly); x.stroke(); });
    if (won) {
      r.players.forEach((p, i) => { if (String(p.userid) !== won) { polyPath(x, zs[i].poly); x.fillStyle = "rgba(6,14,34,.55)"; x.fill(); } });
      r.players.forEach((p, i) => {
        if (String(p.userid) === won) { polyPath(x, zs[i].poly); x.lineWidth = 5; x.strokeStyle = "#fde047"; x.shadowColor = "#fde047"; x.shadowBlur = 12; x.stroke(); }
      });
    }
    x.restore();
  }
  // Подписи: у чужих зон — аватар (фото или буква), у своей — плашка «Ты»; проценты там, где хватает места
  function drawLabels(x, r) {
    if (!r || !r.players.length || !(r.total > 0)) return;
    const zs = zonesOf(r), me = uid();
    r.players.forEach((p, i) => {
      const z = zs[i];
      if (z.r < 13) return;
      const mine = String(p.userid) === me, pct = (p.amount / r.total * 100).toFixed(0) + "%";
      let by;
      if (mine) {
        x.save(); x.font = "900 14px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle";
        const w = Math.max(46, x.measureText("Ты").width + 26), h = 24;
        x.translate(z.cx - w / 2, z.cy - h / 2);
        x.shadowColor = "rgba(0,0,0,.25)"; x.shadowBlur = 8; roundRect(x, x, w, h, h / 2);
        x.fillStyle = "rgba(255,255,255,.94)"; x.fill(); x.shadowBlur = 0;
        x.fillStyle = "#0f2a4a"; x.fillText("Ты", w / 2, h / 2 + 1);
        x.restore(); by = 12;
      } else {
        const ar = clamp(z.r * 0.6, 12, 64);
        x.save();
        x.beginPath(); x.arc(z.cx, z.cy, ar + 2.5, 0, TAU); x.fillStyle = "rgba(255,255,255,.9)"; x.fill();
        x.beginPath(); x.arc(z.cx, z.cy, ar, 0, TAU); x.clip();
        x.fillStyle = p.color || FALLBACK_COLOR; x.fillRect(z.cx - ar, z.cy - ar, ar * 2, ar * 2);
        const img = p.photo ? photo(p.photo) : null;
        if (img && img.complete && img.naturalWidth) x.drawImage(img, z.cx - ar, z.cy - ar, ar * 2, ar * 2);
        else {
          x.fillStyle = "#fff"; x.font = "800 " + Math.round(ar * 1.1) + "px system-ui, sans-serif";
          x.textAlign = "center"; x.textBaseline = "middle";
          x.fillText(String(p.name || "?").trim().charAt(0).toUpperCase() || "?", z.cx, z.cy + ar * 0.06);
        }
        x.restore(); by = ar;
      }
      if (z.r > by + 26) {
        x.save(); x.font = "900 12px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle";
        x.lineWidth = 3; x.strokeStyle = "rgba(0,0,0,.45)"; x.strokeText(pct, z.cx, z.cy + by + 14);
        x.fillStyle = "#fff"; x.fillText(pct, z.cx, z.cy + by + 14); x.restore();
      }
    });
  }
  function drawBall(x, r, t) {
    const b = ballPos(r, t);
    if (!b) return;                                   // до запуска шарика нет
    const sim = A.sim;
    // след за шариком
    if (b.mode === "fly" && sim) {
      for (let k = 1; k <= 14; k++) {
        const j = b.i - k * 2; if (j < 0) break;
        x.save(); x.globalAlpha = 0.28 * (1 - k / 15);
        x.beginPath(); x.arc(sim.traj[j * 2], sim.traj[j * 2 + 1], BALL_R * (1 - k / 22), 0, TAU);
        x.fillStyle = "#fff"; x.fill(); x.restore();
      }
    }
    // стрелка направления (только пока шарик не запущен)
    if (b.arrowA > 0.02 && b.scale > 0.6) {
      x.save(); x.globalAlpha = b.arrowA;
      x.translate(b.x, b.y); x.rotate(b.arrow);
      x.shadowColor = "rgba(0,0,0,.45)"; x.shadowBlur = 6;
      x.strokeStyle = "#fff"; x.fillStyle = "#fff"; x.lineWidth = 3.5; x.lineCap = "round";
      const s0 = BALL_R + 5, s1 = BALL_R + 26;
      x.beginPath(); x.moveTo(s0, 0); x.lineTo(s1 - 3, 0); x.stroke();
      x.beginPath(); x.moveTo(s1 + 7, 0); x.lineTo(s1 - 5, -7); x.lineTo(s1 - 5, 7); x.closePath(); x.fill();
      x.restore();
    }
    // сам шарик: кольцо с плюсом, как на макете
    x.save();
    x.translate(b.x, b.y); x.scale(b.scale, b.scale);
    x.shadowColor = "rgba(0,0,0,.35)"; x.shadowBlur = 8;
    x.beginPath(); x.arc(0, 0, BALL_R, 0, TAU); x.fillStyle = "rgba(255,255,255,.22)"; x.fill();
    x.shadowBlur = 0; x.lineWidth = 2.6; x.strokeStyle = "#fff"; x.stroke();
    x.lineCap = "round"; x.lineWidth = 2.2; x.beginPath();
    x.moveTo(-4.5, 0); x.lineTo(4.5, 0); x.moveTo(0, -4.5); x.lineTo(0, 4.5); x.stroke();
    x.restore();
  }
  function burst(n) {
    const cols = ["#fde047", "#67e8f9", "#f472b6", "#34d399", "#ffffff"];
    for (let i = 0; i < n; i++) {
      A.fx.push({x: CX + (Math.random() - 0.5) * 80, y: CY, vx: (Math.random() - 0.5) * 6, vy: -Math.random() * 7 - 2,
        rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, life: 1, c: cols[i % cols.length]});
    }
  }
  function drawFx(x) {
    A.fx = A.fx.filter(p => p.life > 0);
    A.fx.forEach(p => {
      p.vy += 0.2; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= 0.012;
      x.save(); x.globalAlpha = Math.max(0, p.life);
      x.translate(p.x, p.y); x.rotate(p.rot);
      x.fillStyle = p.c; x.fillRect(-3, -2, 6, 4); x.restore();
    });
  }

  /* ---------- кнопки для HTML ---------- */
  window.pvOpen = open;
  window.pvClose = close;
  window.pvBet = placeBet;
  window.pvCancelBet = cancelBet;
  window.pvSetBet = v => setBet(v);
  window.pvAdd = d => setBet(getBet() + d);
  window.pvBetMul = f => setBet(getBet() * f);
  window.pvBetMax = () => setBet(Math.min(balance, 1));
  window.pvSet = v => setBet(v);
  window.pvUI = renderPanel;
  window.pvSendEmo = sendEmo;
  window.iaOpenBet = iaOpenBet;
  window.iaCloseBet = iaCloseBet;
  window.iaToggleHelp = () => { const h = $i("ia-help"); if (h) h.hidden = !h.hidden; };
})();

</script>
<style id="fix-v30">
/* === Тёмная тема: нижняя часть экрана (под коротким содержимым) тоже тёмная === */
html.dark,html:has(body.dark){background:#171c23!important;background-image:none!important}
html body.dark{min-height:100vh;min-height:100dvh}
html body.dark::after{background:none!important}
/* === Светлая тема: апгрейд — та же компоновка и «кнопки с объёмом», что в тёмной, но в светлой палитре === */
body:not(.dark) #screen-upgrade .game-top-bar{padding:10px 14px!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:10px}
body:not(.dark) #screen-upgrade .game-back-btn{font-size:15px!important;font-weight:900!important;border-radius:14px!important;padding:10px 16px!important;color:#101c2a!important;background:#ffffff!important;border:1px solid #6ba7ec!important;box-shadow:0 4px 0 #4a90e1!important}
body:not(.dark) #screen-upgrade .game-back-btn:active{transform:translateY(3px);box-shadow:0 1px 0 #4a90e1!important}
body:not(.dark) #screen-upgrade .balance{border-radius:14px!important;background:#ffffff!important;border:1px solid #6ba7ec!important;box-shadow:0 4px 0 #4a90e1!important}
body:not(.dark) #screen-upgrade #u2{max-width:520px;margin:0 auto;padding:12px 12px 110px;color:#101c2a!important}
body:not(.dark) #screen-upgrade #u2 .u2-stage{display:grid!important;grid-template-columns:1fr 1fr!important;grid-template-areas:"ring ring" "src dst"!important;gap:12px!important;padding:14px!important;border-radius:26px!important;background:linear-gradient(160deg,#d5e6f9,#aacdf4 60%,#88b9f0)!important;border:1px solid #6ba7ec!important;box-shadow:0 10px 0 #599be6,0 20px 36px rgba(19,85,160,.22)!important}
body:not(.dark) #screen-upgrade #u2 .u2-ringwrap{grid-area:ring!important;max-width:280px!important;width:100%!important;justify-self:center!important;margin:6px auto!important;filter:drop-shadow(0 0 22px rgba(28,121,227,.3))}
body:not(.dark) #screen-upgrade #u2 .u2-track{stroke:#a0c5f1!important;stroke-width:14px}
body:not(.dark) #screen-upgrade #u2 .u2-arc{stroke:#1c79e3!important;stroke-width:14px!important}
body:not(.dark) #screen-upgrade #u2 .u2-ringwrap.won .u2-arc{stroke:#16a34a!important}
body:not(.dark) #screen-upgrade #u2 .u2-ringwrap.lost .u2-arc{stroke:#e11d48!important}
body:not(.dark) #screen-upgrade #u2 .u2-pct{font-size:44px!important;font-weight:950!important;color:#101c2a!important;text-shadow:0 0 18px rgba(28,121,227,.35)!important}
body:not(.dark) #screen-upgrade #u2 .u2-cap{font-size:11px!important;letter-spacing:.14em!important;color:#104889!important;margin-top:6px}
body:not(.dark) #screen-upgrade #u2 .u2-rotor i{border-top-color:#101c2a!important}
body:not(.dark) #screen-upgrade #u2-src{grid-area:src!important}
body:not(.dark) #screen-upgrade #u2-dst{grid-area:dst!important}
body:not(.dark) #screen-upgrade #u2 .u2-side{min-height:170px!important;border-radius:20px!important;background:#ffffff!important;border:1px solid #6ba7ec!important;box-shadow:0 6px 0 #599be6,inset 0 1px 0 rgba(255,255,255,.9)!important;color:#101c2a!important;padding:10px!important}
body:not(.dark) #screen-upgrade #u2 .u2-lab{color:#104889!important;font-size:10px!important;letter-spacing:.14em!important}
body:not(.dark) #screen-upgrade #u2 .u2-nm{color:#101c2a!important;font-size:13px!important}
body:not(.dark) #screen-upgrade #u2 .u2-pr{color:#1869c6!important;font-size:16px!important}
body:not(.dark) #screen-upgrade #u2 .u2-ic{width:82px!important;height:82px!important}
body:not(.dark) #screen-upgrade #u2 .u2-empty{color:#215ea3!important}
body:not(.dark) #screen-upgrade #u2 .u2-bet button{width:30px!important;height:30px!important;border-radius:10px!important;background:#c8def8!important;color:#101c2a!important;border:1px solid #599be6!important;box-shadow:0 3px 0 #4a90e1!important}
body:not(.dark) #screen-upgrade #u2 .u2-bet input{background:#ffffff!important;color:#101c2a!important;border:1px solid #599be6!important;border-radius:10px!important;width:78px!important;font-size:15px!important;font-weight:900!important}
body:not(.dark) #screen-upgrade #u2 .u2-mults{background:#ffffff!important;border:1px solid #6ba7ec!important;border-radius:16px!important;margin:14px 0 10px!important;box-shadow:0 5px 0 #599be6!important}
body:not(.dark) #screen-upgrade #u2 .u2-mults button{color:#104889!important;font-size:14px!important;font-weight:950!important}
body:not(.dark) #screen-upgrade #u2 .u2-mults button.on{background:linear-gradient(180deg,#60a1eb,#3286e5)!important;color:#041325!important;border-radius:12px!important}
body:not(.dark) #screen-upgrade #u2 .u2-go{padding:18px!important;border:none!important;border-radius:20px!important;font-size:18px!important;font-weight:950!important;letter-spacing:.04em;color:#041325!important;background:linear-gradient(180deg,#60a1eb,#3286e5)!important;box-shadow:0 7px 0 #13529b,0 14px 22px rgba(50,134,229,.35)!important;transition:transform .08s,box-shadow .08s}
body:not(.dark) #screen-upgrade #u2 .u2-go:active{transform:translateY(5px);box-shadow:0 2px 0 #13529b!important}
body:not(.dark) #screen-upgrade #u2 .u2-go:disabled{background:linear-gradient(180deg,#b3d1f3,#89b5e8)!important;color:#215ea3!important;box-shadow:0 5px 0 #5a90cf!important}
body:not(.dark) #screen-upgrade #u2 .u2-msg{color:#104889!important}
body:not(.dark) #screen-upgrade #u2 .u2-ch h3{color:#101c2a!important;font-size:15px!important}
body:not(.dark) #screen-upgrade #u2 .u2-ch button,body:not(.dark) #screen-upgrade #u2 .u2-ch input{background:#c8def8!important;color:#10325a!important;border:1px solid #599be6!important;border-radius:12px!important}
body:not(.dark) #screen-upgrade #u2 .u2-t{background:#ffffff!important;border:1px solid #6ba7ec!important;border-radius:16px!important;color:#101c2a!important;box-shadow:0 4px 0 #599be6!important}
body:not(.dark) #screen-upgrade #u2 .u2-t.sel{border-color:#1c79e3!important;box-shadow:0 0 0 2px #1c79e3,0 4px 0 #599be6!important}
</style>
<style id="prime-blue">
:root{--p-ink:#14284d;--p-mute:#5d79a6;--p-acc:#4a82df;--p-acc2:#2f5fc4;--p-glass:rgba(255,255,255,.58);--p-edge:rgba(255,255,255,.9);--p-sh:0 10px 30px rgba(60,110,200,.18)}
html,html body{background:linear-gradient(180deg,#e3f3ff 0%,#b9dcf8 45%,#8fbff0 100%) fixed!important;color:var(--p-ink)!important;font-family:'Manrope',Inter,-apple-system,"Segoe UI",Roboto,sans-serif!important}
html body::before{background:radial-gradient(circle,rgba(255,255,255,.75),transparent 70%)!important}
html body h1,html body h2,html body h3,html body b,html body strong{color:inherit}
/* шапка и нижняя панель */
html body header#main-header{margin:10px 12px 0!important;top:8px!important;height:60px!important;border-radius:24px!important;background:var(--p-glass)!important;border:1.5px solid var(--p-edge)!important;box-shadow:var(--p-sh)!important;backdrop-filter:blur(18px)!important;-webkit-backdrop-filter:blur(18px)!important}
html body header#main-header::before,html body header#main-header::after{display:none!important}
html body .top-balance,html body .balance{background:rgba(255,255,255,.75)!important;border:1.5px solid var(--p-edge)!important;color:var(--p-ink)!important;border-radius:18px!important;box-shadow:0 4px 14px rgba(60,110,200,.14)!important}
html body .top-username,html body .logo{color:var(--p-ink)!important}
html body nav#main-nav{position:fixed!important;left:50%!important;right:auto!important;transform:translateX(-50%)!important;width:calc(100% - 24px)!important;max-width:536px!important;bottom:calc(12px + env(safe-area-inset-bottom,0px))!important;display:flex!important;gap:4px!important;padding:8px!important;border-radius:32px!important;background:var(--p-glass)!important;border:1.5px solid var(--p-edge)!important;box-shadow:0 12px 36px rgba(60,110,200,.25)!important;backdrop-filter:blur(20px)!important;-webkit-backdrop-filter:blur(20px)!important}
html body nav#main-nav button{flex:1!important;border:0!important;border-radius:24px!important;background:transparent!important;color:var(--p-mute)!important;font-weight:800!important;font-size:10px!important;box-shadow:none!important;padding:8px 0!important}
html body nav#main-nav button.active{background:rgba(255,255,255,.92)!important;color:var(--p-acc2)!important;box-shadow:0 4px 14px rgba(60,110,200,.22)!important}
html body main{padding-bottom:120px!important}
/* карточки-стекло */
html body .panel,html body .promo-card,html body .prof-sec>div,html body .ia-card,html body .ia-mini,html body .ia-sheet,html body .cs-card,html body .case-card,html body .inv-card,html body .snd-card{background:var(--p-glass)!important;border:1.5px solid var(--p-edge)!important;border-radius:26px!important;box-shadow:var(--p-sh)!important;color:var(--p-ink)!important;backdrop-filter:blur(14px)!important;-webkit-backdrop-filter:blur(14px)!important}
html body .prof-row{background:var(--p-glass)!important;border:1.5px solid var(--p-edge)!important;border-radius:22px!important;color:var(--p-ink)!important;box-shadow:0 6px 18px rgba(60,110,200,.12)!important;font-weight:800!important}
html body .prof-row.open{background:rgba(255,255,255,.9)!important}
html body .games-header,html body .hub-label{color:var(--p-ink)!important;font-weight:800!important}
/* главная: ровная сетка игр */
html body .hub-banner,html body .hub-hero{border-radius:28px!important;overflow:hidden!important;border:2px solid var(--p-edge)!important;box-shadow:var(--p-sh)!important;height:132px!important;margin:0 0 12px!important;background:var(--p-glass)!important}
html body .hub-banner img,html body .hub-hero img{width:100%!important;height:100%!important;object-fit:cover!important;display:block!important}
html body .games-grid{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:12px!important}
html body .game-card{aspect-ratio:1/1!important;border-radius:26px!important;overflow:hidden!important;border:2px solid var(--p-edge)!important;box-shadow:var(--p-sh)!important;background:var(--p-glass)!important;padding:0!important}
html body .game-card img{width:100%!important;height:100%!important;object-fit:cover!important;display:block!important}
/* кнопки */
html body .primary,html body .primary.gold{background:linear-gradient(180deg,#72a9f2,#3b6fd0)!important;color:#fff!important;border:0!important;border-radius:18px!important;font-weight:800!important;box-shadow:0 8px 20px rgba(59,111,208,.35)!important}
html body .primary.green{background:linear-gradient(180deg,#5fd0e6,#2b9bd1)!important}
html body .primary.red{background:linear-gradient(180deg,#ff8a9b,#e0455e)!important}
html body .primary:disabled{opacity:.55!important}
html body input,html body select,html body textarea{background:rgba(255,255,255,.85)!important;color:var(--p-ink)!important;border:1.5px solid rgba(120,170,235,.55)!important;border-radius:14px!important}
html body input::placeholder{color:#8aa6d0!important}
/* экраны игр: везде голубой */
html body .game-screen{background:linear-gradient(180deg,#e3f3ff 0%,#b9dcf8 50%,#8fbff0 100%)!important;color:var(--p-ink)!important}
html body .game-screen .game-top-bar,html body #screen-pvp .ia-top{background:var(--p-glass)!important;border:0!important;border-bottom:1.5px solid var(--p-edge)!important;backdrop-filter:blur(16px)!important;-webkit-backdrop-filter:blur(16px)!important;box-shadow:0 6px 20px rgba(60,110,200,.12)!important}
html body .game-screen .game-back-btn{background:rgba(255,255,255,.85)!important;color:var(--p-acc2)!important;border:1.5px solid var(--p-edge)!important;border-radius:16px!important;font-weight:800!important;box-shadow:0 4px 12px rgba(60,110,200,.14)!important}
html body .game-screen .ia-top-title,html body .game-screen .game-title{color:var(--p-ink)!important;font-weight:800!important}
html body .game-screen small,html body .game-screen .mx-row small{color:var(--p-mute)!important}
html body .game-screen .mx-bal{background:rgba(255,255,255,.8)!important;color:var(--p-ink)!important}
/* ледяная арена */
html body .ia-arena{border-radius:30px!important;border:2px solid var(--p-edge)!important;background:radial-gradient(circle at 50% 40%,#f4fbff,#cfe6fb)!important;box-shadow:var(--p-sh)!important}
html body .ia-add,html body .ia-confirm{background:linear-gradient(180deg,#72a9f2,#3b6fd0)!important;color:#fff!important;border:0!important;border-radius:20px!important;font-weight:800!important;box-shadow:0 8px 20px rgba(59,111,208,.35)!important}
html body .ia-cancel{background:rgba(255,255,255,.85)!important;color:#d23f58!important;border:1.5px solid var(--p-edge)!important;border-radius:20px!important}
html body .ia-quick{display:grid!important;grid-template-columns:repeat(5,1fr)!important;gap:8px!important}
html body .ia-quick button{background:rgba(255,255,255,.85)!important;color:var(--p-acc2)!important;border:1.5px solid var(--p-edge)!important;border-radius:14px!important;font-weight:800!important;padding:10px 0!important}
html body .ia-status,html body .ia-info-row,html body .ia-note,html body .ia-card-h,html body .ia-help-card{color:var(--p-ink)!important}
html body .ia-help-card{background:rgba(255,255,255,.7)!important;border-radius:18px!important}
/* мины, апгрейд, ракетка, рулетка, змейка, туча: светлые панели и текст */
html body #screen-mines .mx-board button,html body #screen-mines .mx-cell{border-radius:16px!important}
html body #screen-upgrade #u2,html body #screen-crash,html body #screen-roulette,html body #screen-snake,html body #screen-mines{color:var(--p-ink)!important}
html body #screen-upgrade #u2 .u2-side,html body #screen-upgrade #u2 .u2-t,html body #screen-upgrade #u2 .u2-mults,html body #screen-mines .mx-card,html body #screen-mines .mx-panel,html body #screen-mines .mx-row,html body #screen-roulette .panel,html body #screen-crash .panel{background:var(--p-glass)!important;border:1.5px solid var(--p-edge)!important;border-radius:22px!important;box-shadow:var(--p-sh)!important;color:var(--p-ink)!important}
html body #screen-upgrade #u2 .u2-nm,html body #screen-upgrade #u2 .u2-ch h3,html body #screen-upgrade #u2 .u2-pct{color:var(--p-ink)!important;text-shadow:none!important}
html body #screen-upgrade #u2 .u2-lab,html body #screen-upgrade #u2 .u2-cap,html body #screen-upgrade #u2 .u2-msg{color:var(--p-mute)!important}
html body #screen-upgrade #u2 .u2-track{stroke:#c3dcf6!important}
html body #screen-upgrade #u2 .u2-arc{stroke:#4a82df!important}
html body #screen-upgrade #u2 .u2-go{background:linear-gradient(180deg,#72a9f2,#3b6fd0)!important;color:#fff!important;border:0!important;border-radius:20px!important;box-shadow:0 8px 20px rgba(59,111,208,.35)!important}
html body #screen-upgrade #u2 .u2-mults button.on{background:linear-gradient(180deg,#72a9f2,#3b6fd0)!important;color:#fff!important}
/* вкладка «Звук и музыка» */
.snd-card{padding:16px!important;margin-top:10px;text-align:left}
.snd-head{display:flex;flex-direction:column;gap:2px;margin-bottom:12px}
.snd-head b{font-size:17px;font-weight:800}.snd-head small{color:var(--p-mute);font-weight:700}
.snd-item{display:flex;align-items:center;gap:12px;padding:12px;margin-top:8px;border-radius:20px;background:rgba(255,255,255,.7);border:1.5px solid var(--p-edge)}
.snd-ic{width:42px;height:42px;display:flex;align-items:center;justify-content:center;border-radius:14px;background:linear-gradient(180deg,#d8eaff,#b4d3f7);font-size:21px;flex:none}
.snd-tx{flex:1;min-width:0;display:flex;flex-direction:column}.snd-tx b{font-size:14px;font-weight:800}.snd-tx small{font-size:11px;color:var(--p-mute);font-weight:700}
.snd-sw{position:relative;width:54px;height:32px;border-radius:999px;border:0;background:#b9cde8;transition:background .2s;flex:none;padding:0}
.snd-sw i{position:absolute;top:3px;left:3px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(20,40,80,.3);transition:transform .2s}
.snd-sw.on{background:linear-gradient(180deg,#72a9f2,#3b6fd0)}.snd-sw.on i{transform:translateX(22px)}
/* плавающие кнопки звука убраны — всё теперь в профиле */
#ny-toggle,#ny-music,#tucha-sound-toggle{display:none!important}
/* добивка: экраны со своим тёмным фоном и кнопки */
html body #screen-pvp.game-screen,html body #screen-pvp.ia-screen,html body .ia-screen,html body .ia-wrap{background:linear-gradient(180deg,#e3f3ff 0%,#b9dcf8 50%,#8fbff0 100%)!important;color:var(--p-ink)!important}
html body .ia-wrap{background:transparent!important}
html body .ia-mini small,html body .ia-mini span,html body .ia-info-row span{color:var(--p-mute)!important}
html body .ia-mini b,html body .ia-info-row b,html body .ia-list *{color:var(--p-ink)!important}
html body .ia-mini.gold{background:linear-gradient(180deg,rgba(255,255,255,.8),rgba(190,220,250,.7))!important}
html body .ia-help{background:rgba(255,255,255,.85)!important;color:var(--p-acc2)!important;border:1.5px solid var(--p-edge)!important}
html body .ia-sheet-h button{background:rgba(255,255,255,.85)!important;color:var(--p-ink)!important}
html body .mx-btn,html body #mx-main,html body #mx-start{background:linear-gradient(180deg,#72a9f2,#3b6fd0)!important;color:#fff!important;border:0!important;border-radius:20px!important;box-shadow:0 8px 20px rgba(59,111,208,.35)!important}
html body #mx-main.green{background:linear-gradient(180deg,#5fd0e6,#2b9bd1)!important}
html body #mx-main:disabled{opacity:.6!important}
html body .mx-auto button,html body .mxe-auto button{background:rgba(255,255,255,.85)!important;color:var(--p-acc2)!important;border:1.5px solid var(--p-edge)!important}
html body .mx-auto button.on,html body .mxe-auto button.on{background:linear-gradient(180deg,#72a9f2,#3b6fd0)!important;color:#fff!important;box-shadow:none!important}
html body #screen-mines #mx-main,html body #screen-mines button#mx-main.mx-btn,html body #screen-mines #mx-start,html body #screen-mines .mx-btn{background:linear-gradient(180deg,#72a9f2,#3b6fd0)!important;color:#fff!important;border:0!important;box-shadow:0 8px 20px rgba(59,111,208,.35)!important}
html body #screen-mines #mx-main.green{background:linear-gradient(180deg,#5fd0e6,#2b9bd1)!important}
html body #screen-mines #mx-main *{color:#fff!important}
html body .snk-ov{background:rgba(227,243,255,.88)!important;color:var(--p-ink)!important;backdrop-filter:blur(8px)!important}
html body .snk-board{background:rgba(255,255,255,.55)!important;border:1.5px solid var(--p-edge)!important;border-radius:26px!important}

</style>
<style id="tucha-v33">
/* =====================================================================
   TUCHA v33 — главная, кейсы, апгрейд (светлая голубая тема)
   ===================================================================== */
:root{--v-ink:#14284d;--v-mute:#5d79a6;--v-acc:#3b6fd0;--v-acc2:#72a9f2;--v-glass:rgba(255,255,255,.66);--v-edge:rgba(255,255,255,.95);--v-sh:0 10px 28px rgba(60,110,200,.18)}

/* ---------- 1. ГЛАВНАЯ: баннеры без обрезки, ровная сетка игр ---------- */
html body #tab-games{padding-bottom:8px}
html body #tab-games .hub-label{display:flex;align-items:center;gap:6px;margin:16px 4px 10px!important;font-size:12px!important;letter-spacing:.1em!important;text-transform:uppercase;color:var(--v-mute)!important}
html body #tab-games .hub-banner,html body #tab-games .hub-hero{height:auto!important;min-height:0!important;aspect-ratio:auto!important;margin:0 0 14px!important;padding:0!important;border-radius:28px!important;overflow:hidden!important;background:var(--v-glass)!important;border:2px solid var(--v-edge)!important;box-shadow:var(--v-sh)!important;cursor:pointer;transition:transform .15s ease,box-shadow .15s ease;-webkit-tap-highlight-color:transparent}
html body #tab-games .hub-banner:active,html body #tab-games .hub-hero:active{transform:scale(.985);box-shadow:0 5px 14px rgba(60,110,200,.2)!important}
html body #tab-games .hub-banner img,html body #tab-games .hub-hero img{display:block!important;width:100%!important;height:auto!important;max-height:none!important;object-fit:contain!important}
html body #tab-games .games-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:12px!important;align-items:start!important;margin:0 0 6px!important}
html body #tab-games .game-card{aspect-ratio:auto!important;height:auto!important;min-height:0!important;padding:0!important;border-radius:24px!important;overflow:hidden!important;background:var(--v-glass)!important;border:2px solid var(--v-edge)!important;box-shadow:var(--v-sh)!important;cursor:pointer;transition:transform .15s ease;-webkit-tap-highlight-color:transparent}
html body #tab-games .game-card:active{transform:scale(.96)}
html body #tab-games .game-card img{display:block!important;width:100%!important;height:auto!important;object-fit:contain!important}

/* ---------- 2. КЕЙСЫ: новое оформление ---------- */
html body #tab-cases .cs-sub{margin:0 4px 14px!important;padding:10px 14px;border-radius:16px;background:var(--v-glass);border:1.5px solid var(--v-edge);color:var(--v-mute)!important;font-size:12px!important;font-weight:800!important;line-height:1.35;text-align:center}
html body #tab-cases .cs-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:14px!important;padding:2px 2px 8px}
html body #tab-cases .cs-card{position:relative;display:flex!important;flex-direction:column;align-items:center;gap:6px;padding:16px 10px 14px!important;border-radius:28px!important;overflow:hidden;text-align:center;cursor:pointer;
  background:linear-gradient(180deg,rgba(255,255,255,.92) 0%,rgba(222,238,255,.85) 100%)!important;border:2px solid #fff!important;box-shadow:0 12px 26px rgba(60,110,200,.2),inset 0 -4px 0 rgba(120,170,235,.25)!important;transition:transform .15s ease,box-shadow .15s ease;-webkit-tap-highlight-color:transparent}
html body #tab-cases .cs-card::before{content:"";position:absolute;left:50%;top:6px;width:150px;height:150px;margin-left:-75px;border-radius:50%;background:radial-gradient(circle,rgba(114,169,242,.55),rgba(114,169,242,0) 70%);pointer-events:none}
html body #tab-cases .cs-card:active{transform:scale(.97);box-shadow:0 5px 12px rgba(60,110,200,.22)!important}
html body #tab-cases .cs-card .cs-ic{position:relative;z-index:1;width:100%;height:112px;display:flex;align-items:center;justify-content:center;font-size:62px;line-height:1}
html body #tab-cases .cs-card .cs-ic img{max-width:100%;max-height:112px;width:auto;height:auto;object-fit:contain;filter:drop-shadow(0 8px 10px rgba(40,90,180,.35));transition:transform .2s}
html body #tab-cases .cs-card:hover .cs-ic img{transform:translateY(-3px) scale(1.04)}
html body #tab-cases .cs-card .cs-name{position:relative;z-index:1;font-size:15px!important;font-weight:900!important;color:var(--v-ink)!important;letter-spacing:.01em}
html body #tab-cases .cs-card .cs-price{position:relative;z-index:1;margin-top:2px;padding:6px 18px;border-radius:999px;font-size:15px!important;font-weight:900!important;color:#fff!important;background:linear-gradient(180deg,var(--v-acc2),var(--v-acc));box-shadow:0 5px 12px rgba(59,111,208,.35),inset 0 1px 0 rgba(255,255,255,.45)}
html body #tab-cases .cs-card .cs-range{position:relative;z-index:1;font-size:11px!important;font-weight:800!important;color:var(--v-mute)!important}

/* экран кейса */
html body #tab-cases .cs3-top{gap:10px;margin-bottom:12px}
html body #tab-cases .cs3-top .case-back,html body #tab-cases #cs-turbo{width:44px;height:44px;flex:none;border-radius:16px!important;background:var(--v-glass)!important;color:var(--v-acc)!important;border:1.5px solid var(--v-edge)!important;box-shadow:0 5px 12px rgba(60,110,200,.16)!important;font-size:20px;font-weight:900;display:flex;align-items:center;justify-content:center;padding:0}
html body #tab-cases #cs-turbo.active{background:linear-gradient(180deg,var(--v-acc2),var(--v-acc))!important;color:#fff!important}
html body #tab-cases .cs3-top #cs-title{color:var(--v-ink)!important;font-size:18px;font-weight:900}
html body #tab-cases .cs3-top #cs-title small{color:var(--v-acc)!important;font-size:13px;font-weight:900;margin-top:1px}
html body #tab-cases .cs3-stage{border-radius:26px!important;background:linear-gradient(180deg,rgba(255,255,255,.85),rgba(205,227,251,.8))!important;border:2px solid #fff!important;box-shadow:var(--v-sh),inset 0 0 0 1px rgba(120,170,235,.25)!important}
html body #tab-cases .cs3-it,html body #tab-cases .cs3-hit{background:#fff!important;border:1.5px solid rgba(120,170,235,.4)!important;box-shadow:0 4px 10px rgba(60,110,200,.12)}
html body #tab-cases .cs3-it b,html body #tab-cases .cs3-hit b{color:var(--v-acc)!important}
html body #tab-cases .cs3-it.win,html body #tab-cases .cs3-hit.win{border-color:var(--v-acc)!important;box-shadow:0 0 16px rgba(59,111,208,.55)!important}
html body #tab-cases .cs3-line{background:var(--v-acc)!important;box-shadow:0 0 10px rgba(59,111,208,.7)!important}
html body #tab-cases .cs3-line::before{border-left-color:var(--v-acc)!important}
html body #tab-cases .cs3-line::after{border-right-color:var(--v-acc)!important}
html body #tab-cases .cs3-ptr.t{border-top-color:var(--v-acc)!important}
html body #tab-cases .cs3-ptr.b{border-bottom-color:var(--v-acc)!important}
html body #tab-cases .cs3-ctrl{gap:10px;margin:12px 0}
html body #tab-cases .cs3-side{border-radius:22px!important;background:var(--v-glass)!important;border:1.5px solid var(--v-edge)!important;box-shadow:var(--v-sh)!important}
html body #tab-cases .cs3-mode{border-radius:14px!important;background:rgba(255,255,255,.7);border:1.5px solid rgba(120,170,235,.4)!important}
html body #tab-cases .cs3-mode button{color:var(--v-mute)!important}
html body #tab-cases .cs3-mode button.on{background:linear-gradient(180deg,var(--v-acc2),var(--v-acc))!important;color:#fff!important}
html body #tab-cases #cs-qty button{border-radius:11px;border:1.5px solid rgba(120,170,235,.45);background:rgba(255,255,255,.85);color:var(--v-acc);font-weight:900;font-size:12px;padding:8px 0}
html body #tab-cases #cs-qty button.active{background:linear-gradient(180deg,var(--v-acc2),var(--v-acc))!important;color:#fff!important;border-color:transparent}
html body #tab-cases #cs-open{border-radius:22px!important;font-size:17px!important;font-weight:900!important;min-height:64px}
html body #tab-cases .cs-msg{color:var(--v-mute)!important}
html body #tab-cases .cs3-sub{color:var(--v-mute)!important;font-size:12px;margin:18px 0 10px}
html body #tab-cases .cs3-grid{gap:10px}
html body #tab-cases .cs3-p{border-radius:20px!important;padding:12px 4px 10px!important;background:linear-gradient(180deg,#fff,rgba(222,238,255,.9))!important;border:1.5px solid rgba(120,170,235,.4)!important;box-shadow:0 6px 14px rgba(60,110,200,.14)!important}
html body #tab-cases .cs3-p b{color:var(--v-ink)!important}
html body #tab-cases .cs3-p .nm,html body #tab-cases .cs3-p em{color:var(--v-mute)!important}
html body .cs-modal-box{background:linear-gradient(180deg,#fff,#dcecff)!important;color:var(--v-ink)!important;border:2px solid #fff!important;border-radius:28px!important;box-shadow:0 20px 50px rgba(30,70,150,.35)!important}
html body .cs-modal-head,html body .cs-modal-total{color:var(--v-ink)!important}

/* ---------- 3. АПГРЕЙД: убраны тёмные куски, всё в голубой теме ---------- */
html body:not(.dark) #screen-upgrade #u2 .u2-stage{background:linear-gradient(160deg,rgba(255,255,255,.85),rgba(190,218,248,.85) 60%,rgba(150,195,242,.85))!important;border:2px solid #fff!important;box-shadow:0 10px 0 rgba(89,155,230,.55),0 18px 34px rgba(19,85,160,.2)!important}
html body:not(.dark) #screen-upgrade #u2 .u2-ringwrap::before{background:radial-gradient(circle,var(--u2-glow) 0%,rgba(255,255,255,.35) 62%,transparent 76%)!important}
html body:not(.dark) #screen-upgrade #u2 .u2-track{stroke:#c3dcf6!important}
html body:not(.dark) #screen-upgrade #u2 .u2-center{background:radial-gradient(circle at 50% 38%,#ffffff,#e4f0ff 78%)!important;box-shadow:inset 0 0 0 2px rgba(255,255,255,.9),inset 0 -6px 14px rgba(110,160,230,.25),0 6px 16px rgba(60,110,200,.22)!important}
html body:not(.dark) #screen-upgrade #u2 .u2-pct{color:var(--v-ink)!important;text-shadow:none!important}
html body:not(.dark) #screen-upgrade #u2 .u2-cap{color:var(--v-acc)!important}
html body:not(.dark) #screen-upgrade #u2 .u2-rotor i{border-top-color:var(--v-acc)!important;filter:drop-shadow(0 2px 3px rgba(40,90,180,.45))!important}
html body:not(.dark) #screen-upgrade #u2 .u2-side{background:linear-gradient(180deg,#fff,#e6f1ff)!important;border:1.5px solid rgba(120,170,235,.5)!important;box-shadow:0 6px 0 rgba(89,155,230,.5)!important;color:var(--v-ink)!important}
html body:not(.dark) #screen-upgrade #u2 .u2-nm{color:var(--v-ink)!important}
html body:not(.dark) #screen-upgrade #u2 .u2-pr{color:var(--v-acc)!important}
html body:not(.dark) #screen-upgrade #u2 .u2-lab{color:var(--v-mute)!important}
html body:not(.dark) #screen-upgrade #u2 .u2-mults{background:var(--v-glass)!important;border:1.5px solid var(--v-edge)!important;box-shadow:0 5px 0 rgba(89,155,230,.45)!important}
html body:not(.dark) #screen-upgrade #u2 .u2-mults button{color:var(--v-mute)!important}
html body:not(.dark) #screen-upgrade #u2 .u2-mults button.on{background:linear-gradient(180deg,var(--v-acc2),var(--v-acc))!important;color:#fff!important}
html body:not(.dark) #screen-upgrade #u2 .u2-go{background:linear-gradient(180deg,var(--v-acc2),var(--v-acc))!important;color:#fff!important;box-shadow:0 7px 0 #2a56a8,0 14px 22px rgba(59,111,208,.35)!important}
html body:not(.dark) #screen-upgrade #u2 .u2-go:disabled{background:linear-gradient(180deg,#d4e4f8,#b4cdee)!important;color:#7f9cc6!important;box-shadow:0 5px 0 #9bb8e0!important}
html body:not(.dark) #screen-upgrade #u2 .u2-msg{color:var(--v-mute)!important}
html body:not(.dark) #screen-upgrade #u2 .u2-msg.ok{color:#16a34a!important}
html body:not(.dark) #screen-upgrade #u2 .u2-msg.bad{color:#e11d48!important}
html body:not(.dark) #screen-upgrade #u2 .u2-ch h3{color:var(--v-ink)!important}
html body:not(.dark) #screen-upgrade #u2 .u2-ch button,html body:not(.dark) #screen-upgrade #u2 .u2-ch input{background:rgba(255,255,255,.9)!important;color:var(--v-ink)!important;border:1.5px solid rgba(120,170,235,.5)!important}
html body:not(.dark) #screen-upgrade #u2 .u2-t{background:linear-gradient(180deg,#fff,#e9f3ff)!important;color:var(--v-ink)!important;border:1.5px solid rgba(120,170,235,.45)!important;box-shadow:0 4px 0 rgba(89,155,230,.4)!important}
html body:not(.dark) #screen-upgrade #u2 .u2-t.sel,html body:not(.dark) #screen-upgrade #u2 .u2-t.selected{border-color:var(--v-acc)!important;box-shadow:0 0 0 2px var(--v-acc),0 4px 0 rgba(89,155,230,.4)!important}
html body:not(.dark) #screen-upgrade #u2 .u2-t *{color:inherit}
html body:not(.dark) #screen-upgrade #u2 .u2-t .u2-pr{color:var(--v-acc)!important}
html body:not(.dark) #screen-upgrade #u2 .u2-bet button{background:#fff!important;color:var(--v-ink)!important;border:1.5px solid rgba(120,170,235,.55)!important;box-shadow:0 3px 0 rgba(89,155,230,.5)!important}
html body:not(.dark) #screen-upgrade #u2 .u2-bet input{background:#fff!important;color:var(--v-ink)!important}
</style>
<style id="tucha-v34-gamebar">
/* v35: на экране игры одна общая шапка: [← назад] ........ [$ баланс] */
html body:has(.game-screen.active) header#main-header{display:none!important}
html body:not(.dark) #screen-crash.game-screen,
html body:not(.dark) #screen-pvp.game-screen,
html body:not(.dark) #screen-mines.game-screen,
html body:not(.dark) #screen-upgrade.game-screen,
html body:not(.dark) #screen-roulette.game-screen,
html body:not(.dark) #screen-snake.game-screen{top:0!important;bottom:0!important;padding-top:0!important;background:linear-gradient(180deg,#e3f3ff 0%,#b9dcf8 50%,#8fbff0 100%)!important;background-image:linear-gradient(180deg,#e3f3ff 0%,#b9dcf8 50%,#8fbff0 100%)!important}
html body:not(.dark) #screen-crash .game-top-bar,
html body:not(.dark) #screen-pvp .game-top-bar,
html body:not(.dark) #screen-mines .game-top-bar,
html body:not(.dark) #screen-upgrade .game-top-bar,
html body:not(.dark) #screen-roulette .game-top-bar,
html body:not(.dark) #screen-snake .game-top-bar,
html body:not(.dark) #screen-mines .mx-top,
html body:not(.dark) #screen-pvp .ia-top{position:sticky!important;top:8px!important;z-index:30!important;box-sizing:border-box;flex:none;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:10px!important;
  height:60px!important;min-height:60px!important;margin:8px 12px 12px!important;padding:0 8px 0 6px!important;border-radius:24px!important;
  background:rgba(255,255,255,.62)!important;border:1.5px solid rgba(255,255,255,.95)!important;box-shadow:0 10px 30px rgba(60,110,200,.18)!important;
  backdrop-filter:blur(18px)!important;-webkit-backdrop-filter:blur(18px)!important}
html body:not(.dark) #screen-crash .game-back-btn,
html body:not(.dark) #screen-pvp .game-back-btn,
html body:not(.dark) #screen-mines .game-back-btn,
html body:not(.dark) #screen-upgrade .game-back-btn,
html body:not(.dark) #screen-roulette .game-back-btn,
html body:not(.dark) #screen-snake .game-back-btn,
html body:not(.dark) #screen-mines .mx-backbtn{display:inline-flex!important;align-items:center;gap:6px;width:auto!important;height:44px;padding:0 14px!important;border-radius:18px!important;
  font-size:16px!important;font-weight:800!important;line-height:1;color:#14284d!important;text-shadow:none!important;white-space:nowrap;
  background:transparent!important;border:0!important;box-shadow:none!important;-webkit-tap-highlight-color:transparent}
html body:not(.dark) .game-screen .game-back-btn:active,html body:not(.dark) #screen-mines .mx-backbtn:active{transform:scale(.96)!important;opacity:.8}
html body:not(.dark) #screen-crash .game-top-bar .balance,
html body:not(.dark) #screen-pvp .game-top-bar .balance,
html body:not(.dark) #screen-mines .game-top-bar .balance,
html body:not(.dark) #screen-upgrade .game-top-bar .balance,
html body:not(.dark) #screen-roulette .game-top-bar .balance,
html body:not(.dark) #screen-snake .game-top-bar .balance,
html body:not(.dark) #screen-mines .mx-bal{display:flex!important;align-items:center!important;gap:8px!important;height:44px;padding:4px 14px 4px 6px!important;margin:0!important;border-radius:22px!important;
  background:rgba(255,255,255,.9)!important;border:1.5px solid rgba(255,255,255,.95)!important;box-shadow:0 4px 14px rgba(60,110,200,.14)!important;
  color:#14284d!important;font-size:15px!important;font-weight:900!important;pointer-events:none;cursor:default}
html body:not(.dark) #screen-crash .game-top-bar .balance-icon,
html body:not(.dark) #screen-pvp .game-top-bar .balance-icon,
html body:not(.dark) #screen-mines .game-top-bar .balance-icon,
html body:not(.dark) #screen-upgrade .game-top-bar .balance-icon,
html body:not(.dark) #screen-roulette .game-top-bar .balance-icon,
html body:not(.dark) #screen-snake .game-top-bar .balance-icon,
html body:not(.dark) #screen-mines .mx-bal i{display:grid!important;place-items:center;width:30px;height:30px;border-radius:50%;font-style:normal;font-size:17px;font-weight:900;
  background:linear-gradient(145deg,#6ee7b7,#16a56d)!important;color:#fff!important;box-shadow:inset 0 1px 2px rgba(255,255,255,.5)}
html body:not(.dark) #screen-pvp .ia-top-title{flex:1;text-align:center;margin:0!important;font-size:15px!important;font-weight:800!important;color:#14284d!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
</style>
<style id="tucha-v37-hub">
/* Ice Arena: тот же формат баннера, что у Мин — ширина 100%, фикс. пропорция, картинка кадрируется по центру без искажений */
html body #tab-games .hub-banner.hub-pvp-banner{width:100%!important;max-width:100%!important;margin:0 0 14px!important;display:block!important;aspect-ratio:2138/735!important;overflow:hidden!important}
html body #tab-games .hub-banner.hub-pvp-banner img{width:100%!important;max-width:100%!important;height:100%!important;margin:0!important;object-fit:cover!important;object-position:center!important}
/* остальные игры крупнее: 2 в ряд, третья по центру такого же размера */
html body #tab-games .games-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:14px!important;justify-items:stretch}
html body #tab-games .games-grid .game-card{border-radius:28px!important}
html body #tab-games .games-grid .game-card:last-child:nth-child(odd){grid-column:1 / -1;width:calc(50% - 7px);justify-self:center}
</style>
<script id="prime-js">
(function(){
"use strict";
function $(i){return document.getElementById(i);}
/* тёмной темы больше нет */
function light(){if(document.body.classList.contains("dark"))document.body.classList.remove("dark");if(document.documentElement.classList.contains("dark"))document.documentElement.classList.remove("dark");}
light();
new MutationObserver(light).observe(document.body,{attributes:true,attributeFilter:["class"]});
window.toggleTheme=function(){light();};
try{localStorage.setItem("tucha_theme","light");}catch(e){}
try{var T=window.Telegram&&Telegram.WebApp;if(T){T.setHeaderColor&&T.setHeaderColor("#dcefff");T.setBackgroundColor&&T.setBackgroundColor("#b4d8f7");}}catch(e){}
/* звук и музыка */
function st(k){
  try{
    if(k==="fx")return typeof tuchaSoundsEnabled!=="undefined"?!!tuchaSoundsEnabled:true;
    var b=$(k==="music"?"ny-music":"ny-toggle");return !!b&&!b.classList.contains("off");
  }catch(e){return false;}
}
window.sndSync=function(){["fx","music","snow"].forEach(function(k){var s=$("snd-"+k);if(s)s.classList.toggle("on",st(k));});};
window.sndToggle=function(k){
  try{
    if(k==="fx"){
      tuchaSoundsEnabled=!tuchaSoundsEnabled;
      localStorage.setItem("tucha_sounds",tuchaSoundsEnabled?"on":"off");
      if(tuchaSoundsEnabled&&typeof playTuchaSound==="function")playTuchaSound("win");
    }else{
      var b=$(k==="music"?"ny-music":"ny-toggle");if(b)b.click();
    }
    if(typeof haptic==="function")haptic("light");
  }catch(e){}
  setTimeout(window.sndSync,60);
};
setTimeout(window.sndSync,800);
})();

</script>
<style id="tucha-snow-v3">
/* ===== Снег: лежит на кнопках и над балансом — гладкий сплошной сугроб ===== */
:root{--snow-cap:
  radial-gradient(ellipse 60% 100% at 22% 68%,#ffffff 58%,transparent 100%) 0 1px/26px 15px repeat-x,
  radial-gradient(ellipse 48% 90% at 68% 74%,#eef8ff 55%,transparent 100%) 9px 3px/36px 13px repeat-x,
  linear-gradient(#fff,#fff) 0 100%/100% 5px no-repeat}
html body .top-balance,html body .top-withdraw,html body .game-top-bar .balance,html body .ia-add,html body .ia-card,html body .ia-mini,html body nav#main-nav,html body .hub-hero.hub-banner,html body .game-card,html body .btn-crash-blue,html body .ia-confirm,html body .pv-go,html body .mx-btn{position:relative}
html body nav#main-nav{position:fixed!important}
html body .top-balance::before,html body .top-withdraw::before,html body .game-top-bar .balance::before,html body .ia-add::before,html body .ia-card::before,html body .ia-mini::before,html body nav#main-nav::before,html body .btn-crash-blue::before,html body .ia-confirm::before,html body .pv-go::before,html body .mx-btn::before{
  content:"";position:absolute;left:8%;right:8%;top:-9px;height:13px;z-index:6;pointer-events:none;background:var(--snow-cap);filter:blur(.6px) drop-shadow(0 1px 1px rgba(80,130,190,.5))}
/* над балансом снега побольше и по центру, как сугроб */
html body .top-balance::before,html body .game-top-bar .balance::before{left:4%;right:4%;top:-10px;height:15px}
html body .top-balance,html body .game-top-bar .balance{overflow:visible!important}
/* баннеры и карточки игр: сугроб уже внутри (hub-hero::after / game-card::after) */
/* маленькие снежинки-капли, свисающие с сугроба на балансе */
html body .top-balance::after{content:"";position:absolute;left:18%;top:2px;width:5px;height:5px;border-radius:50%;background:#fff;box-shadow:26px -2px 0 -1px #fff,52px 1px 0 -1px #eaf6ff,70px -1px 0 -1px #fff;pointer-events:none;z-index:7;opacity:.9}
html body.dark .top-balance::before,html body.dark .game-top-bar .balance::before,html body.dark .ia-add::before,html body.dark nav#main-nav::before{filter:drop-shadow(0 1px 2px rgba(0,0,0,.55))}
@media(prefers-reduced-motion:reduce){#ny-snow{display:none!important}}
</style>
<style id="tucha-mines-boom-and-btn">
/* ===== МИНЫ: взрыв на мине ===== */
.mx-cell{overflow:visible!important}
.mx-boom-flash{position:absolute;inset:-6px;border-radius:50%;z-index:5;pointer-events:none;
  background:radial-gradient(circle,#fff7cc 0%,#ffcf4d 30%,#ff7a1a 55%,rgba(255,90,20,0) 78%);
  animation:mxFlash .42s ease-out forwards}
@keyframes mxFlash{0%{opacity:0;transform:scale(.2)}18%{opacity:1;transform:scale(1.15)}100%{opacity:0;transform:scale(1.7)}}
.mx-boom-ring{position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;z-index:4;pointer-events:none;
  border:3px solid rgba(255,140,40,.9);box-shadow:0 0 14px rgba(255,120,30,.7);
  animation:mxBoomRing .6s cubic-bezier(.15,.7,.3,1) forwards}
@keyframes mxBoomRing{0%{width:14px;height:14px;margin:-7px 0 0 -7px;opacity:1}100%{width:120%;height:120%;margin:-60% 0 0 -60%;opacity:0}}
.mx-boom-part{position:absolute;left:50%;top:50%;width:var(--sz,5px);height:var(--sz,5px);margin:calc(var(--sz,5px) / -2) 0 0 calc(var(--sz,5px) / -2);
  border-radius:50%;z-index:5;pointer-events:none;background:radial-gradient(circle,#fff6d6,#ffb13d 45%,#e8431c 80%);
  box-shadow:0 0 6px rgba(255,120,30,.8);
  animation:mxBoomPart .65s cubic-bezier(.15,.7,.3,1) forwards}
.mx-boom-part.smoke{background:radial-gradient(circle,rgba(170,170,180,.85),rgba(90,90,100,.5) 60%,rgba(90,90,100,0) 85%);box-shadow:none}
@keyframes mxBoomPart{0%{transform:translate(0,0) scale(1) rotate(0);opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(.2) rotate(var(--rot));opacity:0}}
.mx-boom-part.smoke{animation-name:mxBoomSmoke}
@keyframes mxBoomSmoke{0%{transform:translate(0,0) scale(.5) rotate(0);opacity:.85}100%{transform:translate(var(--dx),calc(var(--dy) - 18px)) scale(1.8) rotate(var(--rot));opacity:0}}
@media(prefers-reduced-motion:reduce){.mx-boom-flash,.mx-boom-ring,.mx-boom-part{animation:none!important;display:none!important}}

/* ===== МИНЫ: главная кнопка — чугунный люк под снегом ===== */
html body .mx-btn,html body .mx-btn.green{
  background:
    radial-gradient(circle at 50% 28%, rgba(255,255,255,.26), transparent 56%),
    repeating-radial-gradient(circle at 50% 130%, rgba(0,0,0,.16) 0 2px, transparent 2px 11px),
    linear-gradient(180deg,#8089a0,#454d60 55%,#1e222c)!important;
  border:3px solid #10131a!important;
  border-radius:20px!important;
  color:#f5f7fb!important;
  text-shadow:0 1px 2px rgba(0,0,0,.65)!important;
  box-shadow:
    0 6px 0 #10131a,
    0 14px 24px rgba(0,0,0,.4),
    inset 0 2px 0 rgba(255,255,255,.22),
    inset 0 -7px 11px rgba(0,0,0,.45)!important;
}
html body .mx-btn.green{
  background:
    radial-gradient(circle at 50% 28%, rgba(255,255,255,.32), transparent 56%),
    repeating-radial-gradient(circle at 50% 130%, rgba(0,50,20,.2) 0 2px, transparent 2px 11px),
    linear-gradient(180deg,#3fe0a0,#0e9f63 55%,#065f3f)!important;
  border-color:#043d28!important;
  box-shadow:0 6px 0 #043d28,0 14px 24px rgba(0,0,0,.35),inset 0 2px 0 rgba(255,255,255,.38),inset 0 -7px 11px rgba(0,0,0,.3)!important;
}
html body .mx-btn:active{transform:translateY(4px)!important;box-shadow:0 1px 0 #10131a,0 4px 10px rgba(0,0,0,.35),inset 0 2px 0 rgba(255,255,255,.18)!important}
html body .mx-btn.green:active{box-shadow:0 1px 0 #043d28,0 4px 10px rgba(0,0,0,.3),inset 0 2px 0 rgba(255,255,255,.25)!important}
html body .mx-btn:disabled{opacity:.6!important}
</style>
<style id="mines-snow-hatch">
/* ===== МИНЫ: снежные люки + снегирь (финальный слой, перекрывает всё старое) ===== */
#screen-mines.game-screen{background:radial-gradient(circle at 15% 8%,rgba(255,255,255,.7) 0 3px,transparent 4px),radial-gradient(circle at 78% 14%,rgba(255,255,255,.6) 0 2px,transparent 3px),radial-gradient(circle at 40% 30%,rgba(255,255,255,.5) 0 2px,transparent 3px),linear-gradient(180deg,#cfe9ff 0%,#a9d2f5 55%,#8fbdea 100%)!important;color:#1d3a63!important;overflow-y:auto!important}
body.dark #screen-mines.game-screen{background:linear-gradient(180deg,#14233d,#0c1626)!important;color:#e6f0ff!important}
#screen-mines .mx-top{background:rgba(255,255,255,.82)!important;border:0!important;backdrop-filter:blur(8px)}
#screen-mines .mx-backbtn{color:#1d3a63!important;font-weight:900}
#screen-mines .mx-banner{display:none!important}
#screen-mines .mx-wrap{width:100%!important;max-width:520px!important;padding:14px 18px 40px!important;gap:12px!important}

/* поле: на сугробе */
#screen-mines .mx-board{display:grid!important;grid-template-columns:repeat(var(--n,5),minmax(0,1fr))!important;width:100%!important;max-width:100%!important;gap:8px!important;padding:12px!important;margin:0!important;border:0!important;border-radius:28px!important;background:linear-gradient(180deg,#f4faff,#d6eafb)!important;box-shadow:0 10px 26px rgba(20,60,120,.22),inset 0 2px 0 #fff!important;filter:none!important}
#screen-mines .mx-board[data-n="3"]{gap:12px!important;padding:16px!important}
#screen-mines .mx-board[data-n="7"]{gap:5px!important;padding:9px!important}
#screen-mines .mx-board[data-n="10"]{gap:3px!important;padding:7px!important}
#screen-mines .mx-cell{position:relative;width:100%!important;aspect-ratio:1/1!important;min-width:0!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important;-webkit-tap-highlight-color:transparent}
#screen-mines .mx-inner{position:relative!important;width:100%!important;height:100%!important;transform:none!important;transform-style:flat!important}
#screen-mines .mx-front,#screen-mines .mx-back{position:absolute!important;inset:0!important;border-radius:50%!important;transform:none!important;backface-visibility:visible!important;-webkit-backface-visibility:visible!important;border:0!important;box-shadow:none!important;display:flex;align-items:center;justify-content:center;overflow:visible!important}
/* яма под люком */
#screen-mines .mx-back{z-index:1;background:radial-gradient(circle at 50% 40%,#2a4a78 0,#0f2240 70%)!important;box-shadow:inset 0 4px 8px rgba(0,0,0,.55)!important;opacity:0;transition:opacity .12s}
#screen-mines .mx-cell.open .mx-back{opacity:1}
#screen-mines .mx-cell.mine .mx-back{background:radial-gradient(circle at 50% 45%,#ff9a5a 0,#c2282f 55%,#4a0f1c 100%)!important}
#screen-mines .mx-cell.safe .mx-back{background:radial-gradient(circle at 50% 40%,#bfe3ff 0,#5d9be0 75%)!important}
/* люк */
#screen-mines .mx-front{z-index:2;background:none!important;opacity:1!important;pointer-events:none}
#screen-mines .mx-cell.open .mx-front{opacity:1!important}
#screen-mines .mx-chest,#screen-mines .mx-front .mx-chest{display:none!important}
.hz-lid{position:absolute;inset:-3%;filter:drop-shadow(0 3px 2px rgba(20,40,80,.35));transition:transform .15s}
.hz-lid svg{width:100%;height:100%;display:block}
#screen-mines .mx-cell:not(:disabled){cursor:pointer}
#screen-mines .mx-cell:not(:disabled):active .hz-lid{transform:scale(.93)}
#screen-mines .mx-board.mx-idle .hz-lid{filter:drop-shadow(0 3px 2px rgba(20,40,80,.3)) saturate(.85)}
#screen-mines .mx-cell.pending .hz-lid{animation:hzShake .28s ease-in-out infinite alternate}
#screen-mines .mx-cell.open .hz-lid{animation:hzOpen .5s cubic-bezier(.3,.8,.4,1) forwards}
#screen-mines .mx-cell.nt .hz-lid{animation:none!important;opacity:0;transform:translate(70%,-10%) rotate(40deg) scale(.8)}
@keyframes hzShake{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
@keyframes hzOpen{0%{transform:none;opacity:1}30%{transform:translate(4%,-8%) rotate(6deg) scale(1.04)}100%{transform:translate(78%,-14%) rotate(48deg) scale(.82);opacity:0}}
/* снегирь */
.hz-bird{position:relative;width:86%;height:86%;animation:hzPop .5s cubic-bezier(.2,1.7,.4,1) .12s both}
.hz-bird svg{width:100%;height:100%;display:block;animation:hzHop 1.1s ease-in-out .6s infinite}
.hz-sp{position:absolute;width:7%;height:7%;border-radius:50%;background:#fff;opacity:0;animation:hzSpark .9s ease-out .15s}
.hz-sp.s1{left:6%;top:10%}.hz-sp.s2{right:4%;top:20%;animation-delay:.25s}.hz-sp.s3{right:14%;bottom:10%;animation-delay:.35s}
@keyframes hzPop{from{transform:translateY(40%) scale(.2);opacity:0}to{transform:none;opacity:1}}
@keyframes hzHop{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-8%) rotate(-4deg)}}
@keyframes hzSpark{0%{opacity:1;transform:scale(.3)}100%{opacity:0;transform:translate(-8px,-14px) scale(1.5)}}
#screen-mines .mx-cell.dim{opacity:.6}
#screen-mines .mx-cell.dim .hz-bird svg{animation:none}
#screen-mines .mx-bomb-gif{font-size:clamp(18px,6vw,38px)}
#screen-mines .mx-cell.hit .mx-back{animation:hzBoom .5s ease-out}
@keyframes hzBoom{0%{transform:scale(.6)}60%{transform:scale(1.25)}100%{transform:scale(1)}}

/* лесенка и инфо */
#screen-mines .mx-ladder{background:rgba(255,255,255,.75)!important;border:0!important;border-radius:18px!important;padding:7px!important;min-height:44px;box-shadow:0 4px 12px rgba(20,60,120,.12)!important}
#screen-mines .mx-step{background:#e8f3fd!important;color:#3a6194!important;border-radius:12px!important}
#screen-mines .mx-step.on{background:linear-gradient(180deg,#6fb4f5,#3a82dc)!important;color:#fff!important}
#screen-mines .mx-info{min-height:40px;background:rgba(255,255,255,.8)!important;border:0!important;color:#1d3a63!important;border-radius:16px!important;font-weight:900;text-shadow:none!important;display:flex;align-items:center;justify-content:center}
#screen-mines .mx-info.win{background:#d9f7e6!important;color:#14703f!important}
#screen-mines .mx-info.lose{background:#ffe1e3!important;color:#b3202f!important}

/* кнопка: снежный сугроб сверху */
#screen-mines .mx-btn{position:relative;border:0!important;border-radius:22px!important;color:#fff!important;font-weight:950!important;font-size:18px!important;padding:24px 16px 16px!important;text-shadow:0 2px 0 rgba(20,50,120,.35)!important;background:radial-gradient(circle at 14px 0,#fff 0 11px,transparent 12px) 0 0/28px 16px repeat-x,linear-gradient(180deg,#5eaaf2,#2f6fd0)!important;box-shadow:0 6px 0 #1f4fa3,0 12px 22px rgba(30,80,170,.35)!important;overflow:hidden}
#screen-mines .mx-btn.green{background:radial-gradient(circle at 14px 0,#fff 0 11px,transparent 12px) 0 0/28px 16px repeat-x,linear-gradient(180deg,#3ed6a0,#12a574)!important;box-shadow:0 6px 0 #0c7a55,0 12px 22px rgba(10,120,80,.3)!important}
#screen-mines .mx-btn:disabled{filter:grayscale(.5) brightness(1.05);opacity:.75}
#screen-mines .mx-btn:active:not(:disabled){transform:translateY(4px)!important;box-shadow:0 2px 0 #1f4fa3!important}
#screen-mines .mx-btn::after{display:none!important}
#screen-mines .mx-hint{color:#2f5a90!important;text-shadow:none!important}
#screen-mines .mx-hist-h{color:#3a6194!important;text-shadow:none!important}
#screen-mines .mx-row{background:rgba(255,255,255,.85)!important;border:0!important;box-shadow:0 3px 10px rgba(20,60,120,.1)!important}
#screen-mines .mx-sheet{background:linear-gradient(180deg,#fff,#eaf4fd)!important}
@media(prefers-reduced-motion:reduce){.hz-lid,.hz-bird,.hz-bird svg{animation:none!important}}
</style>

<style id="tucha-snow-smooth">
/* ===== Снег v4: гладкие округлые сугробы (SVG вместо рваных градиентов) ===== */
:root{--snow-tile:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='44' height='16' viewBox='0 0 44 16'%3E%3Cg fill='%23bcd8f2'%3E%3Cellipse cx='11' cy='11.5' rx='11' ry='7'/%3E%3Cellipse cx='33' cy='11' rx='11' ry='9'/%3E%3C/g%3E%3Cg fill='%23ffffff'%3E%3Cellipse cx='11' cy='10' rx='11' ry='7'/%3E%3Cellipse cx='33' cy='9.5' rx='11' ry='9'/%3E%3Crect x='0' y='10' width='44' height='6'/%3E%3C/g%3E%3C/svg%3E")}
html body .top-balance::before,html body .top-withdraw::before,html body .game-top-bar .balance::before,html body .ia-add::before,html body .ia-card::before,html body .ia-mini::before,html body nav#main-nav::before,html body .btn-crash-blue::before,html body .ia-confirm::before,html body .pv-go::before,html body .mx-btn::before{
  content:"";position:absolute;left:12px;right:12px;top:-11px;height:16px;z-index:6;pointer-events:none;
  background:var(--snow-tile) repeat-x left bottom/auto 16px;
  border-radius:12px 12px 0 0;filter:drop-shadow(0 1px 1px rgba(80,130,190,.4))}
html body .top-balance::before,html body .game-top-bar .balance::before{left:8px;right:8px;top:-12px}
html body .hub-hero::after,html body .game-card:not(.soon):not(.locked)::after{
  content:"";position:absolute;left:10px;right:10px;top:-11px;height:16px;z-index:3;pointer-events:none;border-radius:12px 12px 0 0;
  background:var(--snow-tile) repeat-x left bottom/auto 16px;filter:drop-shadow(0 2px 2px rgba(110,160,210,.35))}
html body.dark .hub-hero::after,html body.dark .game-card:not(.soon):not(.locked)::after{filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}
/* кнопка Мин: сугроб из общего слоя, свои капли убираем */
#screen-mines .mx-btn{overflow:visible!important;padding:18px 16px!important;background:linear-gradient(180deg,#5eaaf2,#2f6fd0)!important}
#screen-mines .mx-btn.green{background:linear-gradient(180deg,#3ed6a0,#12a574)!important}
#screen-mines .mx-btn::before{display:block!important}
</style>

<style id="winter2-ui">
/* ===== WINTER 2.0: единый слой оформления (поверх существующего, логику игр не трогает) ===== */
:root{--w2-ice:#eaf5ff;--w2-sky:#9fcdf4;--w2-deep:#2f6fd0;--w2-ink:#16345f;--w2-shadow:0 8px 20px rgba(32,86,160,.18)}

/* 1. Фон чуть насыщеннее и глубже */
html body{background:linear-gradient(180deg,#c3e1fb 0%,#a4cdf2 48%,#8bbbe9 100%) fixed!important}

/* 2. Белые «зубчатые» полоски убраны полностью */
html body .top-balance::before,html body .top-withdraw::before,html body .game-top-bar .balance::before,html body .ia-add::before,html body .ia-card::before,html body .ia-mini::before,html body nav#main-nav::before,html body .btn-crash-blue::before,html body .ia-confirm::before,html body .pv-go::before,html body .mx-btn::before,
#screen-mines .mx-btn::before{content:none!important;display:none!important;background:none!important}

/* 3. Кнопки и карточки: ровные края, мягкие тени, объём */
#screen-mines .mx-btn{padding:17px 16px!important;background:linear-gradient(180deg,#6db6f7 0%,#3a82e0 55%,#2a66c4 100%)!important;box-shadow:0 5px 0 #1d4f9f,0 12px 22px rgba(30,80,170,.32),inset 0 2px 0 rgba(255,255,255,.45)!important}
#screen-mines .mx-btn.green{background:linear-gradient(180deg,#52e0b0 0%,#19b383 55%,#0f9068 100%)!important;box-shadow:0 5px 0 #0a6d4f,0 12px 22px rgba(10,120,80,.3),inset 0 2px 0 rgba(255,255,255,.45)!important}
html body .hub-quick button{background:linear-gradient(180deg,#ffffff,#e3f1ff)!important;border:1px solid rgba(255,255,255,.9)!important;box-shadow:var(--w2-shadow),inset 0 1px 0 #fff!important;color:var(--w2-ink)!important;transition:transform .15s,box-shadow .15s}
html body .hub-label{color:#1f4f8a!important;text-shadow:0 1px 0 rgba(255,255,255,.6)}
html body .games-header{color:#15386a!important}

/* 4. Плавность: нажатия и переходы экранов */
.primary,.hub-quick button,.cs-open,.mx-chips button,.mx-sizes button{transition:transform .14s cubic-bezier(.2,.8,.2,1),box-shadow .14s,filter .14s;-webkit-tap-highlight-color:transparent}
.primary:not(:disabled):active,.hub-quick button:active,.cs-open:not(:disabled):active,.mx-chips button:active,.mx-sizes button:active{transform:scale(.96)}
.game-screen.active{animation:w2ScrIn .34s cubic-bezier(.2,.8,.2,1)}
.tab.active{animation:w2TabIn .28s ease-out}
@keyframes w2ScrIn{from{opacity:0;transform:translateY(18px) scale(.985)}to{opacity:1;transform:none}}
@keyframes w2TabIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}

/* 5. Баннеры игр: лёгкое «дыхание» картинки и блик */
html body .hub-banner,html body .game-card:not(.soon):not(.locked){position:relative;overflow:hidden;box-shadow:0 12px 26px rgba(30,80,160,.25)!important;transition:transform .16s}
html body .hub-banner:active,html body .game-card:active{transform:scale(.975)}
html body .hub-banner img,html body .game-card img{display:block;animation:w2Breath 6s ease-in-out infinite;will-change:transform}
html body .hub-banner::before,html body .game-card:not(.soon):not(.locked)::before{content:none!important}
html body .hub-banner::after,html body .game-card:not(.soon):not(.locked)::after{content:""!important;position:absolute!important;top:0!important;bottom:0!important;left:-60%!important;right:auto!important;width:40%!important;height:auto!important;border-radius:0!important;pointer-events:none;z-index:3;
  background:linear-gradient(105deg,transparent,rgba(255,255,255,.42),transparent)!important;filter:none!important;transform:skewX(-18deg);animation:w2Shine 6.5s ease-in-out infinite}
html body .game-card:nth-child(2)::after{animation-delay:1.6s}
@keyframes w2Breath{0%,100%{transform:scale(1)}50%{transform:scale(1.035)}}
@keyframes w2Shine{0%,62%{left:-60%}100%{left:130%}}

/* 6. Live-лента */
.lf{display:flex;align-items:center;gap:8px;margin:6px 0 12px;order:-1;padding:7px 8px;border-radius:20px;background:linear-gradient(180deg,rgba(255,255,255,.82),rgba(226,240,255,.78));box-shadow:var(--w2-shadow),inset 0 1px 0 #fff;overflow:hidden}
.lf-head{flex:none;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:10px;font-weight:900;line-height:1;color:#d23a4a;letter-spacing:.5px}
.lf-head span.lf-live{display:flex;align-items:center;gap:4px}
.lf-dot{width:7px;height:7px;border-radius:50%;background:#e8344a;box-shadow:0 0 0 0 rgba(232,52,74,.6);animation:w2Pulse 1.6s infinite}
.lf-demo{font-size:8px;font-weight:900;color:#fff;background:#6f86a8;border-radius:6px;padding:2px 4px;letter-spacing:.4px}
.lf-track{flex:1;min-width:0;display:flex;gap:7px;overflow:hidden;mask-image:linear-gradient(90deg,#000 80%,transparent);-webkit-mask-image:linear-gradient(90deg,#000 80%,transparent)}
.lf-card{flex:none;display:flex;align-items:center;gap:6px;padding:5px 9px 5px 5px;border-radius:15px;background:#fff;box-shadow:0 3px 8px rgba(30,80,160,.14);animation:w2LfIn .5s cubic-bezier(.2,1.1,.3,1)}
.lf-av{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-size:14px;box-shadow:inset 0 -2px 0 rgba(0,0,0,.12)}
.lf-tx{display:flex;flex-direction:column;gap:1px;max-width:104px}
.lf-tx b{font-size:11px;color:var(--w2-ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lf-tx small{font-size:10px;color:#5a779c;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lf-card img{width:26px;height:26px;object-fit:contain;filter:drop-shadow(0 2px 2px rgba(0,0,0,.2))}
.lf-tag{font-style:normal;font-size:8px;font-weight:900;color:#6f86a8;border:1px solid #b9cbe2;border-radius:5px;padding:1px 3px}
@keyframes w2LfIn{from{opacity:0;transform:translateX(-24px) scale(.85)}to{opacity:1;transform:none}}
@keyframes w2Pulse{70%{box-shadow:0 0 0 6px rgba(232,52,74,0)}100%{box-shadow:0 0 0 0 rgba(232,52,74,0)}}

/* 7. Кейсы: редкость + блёстки */
.cs-tile{position:relative;border-radius:18px!important;transition:transform .2s}
.cs-tile.cs-r-rare{box-shadow:0 0 0 2px #5aa8f5,0 0 18px rgba(90,168,245,.55)!important}
.cs-tile.cs-r-epic{box-shadow:0 0 0 2px #a76cf0,0 0 22px rgba(167,108,240,.6)!important}
.cs-tile.cs-r-legend{box-shadow:0 0 0 2px #ffc23a,0 0 28px rgba(255,194,58,.75)!important;animation:w2Legend 1.6s ease-in-out infinite}
@keyframes w2Legend{50%{transform:scale(1.04)}}
.cs-modal.active .cs-modal-box{animation:w2Pop .5s cubic-bezier(.2,1.4,.3,1)}
@keyframes w2Pop{from{opacity:0;transform:scale(.7) translateY(30px)}to{opacity:1;transform:none}}
.w2-spark{position:absolute;left:50%;top:38%;width:8px;height:8px;border-radius:50%;pointer-events:none;z-index:9;background:radial-gradient(circle,#fff,rgba(255,255,255,0) 70%);animation:w2Spark 1.1s ease-out forwards}
@keyframes w2Spark{from{opacity:1;transform:translate(0,0) scale(.4)}to{opacity:0;transform:translate(var(--dx),var(--dy)) scale(1.8)}}

@media(prefers-reduced-motion:reduce){html body .hub-banner img,html body .game-card img,.hub-banner::after,.game-card::after,.cs-tile.cs-r-legend,.lf-dot{animation:none!important}}
</style>
<script id="winter2-js">
(function(){
"use strict";
/* ---------- Live-лента ---------- */
var AV=["#ffd9a8","#c8e6ff","#d9f2c4","#f6c9e6","#ffe29a","#cdd6ff"],EM=["🙂","😎","🦊","🐧","🐻","⛄","🎿","🧊"];
var NAMES=["SnowFox","IceKid","Frosty","Nord","Aurora","BlueJay","Polar","Mitten","Glacier","Crystal"];
var ITEMS=[{n:"Мишку",i:"./bear.png"},{n:"Бокс",i:"./box.png"},{n:"Кубок",i:"./trofei.png"},{n:"Ракетку",i:"./rocket.png"}];
var CASES=["Фарм кейс","Лайт кейс","Весёлый кейс"];
function pick(a){return a[Math.floor(Math.random()*a.length)];}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function ensure(){
  var tab=document.getElementById("tab-games");if(!tab)return null;
  var f=document.getElementById("lf");if(f)return f;
  f=document.createElement("div");f.id="lf";f.className="lf";
  f.innerHTML='<div class="lf-head"><span class="lf-live"><i class="lf-dot"></i>LIVE</span><span class="lf-demo">ДЕМО</span></div><div class="lf-track" id="lf-track"></div>';
  var lbl=tab.querySelector(".hub-label");
  if(lbl)lbl.parentNode.insertBefore(f,lbl);else tab.appendChild(f);
  return f;
}
/* Публичный вход для РЕАЛЬНЫХ событий (только игроки, согласившиеся на показ):
   TuchaLive.push({name:"Ник", text:"получил Мишку", img:"./bear.png"})  — без метки ДЕМО */
function push(o){
  var f=ensure();if(!f)return;var tr=document.getElementById("lf-track");if(!tr)return;
  var c=document.createElement("div");c.className="lf-card";
  c.innerHTML='<span class="lf-av" style="background:'+(o.color||pick(AV))+'">'+(o.emoji||pick(EM))+'</span>'+
    '<span class="lf-tx"><b>'+esc(o.name)+'</b><small>'+esc(o.text)+'</small></span>'+
    (o.img?'<img src="'+esc(o.img)+'" alt="" onerror="this.style.display=\'none\'">':'')+
    (o.demo?'<em class="lf-tag">ДЕМО</em>':'');
  tr.insertBefore(c,tr.firstChild);
  while(tr.children.length>10)tr.removeChild(tr.lastChild);
}
window.TuchaLive={push:function(o){o=o||{};o.demo=false;push(o);}};
function demoTick(){
  var tab=document.getElementById("tab-games");
  if(document.hidden||!tab||!tab.classList.contains("active"))return;
  var it=pick(ITEMS),r=Math.random(),o={name:pick(NAMES)+Math.floor(Math.random()*90+10),demo:true};
  if(r<.6){o.text="открыл "+pick(CASES);o.img=it.i;}
  else if(r<.85){o.text="улучшил до "+it.n.replace(/у$/,"а");o.img=it.i;}
  else{o.text="достижение: 10 игр";o.emoji="🏆";}
  push(o);
}
function initFeed(){ensure();  /* стартовые карточки показываем всегда, даже если вкладка не активна */
  var tr=document.getElementById("lf-track");if(tr&&!tr.children.length){for(var k=0;k<4;k++){var it=pick(ITEMS);push({name:pick(NAMES)+Math.floor(Math.random()*90+10),text:"открыл "+pick(CASES),img:it.i,demo:true});}}
  setInterval(demoTick,3400);}

/* ---------- Кейсы: редкость и блёстки ---------- */
function rarity(v){v=Number(v)||0;return v>=20?"cs-r-legend":v>=5?"cs-r-epic":v>=1?"cs-r-rare":"";}
var baseTile=window.csTile;
if(typeof baseTile==="function"){
  window.csTile=function(p){
    var h=baseTile(p),r=rarity(p&&p.value);
    return r?h.replace('class="cs-tile"','class="cs-tile '+r+'"'):h;
  };
}
function burst(){
  var box=document.querySelector("#cs-modal .cs-modal-box");if(!box)return;
  for(var i=0;i<18;i++){
    var s=document.createElement("i");s.className="w2-spark";
    var a=Math.random()*6.283,d=60+Math.random()*110;
    s.style.setProperty("--dx",Math.cos(a)*d+"px");s.style.setProperty("--dy",Math.sin(a)*d+"px");
    s.style.animationDelay=(Math.random()*.25)+"s";
    box.appendChild(s);setTimeout(function(n){return function(){if(n.parentNode)n.parentNode.removeChild(n);};}(s),1600);
  }
}
var cm=document.getElementById("cs-modal");
if(cm){var was=false;new MutationObserver(function(){var on=cm.classList.contains("active");if(on&&!was)burst();was=on;}).observe(cm,{attributes:true,attributeFilter:["class"]});}

if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initFeed);else initFeed();
})();
</script>

<style id="mx-fix-pizza">
#screen-mines .mx-cell.safe .mx-back{background:radial-gradient(circle at 50% 40%,#fff2d6 0,#f7c97a 80%)!important}
#screen-mines .mx-cell.glow .mx-back{box-shadow:inset 0 4px 8px rgba(0,0,0,.25)!important}
#screen-mines .mx-board.mx-won{position:relative!important;inset:auto!important;opacity:1!important;background:rgba(255,255,255,.12)!important}
.hz-bird svg{animation:hzHop 1.1s ease-in-out .6s infinite}
</style>
<style id="winter-v2">
/* ===== WINTER REDESIGN 2.0 — надстройка поверх существующих стилей ===== */
:root{--w2-ice:#dff1ff;--w2-sky:#8cc8fb;--w2-blue:#3f8de6;--w2-deep:#1d5fb8;--w2-ink:#0e3366;--w2-ease:cubic-bezier(.22,.9,.3,1)}
/* глубже и насыщеннее фон (поверх, без смены структуры) */
html::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:0;
 background:linear-gradient(180deg,rgba(38,104,196,.16),rgba(120,190,255,.05) 45%,rgba(30,90,180,.14));mix-blend-mode:multiply}
html body.dark::before,html:has(body.dark)::before{display:none}
/* убираем белые зубчатые «сугробы» на кнопках и карточках */
html body .top-balance::before,html body .top-withdraw::before,html body .game-top-bar .balance::before,
html body .ia-add::before,html body .ia-card::before,html body .ia-mini::before,html body nav#main-nav::before,
html body .btn-crash-blue::before,html body .ia-confirm::before,html body .pv-go::before,html body .mx-btn::before,
html body .top-balance::after,
html body .hub-hero::after,html body .game-card::after,html body .game-card:not(.soon):not(.locked)::after,
#screen-mines .mx-btn::after{content:none!important;display:none!important;background:none!important}
html body .top-balance,html body .game-top-bar .balance{overflow:hidden!important}
/* карточки: ровные границы, мягкие тени, голубой градиент */
.game-card,.hub-hero,.cs-card,.cs-tile,.inventory-item,.panel,.promo-card,.prize-small{
 border-radius:22px!important;box-shadow:0 6px 18px rgba(20,70,150,.16),inset 0 1px 0 rgba(255,255,255,.6)!important;
 transition:transform .22s var(--w2-ease),box-shadow .22s var(--w2-ease)}
.hub-hero{overflow:hidden!important}
.hub-hero img,.game-card img{border-radius:inherit}
.game-card,.hub-hero,.inventory-item{background-clip:padding-box}
/* объёмные кнопки + эффект нажатия */
button.primary,.primary,.mx-btn,.qty-btn,.roulette-opt-btn,.cs-open,#cs-open{
 background-image:linear-gradient(180deg,#7cc0fb 0%,#3f8de6 55%,#2b72cf 100%)!important;
 box-shadow:0 5px 0 #1a56ab,0 12px 20px rgba(20,70,150,.28),inset 0 2px 0 rgba(255,255,255,.55)!important;
 border-radius:18px!important;transition:transform .09s ease,box-shadow .09s ease,filter .2s}
button.primary.green,.mx-btn.green{background-image:linear-gradient(180deg,#6df0b0,#1fc27a 60%,#139a5e)!important;box-shadow:0 5px 0 #0d7a4a,0 12px 20px rgba(10,120,80,.28),inset 0 2px 0 rgba(255,255,255,.5)!important}
button:active:not(:disabled){transform:translateY(3px) scale(.985)!important}
button.primary:active:not(:disabled),.mx-btn:active:not(:disabled){box-shadow:0 1px 0 #1a56ab,0 4px 8px rgba(20,70,150,.25),inset 0 2px 0 rgba(255,255,255,.4)!important}
.game-card:active,.hub-hero:active,.cs-card:active{transform:scale(.97)}
/* плавные экраны и вкладки */
.game-screen.active{animation:w2ScreenIn .38s var(--w2-ease) both}
.tab.active{animation:w2TabIn .32s var(--w2-ease) both}
@keyframes w2ScreenIn{from{opacity:0;transform:translateY(22px) scale(.985)}to{opacity:1;transform:none}}
@keyframes w2TabIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.cs-modal.active .cs-modal-card,.cs-modal.active>div{animation:w2Pop .5s cubic-bezier(.2,1.4,.4,1) both}
@keyframes w2Pop{from{opacity:0;transform:scale(.7) translateY(30px)}to{opacity:1;transform:none}}
/* живые иконки игр: парение, свечение, 3D-наклон */
.hub-hero img,.game-card img,.cs-card img,.cs-grid img,.inventory-item img,.fw-center-emblem span,.nav-icon{
 animation:w2Float 4.2s ease-in-out infinite;will-change:transform}
.game-card:nth-child(2n) img,.cs-grid>*:nth-child(2n) img{animation-delay:-1.6s}
.game-card:nth-child(3n) img,.cs-grid>*:nth-child(3n) img{animation-delay:-2.8s}
@keyframes w2Float{0%,100%{transform:translateY(0) rotateX(0) scale(1)}50%{transform:translateY(-4px) rotateX(5deg) scale(1.025)}}
.game-card,.hub-hero,.cs-card{position:relative;overflow:hidden}
.game-card::before,.hub-hero::before{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;border-radius:inherit;
 background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.38) 50%,transparent 65%);background-size:250% 100%;background-position:130% 0;animation:w2Shine 6s ease-in-out infinite}
@keyframes w2Shine{0%,70%{background-position:130% 0}100%{background-position:-30% 0}}
/* блёстки */
.w2-spark{position:fixed;z-index:10002;pointer-events:none;width:14px;height:14px;opacity:0;
 background:radial-gradient(circle,#fff 0 22%,rgba(190,230,255,.9) 24%,transparent 62%);
 clip-path:polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%);animation:w2Spark 1.7s ease-in-out forwards}
@keyframes w2Spark{0%{opacity:0;transform:scale(.2) rotate(0)}40%{opacity:1;transform:scale(1) rotate(45deg)}100%{opacity:0;transform:scale(.3) rotate(120deg)}}
/* ===== LIVE-лента ===== */
#w2-feed{margin:4px 0 14px}
#w2-feed .w2f-h{display:flex;align-items:center;gap:8px;font-weight:950;font-size:12px;letter-spacing:.08em;color:var(--w2-deep);margin:0 4px 8px}
#w2-feed .w2f-dot{width:8px;height:8px;border-radius:50%;background:#2fd37d;box-shadow:0 0 0 0 rgba(47,211,125,.6);animation:w2Live 1.8s infinite}
@keyframes w2Live{70%{box-shadow:0 0 0 8px rgba(47,211,125,0)}100%{box-shadow:0 0 0 0 rgba(47,211,125,0)}}
#w2-feed .w2f-list{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 8px;scrollbar-width:none;min-height:58px}
#w2-feed .w2f-list::-webkit-scrollbar{display:none}
.w2f-empty{flex:1;text-align:center;font-size:12px;font-weight:800;color:#4a74a8;padding:16px 8px;border-radius:16px;background:rgba(255,255,255,.55)}
.w2f-card{flex:0 0 auto;display:flex;align-items:center;gap:9px;padding:7px 12px 7px 7px;border-radius:18px;background:linear-gradient(180deg,#fff,#e6f3ff);
 box-shadow:0 4px 12px rgba(20,70,150,.16);animation:w2FeedIn .55s var(--w2-ease) both;color:var(--w2-ink)}
@keyframes w2FeedIn{from{opacity:0;transform:translateX(-24px) scale(.9)}to{opacity:1;transform:none}}
.w2f-av{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:950;color:#fff;font-size:14px;
 background:linear-gradient(160deg,#7cc0fb,#2b72cf);background-size:cover;background-position:center;box-shadow:inset 0 0 0 2px rgba(255,255,255,.7)}
.w2f-t{display:flex;flex-direction:column;line-height:1.15}.w2f-t b{font-size:12px;font-weight:950}.w2f-t small{font-size:11px;font-weight:800;color:#3d6aa6}
.w2f-ic{font-size:20px;margin-left:2px}
.w2f-card.r-rare{box-shadow:0 4px 14px rgba(70,120,255,.35)}.w2f-card.r-epic{box-shadow:0 4px 14px rgba(255,170,40,.45)}.w2f-card.r-legend{box-shadow:0 4px 16px rgba(255,80,160,.5)}
/* ===== КЕЙСЫ: открытие, редкость, частицы ===== */
.cs3-hreel,.cs-reel{box-shadow:inset 0 0 28px rgba(30,90,190,.25),0 0 22px rgba(90,170,255,.35)}
.cs3-hreel::before,.cs3-hreel::after{content:"";position:absolute;top:0;bottom:0;width:18%;z-index:3;pointer-events:none}
.cs3-hreel::before{left:0;background:linear-gradient(90deg,rgba(214,236,255,.95),transparent)}
.cs3-hreel::after{right:0;background:linear-gradient(270deg,rgba(214,236,255,.95),transparent)}
.cs3-ptr{filter:drop-shadow(0 0 8px rgba(255,255,255,.95))}
.cs3-htrack .cs-tile,.cs3-col .cs-tile{transition:transform .3s}
.cs-modal-grid .cs-tile{animation:w2TileIn .6s cubic-bezier(.2,1.5,.4,1) both;position:relative;overflow:hidden}
@keyframes w2TileIn{from{opacity:0;transform:translateY(40px) scale(.5) rotate(-8deg)}to{opacity:1;transform:none}}
.cs-tile.w2r-common{border-color:#8cc8fb!important}
.cs-tile.w2r-rare{border-color:#5a8bff!important;box-shadow:0 0 20px rgba(90,139,255,.65)!important}
.cs-tile.w2r-epic{border-color:#ffb02e!important;box-shadow:0 0 24px rgba(255,176,46,.8)!important}
.cs-tile.w2r-legend{border-color:#ff5ca8!important;box-shadow:0 0 30px rgba(255,92,168,.9)!important;animation:w2TileIn .6s both,w2Legend 1.6s ease-in-out .6s infinite}
@keyframes w2Legend{50%{filter:brightness(1.15) saturate(1.3)}}
.cs-modal-grid .cs-tile.w2r-rare::after,.cs-modal-grid .cs-tile.w2r-epic::after,.cs-modal-grid .cs-tile.w2r-legend::after{content:"";position:absolute;inset:0;pointer-events:none;
 background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.7) 50%,transparent 65%);background-size:250% 100%;animation:w2Shine 2.4s ease-in-out infinite}
.w2-burst{position:fixed;z-index:10003;pointer-events:none;width:8px;height:8px;border-radius:50%;animation:w2Burst .95s ease-out forwards}
@keyframes w2Burst{from{opacity:1;transform:translate(0,0) scale(1)}to{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.2)}}
#cs-modal.active{background:radial-gradient(circle at 50% 45%,rgba(120,190,255,.35),rgba(3,14,26,.7) 70%)}
/* ===== РУЛЕТКА: шарик вместо стрелки ===== */
.roulette-wheel-wrapper .roulette-pointer{display:none!important}
.rb-rotor{position:absolute;inset:0;z-index:6;pointer-events:none;transform:translateZ(26px) rotate(0)}
.rb-ball{position:absolute;left:50%;top:3.6%;width:14px;height:14px;margin-left:-7px;border-radius:50%;
 background:radial-gradient(circle at 32% 28%,#fff 0,#eaf6ff 35%,#8fb8e0 100%);box-shadow:0 2px 4px rgba(0,0,0,.5),0 0 10px rgba(255,255,255,.9)}
.roulette-wheel-wrapper{perspective:900px}
.roulette-wheel-wrapper.rb-hit::after{animation:rbHit 1.2s ease-out}
@keyframes rbHit{0%{box-shadow:0 0 0 0 rgba(255,255,255,.95)}100%{box-shadow:0 0 0 40px rgba(120,200,255,0)}}
#roulette-stage.spinning .roulette-wheel-wrapper{filter:drop-shadow(0 16px 20px rgba(10,50,120,.45))}
#roulette-canvas{filter:saturate(1.1)}
@media(prefers-reduced-motion:reduce){.hub-hero img,.game-card img,.cs-card img,.nav-icon,.game-card::before,.hub-hero::before,.w2-spark{animation:none!important}}
</style>
<script id="winter-v2-js">
(function(){
"use strict";
var $=function(i){return document.getElementById(i);};
var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
/* --- блёстки --- */
function spark(){
  if(reduce||document.hidden)return;
  var s=document.createElement("i");s.className="w2-spark";
  s.style.left=(Math.random()*92+2)+"vw";s.style.top=(Math.random()*70+6)+"vh";
  var z=.6+Math.random()*.9;s.style.width=s.style.height=(14*z)+"px";
  document.body.appendChild(s);setTimeout(function(){s.remove();},1800);
}
(function loop(){spark();setTimeout(loop,2200+Math.random()*3200);})();
/* --- частицы --- */
function burst(x,y,colors,n){
  if(reduce)return;n=n||22;
  for(var i=0;i<n;i++){
    var p=document.createElement("i");p.className="w2-burst";
    var a=Math.random()*6.283,d=50+Math.random()*110;
    p.style.left=x+"px";p.style.top=y+"px";p.style.background=colors[i%colors.length];
    p.style.setProperty("--dx",Math.cos(a)*d+"px");p.style.setProperty("--dy",Math.sin(a)*d+"px");
    document.body.appendChild(p);setTimeout(function(e){e.remove();}.bind(null,p),1000);
  }
}
/* --- Live-лента (только реальные события этого игрока; чужие — через TuchaFeed.push) --- */
var tg=window.Telegram&&Telegram.WebApp,me=(tg&&tg.initDataUnsafe&&tg.initDataUnsafe.user)||{};
var feedEl=null,listEl=null;
function ensureFeed(){
  if(feedEl&&document.body.contains(feedEl))return;
  var tab=$("tab-games");if(!tab)return;
  feedEl=document.createElement("div");feedEl.id="w2-feed";
  feedEl.innerHTML='<div class="w2f-h"><span class="w2f-dot"></span>LIVE-ЛЕНТА</div><div class="w2f-list"><div class="w2f-empty">Здесь появятся события: кейсы, призы, достижения</div></div>';
  var h=tab.querySelector(".games-header");(h?h.insertAdjacentElement("afterend",feedEl):tab.prepend(feedEl));
  listEl=feedEl.querySelector(".w2f-list");
}
function push(ev){
  ensureFeed();if(!listEl)return;
  var e=listEl.querySelector(".w2f-empty");if(e)e.remove();
  var c=document.createElement("div");c.className="w2f-card"+(ev.rarity?" r-"+ev.rarity:"");
  var av=document.createElement("div");av.className="w2f-av";
  if(ev.avatar)av.style.backgroundImage="url("+JSON.stringify(String(ev.avatar))+")";else av.textContent=String(ev.name||"?").trim().charAt(0).toUpperCase();
  var t=document.createElement("div");t.className="w2f-t";
  var b=document.createElement("b");b.textContent=ev.name||"Игрок";var sm=document.createElement("small");sm.textContent=ev.text||"";
  t.appendChild(b);t.appendChild(sm);c.appendChild(av);c.appendChild(t);
  if(ev.icon){var ic=document.createElement("span");ic.className="w2f-ic";ic.textContent=ev.icon;c.appendChild(ic);}
  listEl.insertBefore(c,listEl.firstChild);
  while(listEl.children.length>10)listEl.lastChild.remove();
  listEl.scrollTo({left:0,behavior:"smooth"});
}
window.TuchaFeed={push:push};
function myEvent(text,icon,rarity){
  push({name:me.first_name||me.username||"Ты",avatar:me.photo_url||"",text:text,icon:icon,rarity:rarity});
}
setTimeout(ensureFeed,400);
/* --- редкость --- */
function rarityOf(v){return v>=25?"legend":v>=5?"epic":v>=1?"rare":"common";}
/* --- модалка кейса: редкость, частицы, запись в ленту --- */
var csm=$("cs-modal");
if(csm){
  new MutationObserver(function(){
    if(!csm.classList.contains("active"))return;
    var tiles=[].slice.call(csm.querySelectorAll(".cs-modal-grid .cs-tile")),best=0,bestR="common";
    tiles.forEach(function(t){
      var m=(t.textContent||"").match(/\$\s*([\d.]+)/),v=m?parseFloat(m[1]):0,r=rarityOf(v);
      t.classList.add("w2r-"+r);if(v>=best){best=v;bestR=r;}
    });
    var rc=csm.getBoundingClientRect(),cx=rc.width/2,cy=rc.height/2;
    var pal={common:["#fff","#8cc8fb"],rare:["#fff","#5a8bff","#8cc8fb"],epic:["#fff","#ffb02e","#ffe08a"],legend:["#fff","#ff5ca8","#ffe08a","#8cc8fb"]}[bestR];
    setTimeout(function(){burst(cx,cy,pal,bestR==="common"?14:bestR==="legend"?48:30);},260);
    var tot=$("cs-modal-total"),demo=tot&&/Демо/.test(tot.textContent||"");
    if(!demo&&tiles.length&&best>0)myEvent("открыл кейс · $"+best.toFixed(2),"🎁",bestR==="common"?"":bestR);
  }).observe(csm,{attributes:true,attributeFilter:["class"]});
}
/* --- рулетка: шарик по окружности --- */
var rst=$("roulette-stage"),wrap=document.querySelector(".roulette-wheel-wrapper");
if(rst&&wrap){
  var rotor=document.createElement("div");rotor.className="rb-rotor";
  var ball=document.createElement("i");ball.className="rb-ball";rotor.appendChild(ball);wrap.appendChild(rotor);
  var was=false;
  new MutationObserver(function(){
    var now=rst.classList.contains("spinning");
    if(now&&!was){
      was=true;rotor.getAnimations&&rotor.getAnimations().forEach(function(a){a.cancel();});ball.getAnimations&&ball.getAnimations().forEach(function(a){a.cancel();});
      if(rotor.animate&&!reduce){
        rotor.animate([{transform:"translateZ(26px) rotate(0deg)"},{transform:"translateZ(26px) rotate(-2160deg)"}],{duration:5250,easing:"cubic-bezier(.13,.76,.12,1)",fill:"forwards"});
        ball.animate([{top:"1.8%",offset:0},{top:"1.8%",offset:.72},{top:"7.2%",offset:.9},{top:"5.2%",offset:.95},{top:"6.4%",offset:1}],{duration:5250,easing:"ease-in",fill:"forwards"});
      }
    }else if(!now&&was){
      was=false;wrap.classList.add("rb-hit");setTimeout(function(){wrap.classList.remove("rb-hit");},1300);
      var r=wrap.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height*.08,["#fff","#8cc8fb","#ffe08a"],14);
      var st=$("roulette-status");if(st&&/ВЫИГРЫШ/.test(st.textContent||""))myEvent(st.textContent.replace(/^\S+\s/,"").slice(0,40),"🎡","rare");
    }
  }).observe(rst,{attributes:true,attributeFilter:["class"]});
}
})();
</script>

<style id="mw-style">
/* ===== МЕГА КОЛЕСО (тёмный полноэкранный вид) ===== */
html body #screen-mw.game-screen{top:0!important;bottom:0!important;z-index:160!important;background:radial-gradient(120% 60% at 50% 0%,#141a2a 0%,#0a0d15 55%,#07090e 100%)!important;color:#fff!important;font-family:Montserrat,system-ui,-apple-system,"Segoe UI",sans-serif}
#screen-mw *{box-sizing:border-box}
#screen-mw .mw-top{position:sticky;top:0;z-index:10;display:flex;align-items:center;justify-content:space-between;padding:10px 14px 6px;padding-top:max(10px,env(safe-area-inset-top));background:linear-gradient(180deg,rgba(7,9,14,.92),rgba(7,9,14,0))}
#screen-mw .mw-back{background:rgba(255,255,255,.07)!important;border:1px solid rgba(255,255,255,.12)!important;color:#fff!important;font:800 13px Montserrat,system-ui,sans-serif;border-radius:12px;padding:8px 12px;cursor:pointer}
#screen-mw .mw-bal{display:flex;align-items:center;gap:5px;background:#151a26!important;border:1px solid rgba(255,255,255,.1);color:#fff!important;font:900 14px Montserrat,system-ui,sans-serif;border-radius:20px;padding:7px 13px;cursor:pointer}
#screen-mw .mw-bal i{font-style:normal;color:#4fdc68}
#screen-mw .mw-bal span{color:#fff!important}
#screen-mw .mw-wrap{width:100%;max-width:560px;margin:0 auto;padding:0 12px calc(36px + env(safe-area-inset-bottom))}
#screen-mw .mw-stage{position:relative;margin:-44px -12px 0;padding:0 0 10px;overflow:hidden}
#screen-mw .mw-arcwrap{position:relative;height:150px}
#screen-mw .mw-arc{position:absolute;left:0;right:0;top:44px;height:106px;overflow:hidden}
#screen-mw .mw-wheel{position:absolute;left:50%;top:410px;width:0;height:0;transform-origin:0 0;will-change:transform}
#screen-mw .mw-t{position:absolute;height:40px;top:-400px;border-radius:11px;display:flex;align-items:center;justify-content:center;font:italic 900 14px/1 Montserrat,system-ui,sans-serif;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.45);box-shadow:inset 0 2px 0 rgba(255,255,255,.38),inset 0 -3px 0 rgba(0,0,0,.22),0 3px 6px rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.18)}
#screen-mw .t2{background:linear-gradient(180deg,#52b4ff,#1d63d6)}
#screen-mw .t3{background:linear-gradient(180deg,#ffc04a,#e4780f)}
#screen-mw .t5{background:linear-gradient(180deg,#58e374,#16984a)}
#screen-mw .t50{background:linear-gradient(180deg,#ff5f78,#be1b3f)}
#screen-mw .mw-t.win{filter:brightness(1.3);box-shadow:0 0 0 2px #fff,0 0 16px 5px rgba(255,255,255,.55)}
#screen-mw .mw-t.lost{filter:grayscale(.85) brightness(.7)}
#screen-mw .mw-ptr{position:absolute;left:50%;top:94px;margin-left:-8px;width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-bottom:12px solid currentColor;color:#e8ecf4;transition:color .25s ease;filter:drop-shadow(0 0 5px currentColor);transform-origin:50% 100%;z-index:3}
#screen-mw .mw-ptr.tick{animation:mwTick .12s ease-out}
@keyframes mwTick{0%{transform:rotate(0)}35%{transform:rotate(-16deg)}100%{transform:rotate(0)}}
#screen-mw .mw-bars{display:flex;justify-content:center;align-items:flex-end;gap:3px;height:28px;margin:0 14px;overflow:hidden}
#screen-mw .mw-b{flex:0 1 5px;min-width:2px;border-radius:2px;transform-origin:50% 100%}
#screen-mw .mw-b.lost{opacity:.4}
#screen-mw .mw-b.new{animation:mwGrow .6s cubic-bezier(.2,.9,.3,1.2)}
@keyframes mwGrow{0%{transform:scaleY(0);opacity:0}100%{transform:scaleY(1);opacity:1}}
#screen-mw .mw-center{position:relative;height:78px;margin-top:4px;text-align:center}
#screen-mw .mw-center.hold .mw-big,#screen-mw .mw-center.hold .mw-sub{opacity:0}
#screen-mw .mw-big{font:900 44px/1.1 Montserrat,system-ui,sans-serif;font-variant-numeric:tabular-nums;color:#fff;letter-spacing:-.5px;transition:color .3s ease}
#screen-mw .mw-sub{font:700 12px/1.3 Montserrat,system-ui,sans-serif;color:#7d8798;margin-top:2px;padding:0 10px}
#screen-mw .mw-sub b{color:#5ee2a0}
#screen-mw .mw-big.gold{color:#ffc83d;text-shadow:0 0 20px rgba(255,190,50,.5);font-size:38px}
#screen-mw .mw-big.c2{color:#5cb8ff}#screen-mw .mw-big.c3{color:#ffb73a}#screen-mw .mw-big.c5{color:#4fe06c}#screen-mw .mw-big.c50{color:#ff5f78}#screen-mw .mw-big.c0{color:#ff7d92}
#screen-mw .mw-big.pop,#screen-mw .mw-sub.pop{animation:mwPop .38s cubic-bezier(.2,.9,.3,1.2)}
@keyframes mwPop{0%{opacity:0;transform:translateY(7px) scale(.92)}100%{opacity:1;transform:none}}
/* доп. рулетка: маленькое окошко с двумя быстрыми барабанами */
#screen-mw .mw-pop{position:absolute;left:50%;top:116px;width:196px;height:52px;margin-left:-98px;display:flex;border-radius:15px;background:linear-gradient(180deg,#0b0f1a,#04060b);border:2px solid #d9a93f;box-shadow:0 8px 20px rgba(0,0,0,.6),0 0 16px rgba(217,169,63,.3),inset 0 0 12px rgba(0,0,0,.7);opacity:0;transform:scale(.6) translateY(-8px);pointer-events:none;z-index:4;overflow:hidden;transition:opacity .2s ease,transform .3s cubic-bezier(.2,.9,.3,1.25),border-color .3s,box-shadow .3s}
#screen-mw .mw-pop.on{opacity:1;transform:none}
#screen-mw .mw-pop.win{border-color:#5ee27a;box-shadow:0 8px 20px rgba(0,0,0,.6),0 0 20px rgba(94,226,122,.55),inset 0 0 12px rgba(0,0,0,.7)}
#screen-mw .mw-pop.lose{border-color:#ff5f78;box-shadow:0 8px 20px rgba(0,0,0,.6),0 0 18px rgba(255,95,120,.45),inset 0 0 12px rgba(0,0,0,.7)}
#screen-mw .mw-pslot{flex:1;position:relative;overflow:hidden}
#screen-mw .mw-pslot+.mw-pslot{border-left:2px solid rgba(217,169,63,.7)}
#screen-mw .mw-pview{position:absolute;inset:0;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent,#000 22%,#000 78%,transparent);mask-image:linear-gradient(180deg,transparent,#000 22%,#000 78%,transparent)}
#screen-mw .mw-xstrip{position:absolute;left:0;right:0;top:50%;display:flex;flex-direction:column;will-change:transform}
#screen-mw .mw-xi{flex:none;height:40px;display:flex;align-items:center;justify-content:center}
#screen-mw .mw-xi b{width:68px;height:32px;border-radius:10px;display:flex;align-items:center;justify-content:center;font:italic 900 17px/1 Montserrat,system-ui,sans-serif;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.45);box-shadow:inset 0 2px 0 rgba(255,255,255,.4),inset 0 -3px 0 rgba(0,0,0,.22);transition:transform .35s cubic-bezier(.2,.9,.3,1.3),filter .35s ease}
#screen-mw .mw-xi .x0{background:linear-gradient(180deg,#d2415a,#8f1a31);font-style:normal;font-size:19px}
#screen-mw .mw-xi .x1{background:linear-gradient(180deg,#2b3347,#1a2031);color:#9aa6bf;font-style:normal;font-size:22px;text-shadow:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
#screen-mw .mw-xi .xm{background:linear-gradient(180deg,#ffd66b,#e8901c)}
#screen-mw .mw-xi .xm.hi{background:linear-gradient(180deg,#c28bff,#7a3fd8)}
#screen-mw .mw-xi b.hit{transform:scale(1.08);filter:brightness(1.2)}
#screen-mw .mw-fx{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:5}
#screen-mw .mw-fx s{position:absolute;left:50%;top:150px;width:7px;height:11px;border-radius:2px;opacity:0;animation:mwFx 1.3s cubic-bezier(.15,.7,.3,1) forwards}
@keyframes mwFx{0%{opacity:1;transform:translate(0,0) rotate(0)}100%{opacity:0;transform:translate(var(--dx),var(--dy)) rotate(var(--rot))}}
/* ставка */
#screen-mw .mw-panel{margin-top:8px;background:#0f131c;border:1px solid #1b2230;border-radius:16px;padding:10px 12px}
#screen-mw .mw-lab{font:800 10px/1 Montserrat,system-ui,sans-serif;letter-spacing:.8px;color:#667085}
#screen-mw .mw-row{display:flex;align-items:center;gap:8px;margin-top:7px}
#screen-mw .mw-sq{width:36px;height:34px;flex:none;border-radius:10px;background:#171c28!important;border:1px solid #232b3c!important;color:#fff!important;font:900 20px/1 Montserrat,system-ui,sans-serif;cursor:pointer;padding:0}
#screen-mw .mw-sq:active,#screen-mw .mw-chips button:active{transform:scale(.94)}
#screen-mw .mw-in{flex:1;min-width:0;text-align:center;background:transparent!important;border:0!important;outline:0;color:#fff!important;font:900 20px/1 Montserrat,system-ui,sans-serif;padding:4px 0;-webkit-appearance:none;appearance:none}
#screen-mw .mw-chips{display:flex;gap:8px;margin-top:8px}
#screen-mw .mw-chips button{flex:1;height:36px;border-radius:11px;background:#131824!important;border:1px solid #1f2736!important;color:#aab6cc!important;font:900 12px Montserrat,system-ui,sans-serif;cursor:pointer}
#screen-mw .mw-cells{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:10px}
#screen-mw .mw-col{min-width:0}
#screen-mw .mw-cell{position:relative;width:100%;height:46px;border-radius:14px;border:1px solid rgba(255,255,255,.22)!important;color:#fff!important;font:italic 900 18px/1 Montserrat,system-ui,sans-serif;text-shadow:0 1px 2px rgba(0,0,0,.4);box-shadow:inset 0 2px 0 rgba(255,255,255,.38),inset 0 -4px 0 rgba(0,0,0,.2),0 5px 12px rgba(0,0,0,.45);cursor:pointer;transition:transform .2s ease,filter .3s ease,box-shadow .3s ease}
#screen-mw .mw-cell:active{transform:scale(.95)}
#screen-mw .mw-col.dim .mw-cell{filter:brightness(.45) saturate(.7);pointer-events:none}
#screen-mw .mw-col.pick .mw-cell{filter:none;pointer-events:none;transform:scale(1.03);box-shadow:0 0 0 2px rgba(255,255,255,.7),0 0 14px 2px rgba(255,255,255,.3)}
#screen-mw .mw-col.win .mw-cell{filter:none;transform:scale(1.05);box-shadow:0 0 0 2px #fff,0 0 22px 6px rgba(255,255,255,.5)}
#screen-mw .mw-mine{position:absolute;top:-8px;right:-4px;display:none;background:#fff;color:#0a1020;font:900 10px/1 Montserrat,system-ui,sans-serif;border-radius:9px;padding:3px 6px;font-style:normal;text-shadow:none;box-shadow:0 2px 6px rgba(0,0,0,.4)}
#screen-mw .mw-mine.on{display:block}
#screen-mw .mw-tot{margin-top:6px;text-align:center;font:800 10px/1.2 Montserrat,system-ui,sans-serif;color:#7d8798;min-height:12px}
#screen-mw .mw-list{margin-top:4px;display:flex;flex-direction:column;gap:3px}
#screen-mw .mw-p{display:flex;align-items:center;gap:4px;padding:3px 4px;border-radius:9px;background:#10151f;font:700 10px/1 Montserrat,system-ui,sans-serif;color:#d5deee;min-width:0}
#screen-mw .mw-p.me{background:#1b2436;box-shadow:inset 0 0 0 1px rgba(255,255,255,.28)}
#screen-mw .mw-av{flex:none;width:16px;height:16px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:900 9px/1 Montserrat,system-ui,sans-serif;color:#fff;overflow:hidden;background-size:cover;background-position:center}
#screen-mw .mw-pn{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#screen-mw .mw-p b{flex:none;font-weight:900;color:#fff}
#screen-mw .mw-more{text-align:center;font:700 10px/1 Montserrat,system-ui,sans-serif;color:#667085;padding:2px}
#screen-mw .mw-msg{margin-top:10px;text-align:center;font:700 11px/1.35 Montserrat,system-ui,sans-serif;color:#ff9aaa;min-height:14px}
#screen-mw .mw-hint{margin-top:6px;text-align:center;font:700 10px/1.4 Montserrat,system-ui,sans-serif;color:#566074}
#mw-toast{position:fixed;left:50%;bottom:calc(24px + env(safe-area-inset-bottom));transform:translateX(-50%) translateY(20px);z-index:400;max-width:88vw;background:rgba(14,18,28,.97);color:#fff;font:800 13px/1.35 Montserrat,system-ui,sans-serif;padding:10px 16px;border-radius:14px;border:1px solid rgba(255,255,255,.18);box-shadow:0 8px 24px rgba(0,0,0,.5);opacity:0;pointer-events:none;transition:opacity .25s ease,transform .25s ease}
#mw-toast.on{opacity:1;transform:translateX(-50%) translateY(0)}
</style>

<script id="mw-script">
/* ===== МЕГА КОЛЕСО: клиент ===== */
(function () {
    const R = 380, HH = 20;              // радиус колеса и половина высоты плитки, px (CSS: top:-(R+HH) = -364px, .mw-wheel top = 374px)
    const PAD = 6, TT = 38, HOLD = 1700, XPOW = 3;                       // запас ячеек по краям ленты доп. колеса (бесшовный круг)
    const XH = 40;                       // высота ячейки доп. колеса, px (вертикальная лента в мини-окне)
    let cfg = null, st = null, off = 0, open = false, raf = 0, pollT = 0, built = false;
    let curId = null, pend = {}, tiles = [], N = 64, STEP = 360 / 64, M = 30, strip = null, tstrip = null;
    let lastDone = null, lastRes = null, sig = {}, txt = {}, tTimer = 0;
    let tileState = "", hitFor = null, hitEls = [], fxFor = null;
    let lastTick = null, lastTickT = 0, lastPm = 0, lastN = 0, spd = 0, heldPrev = false;
    const TYPE_CLS = {2: "t2", 3: "t3", 5: "t5", 50: "t50"};
    const PTR = {2: "#4fb4ff", 3: "#ffb53a", 5: "#4fdc68", 50: "#ff5470"};
    const el = id => document.getElementById(id);
    const lab = t => "x" + t;

    function toast(m) {
        const t = el("mw-toast"); t.textContent = m; t.classList.add("on");
        clearTimeout(tTimer); tTimer = setTimeout(() => t.classList.remove("on"), 2400);
    }
    function setBal(v) { v = Number(v); if (!isFinite(v)) return; balance = Math.round(v * 100) / 100; updateBalanceUI(); }
    function now() { return Date.now() + off; }

    async function post(payload) {
        if (!tg?.initData) throw new Error("Открой игру через Telegram-бота, а не по ссылке в браузере.");
        const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 45000);
        let r, txtR = "";
        try {
            r = await fetch(MINES_URL, { method: "POST", body: JSON.stringify({ ...payload, initData: tg.initData }), signal: ctl.signal });
            txtR = await r.text();
        } catch (e) {
            if (e && e.name === "AbortError") throw new Error("Сервер игры не ответил. Подожди несколько секунд и повтори.");
            throw new Error("Нет связи с сервером игры.");
        } finally { clearTimeout(to); }
        let d; try { d = JSON.parse(txtR); } catch (e) { throw new Error("Сервер игры ответил HTTP " + r.status + "."); }
        return d;
    }

    // ---------- построение ----------
    function strips(host, arr, mk) {
        let h = ""; const L = arr.length;
        for (let j = 0; j < L + PAD * 2; j++) h += '<div class="mw-xi">' + mk(arr[(((j - PAD) % L) + L) % L]) + '</div>';
        host.innerHTML = h;
    }
    function build() {
        N = cfg.wheel.length; STEP = 360 / N; M = cfg.reel.length;
        const W = Math.max(24, Math.floor(2 * Math.PI * R * STEP / 360) - 5);
        const w = el("mw-wheel"); w.innerHTML = ""; tiles = [];
        cfg.wheel.forEach((t, i) => {
            const d = document.createElement("div");
            d.className = "mw-t " + TYPE_CLS[t]; d.textContent = lab(t);
            d.style.width = W + "px"; d.style.left = (-W / 2) + "px"; d.style.transformOrigin = (W / 2) + "px " + (R + HH) + "px";
            d.style.transform = "rotate(" + (i * STEP).toFixed(3) + "deg)";
            w.appendChild(d); tiles.push(d);
        });
        tstrip = el("mw-tstrip"); strip = el("mw-xstrip");
        strips(tstrip, cfg.wheel, t => '<b class="' + TYPE_CLS[t] + '">x' + t + '</b>');
        strips(strip, cfg.reel, v => v === 0 ? '<b class="x0">\u2715</b>' : v === 1 ? '<b class="x1">\u2014</b>' : '<b class="xm' + (v >= 7 ? " hi" : "") + '">x' + v + '</b>');
        const c = el("mw-cells"); c.innerHTML = "";
        cfg.cells.forEach(x => {
            const col = document.createElement("div"); col.className = "mw-col"; col.id = "mw-col" + x;
            col.innerHTML = '<button type="button" class="mw-cell ' + TYPE_CLS[x] + '" data-c="' + x + '">x' + x + '<em class="mw-mine" id="mw-mine' + x + '"></em></button><div class="mw-tot" id="mw-tot' + x + '"></div><div class="mw-list" id="mw-list' + x + '"></div>';
            col.querySelector("button").onclick = () => placeBet(x);
            c.appendChild(col);
        });
        built = true;
    }

    // ---------- движение (те же формулы, что и на сервере) ----------
    function driftMs(t) {
        const Rm = cfg.motion.ramp;
        if (t <= 0) return 0;
        if (t >= Rm) return t - Rm / 2;
        const x = t / Rm; return Rm * (x * x * x - x * x * x * x / 2);
    }
    // позиция «колеса» pl в момент n: плавный дрейф → плавный разгон → долгое мягкое торможение
    function trackPos(pl, n) {
        const r = st.round;
        if (pl.pe === undefined || n < r.betEnd) return pl.p0 + pl.idle * driftMs(n - r.S) / 1000;
        const t = (n - r.betEnd) / 1000, T = pl.dur / 1000;
        if (t >= T) return pl.pe;
        const v0 = pl.idle, Tu = cfg.motion.tu, k = cfg.motion.k, D = pl.pe - pl.ps;
        const vmax = (D - v0 * Tu / 2) / (Tu / 2 + (T - Tu) / (k + 1));
        if (t < Tu) { const x = t / Tu; return pl.ps + v0 * t + (vmax - v0) * Tu * (x * x * x - x * x * x * x / 2); }
        const p1 = pl.ps + v0 * Tu / 2 + vmax * Tu / 2, q = (t - Tu) / (T - Tu);
        return p1 + vmax * (T - Tu) / (k + 1) * (1 - Math.pow(1 - q, k + 1));
    }
    function phase() {
        const r = st.round, n = now();
        if (n < r.betEnd) return "bet";
        if (n < r.spinEnd) return r.m.pe === undefined ? "wait" : "spin";
        if (n < r.endAt) return "result";
        return "next";
    }
    function setTxt(id, v, html) { if (txt[id] !== v) { txt[id] = v; if (html) el(id).innerHTML = v; else el(id).textContent = v; } }
    function setCls(id, v) { if (txt["c" + id] !== v) { txt["c" + id] = v; el(id).className = v; } }
    function pop(id) { const e = el(id); e.classList.remove("pop"); void e.offsetWidth; e.classList.add("pop"); }

    function setTile(state, seg) {
        if (tileState === state + seg) return;
        tileState = state + seg;
        tiles.forEach((t, i) => {
            t.classList.toggle("win", state === "win" && i === seg);
            t.classList.toggle("lost", state === "lost" && i === seg);
        });
    }
    function clearHit() { hitEls.forEach(e => e.classList.remove("hit")); hitEls = []; hitFor = null; }
    function markHit(r) {
        if (hitFor === r.id) return; hitFor = r.id;
        const a = r.seg, b = ((Math.round(r.x.pe) % M) + M) % M;
        [[tstrip, a, N], [strip, b, M]].forEach(p => [PAD + p[1], PAD + p[1] + p[2]].forEach(j => { const e = p[0].children[j]; if (e) { const x = e.firstChild; x.classList.add("hit"); hitEls.push(x); } }));
    }
    function roundReset() {
        pend = {}; txt = {}; sig = {};
        tileState = ""; setTile("", -1); clearHit(); lastTick = null; spd = 0;
        el("mw-ptr").style.color = "#e8ecf4";
    }

    function burst() {
        const host = el("mw-fx"), cols = ["#ffd66b", "#ff8a3d", "#5ee27a", "#6cc6ff", "#ff6a85", "#ffffff"];
        for (let i = 0; i < 32; i++) {
            const s = document.createElement("s"), a = Math.random() * Math.PI * 2, d = 90 + Math.random() * 140;
            s.style.cssText = "--dx:" + (Math.cos(a) * d).toFixed(0) + "px;--dy:" + (Math.sin(a) * d * 0.8 + 70).toFixed(0) + "px;--rot:" + (Math.random() * 720 - 360).toFixed(0) + "deg;background:" + cols[i % cols.length] + ";animation-delay:" + (Math.random() * 0.12).toFixed(2) + "s";
            host.appendChild(s); setTimeout(() => s.remove(), 1700);
        }
    }

    // доп. рулетка: быстрый разгон и резкое торможение (≈1.8 с), позиции считаются по данным сервера
    function xPos(n) {
        const r = st.round, T = r.x.dur, q = Math.max(0, Math.min(1, (n - r.betEnd) / T)), e = 1 - Math.pow(1 - q, XPOW);
        return { x: r.x.ps + (r.x.pe - r.x.ps) * e, t: r.seg - TT * (1 - e), q: q, v: (r.x.pe - r.x.ps) * XPOW * Math.pow(1 - q, XPOW - 1) / (T / 1000) };
    }
    // ---------- кадр ----------
    function frame() {
        if (!open) return;
        raf = requestAnimationFrame(frame);
        if (!st || !built) return;
        const n = now(), r = st.round, ph = phase();
        const pm = trackPos(r.m, n);
        el("mw-wheel").style.transform = "rotate(" + (-(((pm % N) + N) % N) * STEP).toFixed(3) + "deg)";

        const have = r.m.pe !== undefined;
        const mainStopped = have && n >= r.betEnd + r.m.dur;
        const extra = r.extra;
        const done = ph === "result" || ph === "next";
        const mult = !have ? 0 : (r.mult !== undefined ? r.mult : (extra === 0 ? 0 : Math.min(cfg.max_mult, r.type * extra)));

        // барабаны доп. рулетки
        let xStopped = false, popOn = false;
        if (have) {
            const p = xPos(n); xStopped = p.q >= 1;
            const mod = (v, L) => ((v % L) + L) % L;
            tstrip.style.transform = "translate3d(0," + (-(PAD + mod(p.t, N) + 0.5) * XH).toFixed(2) + "px,0)";
            strip.style.transform = "translate3d(0," + (-(PAD + mod(p.x, M) + 0.5) * XH).toFixed(2) + "px,0)";
            const bl = xStopped ? "none" : "blur(" + Math.min(3.2, p.v / 45).toFixed(2) + "px)";
            if (txt.bl !== bl) { txt.bl = bl; tstrip.style.filter = bl; strip.style.filter = bl; }
            popOn = n >= r.betEnd && n < r.betEnd + r.x.dur + HOLD;
        }
        let xc = "mw-pop" + (popOn ? " on" : "");
        if (xStopped) xc += extra === 0 ? " lose" : (extra > 1 ? " win" : "");
        setCls("mw-pop", xc);
        if (xStopped) markHit(r);
        setCls("mw-center", "mw-center" + (popOn ? " hold" : ""));
        if (heldPrev && !popOn) { pop("mw-big"); pop("mw-sub"); }
        heldPrev = popOn;

        // указатель: белый на ставках, во время вращения цвет плитки под ним; «тики»
        const ti = Math.floor(pm + 0.5);
        if (n > lastN) spd = Math.abs(pm - lastPm) / ((n - lastN) / 1000);
        lastPm = pm; lastN = n;
        if (ph === "spin" && !mainStopped && lastTick !== null && ti !== lastTick && n - lastTickT >= 75 && spd < 14) {
            const p = el("mw-ptr"); p.classList.remove("tick"); void p.offsetWidth; p.classList.add("tick");
            haptic("light"); lastTickT = n;
        }
        lastTick = ti;
        if (mainStopped) {
            const lost = done && extra === 0;
            setTile(lost ? "lost" : "win", r.seg);
            el("mw-ptr").style.color = lost ? "#8fa0c0" : PTR[r.type];
        } else {
            setTile("", -1);
            el("mw-ptr").style.color = ph === "spin" ? PTR[cfg.wheel[((ti % N) + N) % N]] : "#e8ecf4";
        }

        // центр, как в референсе: таймер → (окошко) → «Удачи!» → итог
        let big, bcls, sub, html = false, key;
        if (ph === "bet" || ph === "wait") { key = "bet"; big = Math.max(0, (r.betEnd - n) / 1000).toFixed(1); bcls = "mw-big"; sub = "До начала осталось"; }
        else if (ph === "spin") { key = "spin"; big = "Удачи!"; bcls = "mw-big gold"; sub = "Колесо крутится"; }
        else if (ph === "result") {
            const me = st.me, pay = me && me.payout > 0 ? ' · <b>+$' + money(me.payout) + '</b>' : "";
            html = true;
            if (extra === 0) { key = "lose"; big = "\u2715"; bcls = "mw-big c0"; sub = "Раунд завершён · проигрыш"; }
            else { key = "win"; big = "x" + mult; bcls = "mw-big c" + r.type; sub = "Раунд завершён" + pay; }
        } else { key = "next"; big = "Новый раунд…"; bcls = "mw-big gold"; sub = ""; html = true; }
        if (txt.key !== key) { txt.key = key; pop("mw-big"); pop("mw-sub"); }
        setCls("mw-big", bcls + (el("mw-big").classList.contains("pop") ? " pop" : ""));
        setTxt("mw-big", big); setTxt("mw-sub", sub, html);

        if (ph === "result" && mult > 0 && fxFor !== r.id && (mult >= 10 || (st.me && st.me.payout > 0))) { fxFor = r.id; burst(); }
        if (ph === "result" && lastRes !== r.id) { lastRes = r.id; haptic(mult > 0 ? "heavy" : "light"); }

        cfg.cells.forEach(x => {
            let c = "mw-col";
            if (ph === "bet") c += "";
            else if (done && extra > 0 && r.type === x) c += " win";
            else if (!done && mainStopped && r.type === x) c += " pick";
            else c += " dim";
            setCls("mw-col" + x, c);
        });
    }

    // ---------- отрисовка списков ----------
    function colorOf(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return "hsl(" + (h % 360) + ",62%,52%)"; }
    function renderBoard() {
        if (!st || !built) return;
        cfg.cells.forEach(x => {
            const b = st.board[x] || { sum: 0, count: 0, rows: [], more: 0 };
            const key = JSON.stringify(b);
            if (sig["b" + x] !== key) {
                sig["b" + x] = key;
                el("mw-tot" + x).textContent = b.count ? "$" + money(b.sum) + " · " + b.count : "";
                el("mw-list" + x).innerHTML = b.rows.map(p => {
                    const av = p.p ? '<span class="mw-av" style="background-image:url(\'' + esc(p.p) + '\')"></span>'
                        : '<span class="mw-av" style="background:' + colorOf(p.n) + '">' + esc(String(p.n).slice(0, 1).toUpperCase()) + '</span>';
                    return '<div class="mw-p' + (p.me ? " me" : "") + '">' + av + '<span class="mw-pn">' + esc(p.me ? "Ты" : p.n) + '</span><b>$' + money(p.a) + '</b></div>';
                }).join("") + (b.more ? '<div class="mw-more">+' + b.more + ' ещё</div>' : "");
            }
        });
        renderMine();
    }
    function renderMine() {
        if (!st || !built) return;
        cfg.cells.forEach(x => {
            const v = (st.mine[x] || 0) + (pend[x] || 0), m = el("mw-mine" + x);
            if (v > 0.0001) { m.textContent = "$" + money(v); m.classList.add("on"); } else m.classList.remove("on");
        });
    }
    // история: цветная полоска на раунд, слева — старые, справа — новые. Цвет = выпавший сектор (как плитки колеса),
    // высота = итоговый множитель (по логарифму). Проигрышные раунды — низкие полупрозрачные полоски того же цвета.
    const BAR = {2: "linear-gradient(180deg,#8fd6ff,#1f80e8)", 3: "linear-gradient(180deg,#ffd983,#ee8a14)", 5: "linear-gradient(180deg,#8cf59a,#22a448)", 50: "linear-gradient(180deg,#ff8da0,#bd1f42)"};
    function renderHist() {
        const all = st.history || [], key = JSON.stringify(all);
        if (sig.h === key) return;
        const first = sig.h === undefined; sig.h = key;
        const h = all.slice(-40);
        el("mw-bars").innerHTML = h.map((x, i) => {
            const m = x.m || 0, hh = m <= 0 ? 4 : Math.min(26, 8 + 18 * Math.log(m) / Math.log(50));
            const isNew = !first && i === h.length - 1;
            return '<div class="mw-b' + (isNew ? " new" : "") + (m <= 0 ? " lost" : "") + '" title="' + (m <= 0 ? "x" + x.t + " · проигрыш" : "x" + x.t + " · итог x" + m) + '" style="height:' + hh.toFixed(1) + 'px;background:' + (BAR[x.t] || "#4fb4ff") + '"></div>';
        }).join("");
    }

    // ---------- опрос сервера ----------
    function onState(d) {
        cfg = d.cfg; if (!built) build();
        st = d;
        if (d.round.id !== curId) { curId = d.round.id; roundReset(); }
        if (d.balance !== undefined) setBal(d.balance);
        if (d.enabled === false) el("mw-msg").textContent = "Игра временно отключена администратором.";
        else el("mw-msg").textContent = "";
        if (d.me && d.me.done && lastDone !== curId) {
            lastDone = curId;
            if (d.me.balance != null) setBal(d.me.balance);
            else if (typeof refreshPlayerSettings === "function") refreshPlayerSettings();
        }
        renderBoard(); renderHist();
    }
    async function poll(first) {
        if (!open) return;
        clearTimeout(pollT);
        let delay = 1000;
        try {
            const t0 = Date.now();
            const d = await post({ action: "wheel_state", init: first ? 1 : 0 });
            const t1 = Date.now();
            if (d.status !== "success") throw new Error(d.message || "Ошибка сервера");
            off = d.now + (t1 - t0) / 2 - t1;
            onState(d);
            const r = d.round, n = now();
            const next = [r.betEnd, r.spinEnd, r.endAt].filter(t => t > n).sort((a, b) => a - b)[0];
            if (next) delay = Math.max(300, Math.min(1000, next - n + 150));
        } catch (e) {
            el("mw-msg").textContent = String(e && e.message || e);
            if (!st) { setTxt("mw-big", "—"); setTxt("mw-sub", "Нет связи с сервером"); }
            delay = 2500;
            first = !st;
        }
        if (open) pollT = setTimeout(() => poll(first && !st), delay);
    }

    // ---------- ставки ----------
    function readBet() {
        const v = parseFloat(String(el("mw-bet").value).replace(",", "."));
        return isFinite(v) ? Math.round(v * 100) / 100 : 0;
    }
    function writeBet(v) { el("mw-bet").value = money(Math.max(0.01, v)); }
    window.mwStep = function (dir) { const v = readBet(); const s = v >= 1 ? 1 : 0.1; writeBet(Math.max(0.01, v + dir * s)); haptic("light"); };
    window.mwChip = function (k) {
        const v = readBet(), max = Math.min(cfg ? cfg.max_bet : 10, Math.max(0.01, balance));
        if (k === "half") writeBet(Math.max(0.01, v / 2));
        else if (k === "x2") writeBet(Math.min(cfg ? cfg.max_bet : 10, v * 2));
        else writeBet(max);
        haptic("light");
    };
    async function placeBet(cell) {
        if (!st || phase() !== "bet") { toast("Ставки сейчас закрыты"); return; }
        const amt = readBet();
        if (!(amt >= cfg.min_bet)) { toast("Минимальная ставка $" + money(cfg.min_bet)); return; }
        if (amt > balance + 1e-9) { toast("Недостаточно средств"); return; }
        const have = (st.mine[cell] || 0) + (pend[cell] || 0);
        if (have + amt > cfg.max_bet + 1e-9) { toast("Максимум $" + cfg.max_bet + " на один сектор"); return; }
        const rid = curId;
        pend[cell] = (pend[cell] || 0) + amt; balance = Math.round((balance - amt) * 100) / 100; updateBalanceUI(); renderMine(); haptic("medium");
        try {
            const d = await post({ action: "wheel_bet", cell: cell, amount: amt });
            if (d.status !== "success") throw new Error(d.message || "Ставка не принята");
            if (rid === curId) { pend[cell] = Math.max(0, (pend[cell] || 0) - amt); st.mine = d.mine; }
            setBal(d.balance);
        } catch (e) {
            if (rid === curId) pend[cell] = Math.max(0, (pend[cell] || 0) - amt);
            balance = Math.round((balance + amt) * 100) / 100; updateBalanceUI();
            toast(String(e && e.message || e));
        }
        renderMine();
    }

    // ---------- вход / выход ----------
    window.mwOpen = function () {
        open = true; st = null; lastRes = null; lastN = 0;
        setTxt("mw-big", "—"); setTxt("mw-sub", "Подключаемся…"); roundReset(); curId = null;
        poll(true); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
    };
    window.mwClose = function () { open = false; clearTimeout(pollT); cancelAnimationFrame(raf); };
})();
</script>

</body>
</html>
