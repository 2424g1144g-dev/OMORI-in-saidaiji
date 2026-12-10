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

const SPRITE_COLS = 4; // 横4コマ
const SPRITE_ROWS = 3; // 縦3行
let processedSpriteSheet = null; // 白背景を透過した後の画像

const rawSpriteImg = new Image();
rawSpriteImg.src = "assets/images/characters/mitsuhiro.png"; // 保存した画像ファイル名

rawSpriteImg.onload = () => {
    const offCanvas = document.createElement("canvas");
    offCanvas.width = rawSpriteImg.width;
    offCanvas.height = rawSpriteImg.height;
    const offCtx = offCanvas.getContext("2d");
    offCtx.drawImage(rawSpriteImg, 0, 0);

    try {
        const imgData = offCtx.getImageData(0, 0, offCanvas.width, offCanvas.height);
        const data = imgData.data;

        for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];

            // 1. 白〜明るいグレー（背景のゴミ）を完全に透明にする
            // ※服の白いライン(やや青みがかった白)は残しつつ、無彩色の白を消す
            const isGrayish = Math.abs(r - g) < 15 && Math.abs(g - b) < 15;
            if (isGrayish && r > 175) {
                data[i + 3] = 0;
            }
            // 2. 黒い輪郭線と白背景が混ざった中間グレーのフリンジも消す
            else if (isGrayish && r > 110) {
                data[i + 3] = 0;
            }
        }

        offCtx.putImageData(imgData, 0, 0);
        processedSpriteSheet = offCanvas;
    } catch (e) {
        processedSpriteSheet = rawSpriteImg;
    }
};

const state = {
    isRunning: false,
    animationId: null,
    player: {
        gridX: 2,
        gridY: 4,
        pixelX: 2 * TILE_SIZE,
        pixelY: 4 * TILE_SIZE,
        facing: "down",
        animTimer: 0,
        animStep: 0,
        isMoving: false,
        speed: 240, // 1秒間に進むピクセル数（数字を大きくすると速くなる）
    },
    camera: { x: 0, y: 0 },
    heldDirections: [],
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
    ctx.imageSmoothingEnabled = false;
}

function tryMove(dx, dy, facing) {
    state.player.facing = facing;
    const nx = state.player.gridX + dx;
    const ny = state.player.gridY + dy;

    if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) return false;
    if (!isWalkable(MONO_DREAM[ny][nx])) return false;

    state.player.gridX = nx;
    state.player.gridY = ny;
    return true;
  }

function update(dt) {
    const p = state.player;
    const targetX = p.gridX * TILE_SIZE;
    const targetY = p.gridY * TILE_SIZE;

    const dx = targetX - p.pixelX;
    const dy = targetY - p.pixelY;
    const dist = Math.hypot(dx, dy);

    if (dist > 0) {
        // 目標マスに向かって一定スピードで移動
        p.isMoving = true;
        const step = p.speed * dt;

        if (dist <= step) {
            // 目標マスにピッタリ到着
            p.pixelX = targetX;
            p.pixelY = targetY;
        } else {
            // まだ途中なら等速で進む
            p.pixelX += (dx / dist) * step;
            p.pixelY += (dy / dist) * step;
        }
    }

    // マスにピッタリ到着していて、かつキーが押されていたら即座に次のマスへ出発！
    if (p.pixelX === p.gridX * TILE_SIZE && p.pixelY === p.gridY * TILE_SIZE) {
        if (state.heldDirections.length > 0) {
            const dir = state.heldDirections[state.heldDirections.length - 1];
            let moved = false;
            if (dir === "up") moved = tryMove(0, -1, "up");
            else if (dir === "down") moved = tryMove(0, 1, "down");
            else if (dir === "left") moved = tryMove(-1, 0, "left");
            else if (dir === "right") moved = tryMove(1, 0, "right");

            p.isMoving = moved;
        } else {
            p.isMoving = false;
        }
    }

    // 歩行アニメーションのコマ送り
    if (p.isMoving) {
        p.animTimer += dt;
        if (p.animTimer >= 0.14) {
            p.animTimer = 0;
            p.animStep = (p.animStep + 1) % 4;
        }
    } else {
        p.animStep = 0;
        p.animTimer = 0;
    }

    // カメラをプレイヤーの現在座標にピタッと合わせる（ブレ防止）
    state.camera.x = Math.round(p.pixelX + TILE_SIZE / 2 - window.innerWidth / 2);
    state.camera.y = Math.round(p.pixelY + TILE_SIZE / 2 - window.innerHeight / 2);
}

// 塗りつぶし処理を追加（隙間防止の0.6px重ね描き）
function drawMonoDreamFloor(x, y, s) {
    ctx.fillStyle = "#000000";
    ctx.fillRect(x - 0.3, y - 0.3, s + 0.6, s + 0.6);
}

function drawPlayer(camX, camY) {
    const drawSize = TILE_SIZE * 1.15; // マスより少し大きめに描くとRPGらしくなる
    const x = state.player.pixelX - camX + (TILE_SIZE - drawSize) / 2;
    const y = state.player.pixelY - camY + (TILE_SIZE - drawSize) / 2 - 4;

    if (!processedSpriteSheet) return;

    const frameW = processedSpriteSheet.width / SPRITE_COLS;
    const frameH = processedSpriteSheet.height / SPRITE_ROWS;

    // 向きに応じた行（row）と左右反転フラグ
    let row = 0;
    let flipX = false;
    const f = state.player.facing;

    if (f === "down") {
        row = 0; // 1行目: 正面
    } else if (f === "up") {
        row = 1; // 2行目: 後ろ姿
    } else if (f === "right") {
        row = 2; // 3行目: 右向き
    } else if (f === "left") {
        row = 2; // 3行目: 右向きを左右反転して左向きにする！
        flipX = true;
    }

    // 歩行サイクル [0:立ち, 1:一歩目, 0:立ち, 2:二歩目]
    const walkCycle = [0, 1, 0, 2];
    const col = walkCycle[state.player.animStep];

    const srcX = col * frameW;
    const srcY = row * frameH;

    ctx.save();
    ctx.imageSmoothingEnabled = false;

    if (flipX) {
        // 左右反転して描画
        ctx.translate(x + drawSize, y);
        ctx.scale(-1, 1);
        ctx.drawImage(
            processedSpriteSheet,
            srcX, srcY, frameW, frameH,
            0, 0, drawSize, drawSize
        );
    } else {
        ctx.drawImage(
            processedSpriteSheet,
            srcX, srcY, frameW, frameH,
            x, y, drawSize, drawSize
        );
    }
    ctx.restore();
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
window.action = function() {
    if (state.isRunning) return; // 二重起動防止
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