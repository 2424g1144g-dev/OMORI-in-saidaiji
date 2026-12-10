const T = {
    empty: 0,
    floor: 1,
};

const TILE_SIZE = 54;

const MONO_DREAM = [
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0],
[0,0,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0],
[0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,0,0],
[0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0],
[0,0,1,1,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,1,0,0],
[0,0,1,1,1,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1,0,0],
[0,0,0,1,1,0,0,1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1,0,0],
[0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,0,0,0,0,0,0,1,0,0],
[0,0,1,1,1,0,0,1,0,0,0,0,0,1,1,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0],
[0,0,1,0,0,0,0,1,1,1,1,1,1,1,1,0,0,1,1,1,1,0,0,0,1,1,1,0,0,0,1,1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,0,0],
[0,0,1,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,0,0],
[0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,1,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0],
[0,0,1,1,1,1,1,0,0,0,0,1,1,1,1,1,0,0,0,1,1,1,0,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0],
[0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,1,1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0],
[0,1,1,0,0,0,1,0,0,0,1,1,1,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,1,1,0,0,0,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
];

const ROWS = MONO_DREAM.length;
const COLS = MONO_DREAM[0].length;
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const state = {
isRunning: false, // action() が呼ばれるまで false
animationId: null,
player: {
    gridX: 2, // MONO_DREAMの通路(1)の上からスタート
    gridY: 4,
    pixelX: 2 * TILE_SIZE,
    pixelY: 4 * TILE_SIZE,
    facing: "right",
},
camera: { x: 0, y: 0 },
heldDirections: [],
moveCooldown: 0,
};

// 通行可能かどうかの判定（MONO_DREAM用に修正）
function isWalkable(tile) {
return tile === T.floor;
}

function resizeCanvas() {
const dpr = window.devicePixelRatio || 1;
canvas.width = Math.floor(window.innerWidth * dpr);
canvas.height = Math.floor(window.innerHeight * dpr);
canvas.style.width = `${window.innerWidth}px`;
canvas.style.height = `${window.innerHeight}px`;
ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function tryMove(dx, dy, facing) {
state.player.facing = facing;
const nx = state.player.gridX + dx;
const ny = state.player.gridY + dy;

if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) return false;
// SCHOOL_MAP ではなく MONO_DREAM を参照
if (!isWalkable(MONO_DREAM[ny][nx])) return false;

state.player.gridX = nx;
state.player.gridY = ny;
return true;
}

function update(dt) {
if (state.moveCooldown > 0) state.moveCooldown -= dt;

if (state.heldDirections.length > 0 && state.moveCooldown <= 0) {
    const dir = state.heldDirections[state.heldDirections.length - 1];
    let moved = false;
    if (dir === "up") moved = tryMove(0, -1, "up");
    else if (dir === "down") moved = tryMove(0, 1, "down");
    else if (dir === "left") moved = tryMove(-1, 0, "left");
    else if (dir === "right") moved = tryMove(1, 0, "right");
    state.moveCooldown = moved ? 0.13 : 0.16;
}

const tx = state.player.gridX * TILE_SIZE;
const ty = state.player.gridY * TILE_SIZE;
const lerp = 1 - Math.pow(0.0005, dt);

state.player.pixelX += (tx - state.player.pixelX) * lerp;
state.player.pixelY += (ty - state.player.pixelY) * lerp;
if (Math.abs(tx - state.player.pixelX) < 0.2) state.player.pixelX = tx;
if (Math.abs(ty - state.player.pixelY) < 0.2) state.player.pixelY = ty;

const targetCamX = state.player.pixelX + TILE_SIZE / 2 - window.innerWidth / 2;
const targetCamY = state.player.pixelY + TILE_SIZE / 2 - window.innerHeight / 2;
const camLerp = 1 - Math.pow(0.002, dt);

state.camera.x += (targetCamX - state.camera.x) * camLerp;
state.camera.y += (targetCamY - state.camera.y) * camLerp;
}

// 塗りつぶし処理を追加（隙間防止の0.6px重ね描き）
function drawMonoDreamFloor(x, y, s) {
ctx.fillStyle = "#000000";
ctx.fillRect(x - 0.3, y - 0.3, s + 0.6, s + 0.6);
}

function drawPlayer(camX, camY) {
    const pad = 9;
    const size = TILE_SIZE - pad * 2;
    const x = state.player.pixelX - camX + pad;
    const y = state.player.pixelY - camY + pad;

    ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
    ctx.beginPath();
    ctx.roundRect(x + 2, y + 4, size, size, 9);
    ctx.fill();

    ctx.fillStyle = "#ef4444";
    ctx.beginPath();
    ctx.roundRect(x, y, size, size, 9);
    ctx.fill();

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    const cx = x + size / 2;
    const cy = y + size / 2;
    const f = state.player.facing;

    if (f === "left" || f === "right") {
        const ox = f === "left" ? -5 : 5;
        ctx.beginPath();
        ctx.arc(cx + ox, cy - 5, 2.6, 0, Math.PI * 2);
        ctx.arc(cx + ox, cy + 5, 2.6, 0, Math.PI * 2);
        ctx.fill();
    } else {
        const oy = f === "up" ? -5 : 5;
        ctx.beginPath();
        ctx.arc(cx - 5, cy + oy, 2.6, 0, Math.PI * 2);
        ctx.arc(cx + 5, cy + oy, 2.6, 0, Math.PI * 2);
        ctx.fill();
    }
}

function render() {
    const viewW = window.innerWidth;
    const viewH = window.innerHeight;
    const camX = state.camera.x;
    const camY = state.camera.y;

    // 背景クリア（白）
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, viewW, viewH);

    const startCol = Math.max(0, Math.floor(camX / TILE_SIZE) - 1);
    const endCol = Math.min(COLS - 1, Math.ceil((camX + viewW) / TILE_SIZE) + 1);
    const startRow = Math.max(0, Math.floor(camY / TILE_SIZE) - 1);
    const endRow = Math.min(ROWS - 1, Math.ceil((camY + viewH) / TILE_SIZE) + 1);

    for (let r = startRow; r <= endRow; r++) {
        for (let c = startCol; c <= endCol; c++) {
            const tile = MONO_DREAM[r][c];
            if (tile === T.empty) continue;
            const sx = c * TILE_SIZE - camX;
            const sy = r * TILE_SIZE - camY;
            if (tile === T.floor) {
                drawMonoDreamFloor(sx, sy, TILE_SIZE);
            }
        }
    }
    drawPlayer(camX, camY);
}

// 入力ハンドリング
function addDirection(dir) {
    if (!state.heldDirections.includes(dir)) {
        state.heldDirections.push(dir);
        state.moveCooldown = 0;
    }
}

function removeDirection(dir) {
    state.heldDirections = state.heldDirections.filter((d) => d !== dir);
}

function keyToDir(key) {
    if (key === "ArrowUp" || key === "w" || key === "W") return "up";
    if (key === "ArrowDown" || key === "s" || key === "S") return "down";
    if (key === "ArrowLeft" || key === "a" || key === "A") return "left";
    if (key === "ArrowRight" || key === "d" || key === "D") return "right";
    return null;
}

window.addEventListener("keydown", (e) => {
    if (!state.isRunning) return; // 起動前は無視
    const dir = keyToDir(e.key);
    if (dir) {
        e.preventDefault();
        addDirection(dir);
    }
});

window.addEventListener("keyup", (e) => {
    const dir = keyToDir(e.key);
    if (dir) removeDirection(dir);
});

window.addEventListener("blur", () => {
    state.heldDirections = [];
});

window.addEventListener("resize", () => {
    if (state.isRunning) resizeCanvas();
    });

    let lastTime = 0;
    function loop(now) {
    if (!state.isRunning) return;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    update(dt);
    render();
    state.animationId = requestAnimationFrame(loop);
}

// ==========================================
// ★ 任意のタイミングで呼び出して表示・開始する関数
// ==========================================
function action() {
    if (state.isRunning) return; // 二重起動防止

    // テスト用ボタンがあれば消す
    const btn = document.getElementById("test-btn");
    if (btn) btn.style.display = "none";

    // キャンバスを表示状態にする
    canvas.style.display = "block";
    resizeCanvas();

    // カメラをプレイヤーの初期位置に合わせる
    state.camera.x = state.player.pixelX + TILE_SIZE / 2 - window.innerWidth / 2;
    state.camera.y = state.player.pixelY + TILE_SIZE / 2 - window.innerHeight / 2;

    // ループ開始
    state.isRunning = true;
    lastTime = performance.now();
    state.animationId = requestAnimationFrame(loop);
}