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

const SPRITE_COLS = 4;
    const SPRITE_ROWS = 3;
    let processedSpriteSheet = null;
    let frameOffsets = []; // 各コマのズレ補正値 [row][col] = { dx, dy }

    const rawSpriteImg = new Image();
    rawSpriteImg.src = "assets/images/characters/mitsuhiro.png";

    rawSpriteImg.onload = () => {
        const w = rawSpriteImg.width;
        const h = rawSpriteImg.height;
        const offCanvas = document.createElement("canvas");
        offCanvas.width = w;
        offCanvas.height = h;
        const offCtx = offCanvas.getContext("2d");
        offCtx.drawImage(rawSpriteImg, 0, 0);

        try {
            const imgData = offCtx.getImageData(0, 0, w, h);
            const data = imgData.data;

            // 1. 白〜明るいグレーを透明化
            for (let i = 0; i < data.length; i += 4) {
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];
                const isGrayish = Math.abs(r - g) < 15 && Math.abs(g - b) < 15;
                if (isGrayish && r > 110) {
                    data[i + 3] = 0;
                }
            }
            offCtx.putImageData(imgData, 0, 0);

            // 2. 各コマごとに「キャラの実際の中心X」と「足元のY」を自動計測する
            const fw = w / SPRITE_COLS;
            const fh = h / SPRITE_ROWS;
            frameOffsets = Array.from({ length: SPRITE_ROWS }, () => Array(SPRITE_COLS).fill({ dx: 0, dy: 0 }));

            for (let r = 0; r < SPRITE_ROWS; r++) {
                let baseCenterX = null;
                let baseBottomY = null;

                for (let c = 0; c < SPRITE_COLS; c++) {
                    const startX = Math.floor(c * fw);
                    const startY = Math.floor(r * fh);
                    const endX = Math.floor((c + 1) * fw);
                    const endY = Math.floor((r + 1) * fh);

                    let minX = endX, maxX = startX, maxY = startY;
                    let found = false;

                    // コマ内の不透明ピクセルの端を探す（隣コマのゴミを拾わないよう内側2pxを探索）
                    for (let y = startY + 2; y < endY - 2; y++) {
                        for (let x = startX + 2; x < endX - 2; x++) {
                        const alpha = data[(y * w + x) * 4 + 3];
                        if (alpha > 0) {
                            if (x < minX) minX = x;
                            if (x > maxX) maxX = x;
                            if (y > maxY) maxY = y;
                            found = true;
                        }
                    }
                }

                if (found) {
                    // コマ内でのキャラの左右中心と足元位置
                    const centerX = (minX + maxX) / 2 - startX;
                    const bottomY = maxY - startY;

                    if (c === 0) {
                        // 0コマ目（立ちポーズ）を基準にする
                        baseCenterX = centerX;
                        baseBottomY = bottomY;
                    }

                    // 基準（立ちポーズ）からのズレ量を記録（元画像ピクセル単位）
                    frameOffsets[r][c] = {
                        dx: baseCenterX - centerX,
                        dy: baseBottomY - bottomY,
                    };
                }
            }
        }
        processedSpriteSheet = offCanvas;
    } catch (e) {
        processedSpriteSheet = rawSpriteImg;
    }
};

const state = {
    isRunning: false,
    animationId: null,
    autoDash: false,
    isDashPressed: false,
    player: {
        gridX: 11,
        gridY: 18,
        pixelX: 11 * TILE_SIZE,
        pixelY: 18 * TILE_SIZE,
        facing: "down",
        animTimer: 0,
        animStep: 0,
        isMoving: false,
        walkSpeed: 240, // 1秒間に進むピクセル数（数字を大きくすると速くなる）
        dashSpeed: 400,
    },
    camera: { x: 0, y: 0 },
    heldDirections: [],
};

// ★ オートダッシュ設定とShiftキー状態から現在のダッシュ状態を判定
// autoDashがOFFのとき: Shift押下でダッシュ
// autoDashがONのとき : 通常ダッシュ、Shift押下で歩き
function isCurrentlyDashing() {
    return state.autoDash !== state.isShiftPressed;
}


// ★ 外部（サイト側の設定メニューなど）からオートダッシュを切り替える関数
window.setAutoDash = function(enabled) {
    state.autoDash = Boolean(enabled);
    try {
        localStorage.setItem("autoDash", state.autoDash ? "1" : "0");
    } catch (e) {}
};

window.getAutoDash = function() {
    return state.autoDash;
};

window.addEventListener("keydown", (e) => {
    if (!state.isRunning) return;

    // どのキーを押したときも e.shiftKey の最新状態と同期させる（取りこぼし防止）
    state.isShiftPressed = e.shiftKey;

    const dir = keyToDir(e.key);
    if (dir) {
        e.preventDefault();
        addDirection(dir);
    }
});

window.addEventListener("keyup", (e) => {
    state.isShiftPressed = e.shiftKey;

    const dir = keyToDir(e.key);
    if (dir) removeDirection(dir);
});

window.addEventListener("blur", () => {
    state.heldDirections = [];
    state.isShiftPressed = false;
});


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

    const dashing = isCurrentlyDashing();
    // ★ Shiftキーが押されていればダッシュ速度、そうでなければ歩き速度
    const currentSpeed = dashing ? p.dashSpeed : p.walkSpeed;

    if (dist > 0) {
      p.isMoving = true;
      const step = currentSpeed * dt;

      if (dist <= step) {
        p.pixelX = targetX;
        p.pixelY = targetY;
      } else {
        p.pixelX += (dx / dist) * step;
        p.pixelY += (dy / dist) * step;
      }
    }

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

    // ★ ダッシュ中は足踏みアニメーションも速くする（0.14秒 → 0.08秒）
    const animInterval = dashing ? 0.08 : 0.14;

    if (p.isMoving) {
      p.animTimer += dt;
      if (p.animTimer >= animInterval) {
        p.animTimer = 0;
        p.animStep = (p.animStep + 1) % 4;
      }
    } else {
      p.animStep = 0;
      p.animTimer = 0;
    }

    state.camera.x = Math.round(p.pixelX + TILE_SIZE / 2 - window.innerWidth / 2);
    state.camera.y = Math.round(p.pixelY + TILE_SIZE / 2 - window.innerHeight / 2);
}

// 塗りつぶし処理を追加（隙間防止の0.6px重ね描き）
function drawMonoDreamFloor(x, y, s) {
    ctx.fillStyle = "#000000";
    ctx.fillRect(x - 0.3, y - 0.3, s + 0.6, s + 0.6);
}

function drawPlayer(camX, camY) {
    const drawSize = TILE_SIZE * 1.15;
    let x = state.player.pixelX - camX + (TILE_SIZE - drawSize) / 2;
    let y = state.player.pixelY - camY + (TILE_SIZE - drawSize) / 2 - 4;

    if (!processedSpriteSheet) return;

    const frameW = processedSpriteSheet.width / SPRITE_COLS;
    const frameH = processedSpriteSheet.height / SPRITE_ROWS;

    let row = 0;
    let flipX = false;
    const f = state.player.facing;

    if (f === "down") {
        row = 0;
    } else if (f === "up") {
        row = 1;
    } else if (f === "right") {
        row = 2;
    } else if (f === "left") {
        row = 2;
        flipX = true;
    }

    const walkCycle = [0, 1, 0, 2];
    const col = walkCycle[state.player.animStep];

    // ★ 自動計測したズレ補正を画面サイズに合わせて適用
    const offset = frameOffsets[row]?.[col] || { dx: 0, dy: 0 };
    const scaleX = drawSize / frameW;
    const scaleY = drawSize / frameH;

    // 左右反転時はX方向の補正も反転させる
    x += (flipX ? -offset.dx : offset.dx) * scaleX;
    y += offset.dy * scaleY;

    // 隣コマの端が滲まないように内側を1pxトリミングして切り抜く
    const trim = 1;
    const srcX = col * frameW + trim;
    const srcY = row * frameH + trim;
    const srcW = frameW - trim * 2;
    const srcH = frameH - trim * 2;

    ctx.save();
    ctx.imageSmoothingEnabled = false;

    if (flipX) {
        ctx.translate(x + drawSize, y);
        ctx.scale(-1, 1);
        ctx.drawImage(processedSpriteSheet, srcX, srcY, srcW, srcH, 0, 0, drawSize, drawSize);
    } else {
        ctx.drawImage(processedSpriteSheet, srcX, srcY, srcW, srcH, x, y, drawSize, drawSize);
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

    // 保存されたオートダッシュ設定があれば復元
    try {
        const saved = localStorage.getItem("autoDash");
        if (saved !== null) state.autoDash = saved === "1";
    } catch (e) {}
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




const dialogEl = document.getElementById("dialog");
const speakerEl = document.getElementById("dialog-speaker");
const textEl = document.getElementById("dialog-text");
const nextEl = document.getElementById("dialog-next");
// HTMLの表示を更新する関数
function syncDialogUI() {
    if (!state.activeDialog) {
        dialogEl.classList.add("hidden");
        return;
    }

    const ev = state.activeDialog;
    dialogEl.classList.remove("hidden");

    // 話者名の表示切り替え
    if (ev.speaker) {
        speakerEl.textContent = ev.speaker;
        speakerEl.classList.remove("hidden");
    } else {
        speakerEl.classList.add("hidden");
    }

    // タイプライターの現在文字数までを表示
    const fullText = ev.lines[state.dialogLineIndex];
    textEl.textContent = fullText.slice(0, state.dialogCharIndex);

    // 全文表示が終わったら「▼」を表示
    if (state.dialogCharIndex >= fullText.length) {
        nextEl.classList.remove("hidden");
    } else {
        nextEl.classList.add("hidden");
    }
}
