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


const MAP_OBJECTS = [
    {
        id: "letter_01",
        type: "letter",          // 描画タイプ（"letter" = 白い手紙）
        x: 14,                   // マス座標 X
        y: 12,                   // マス座標 Y
        dialogueKey: "letter01", // 調べたときに再生する diaLines.js のキー
    },
    {
        id: "letter_02",
        type: "letter",
        x: 47,
        y: 2,
        dialogueKey: "letter02",
    },
    {
        id: "weapon_glass_rod",
        type: "sparkle",             // ★ キラキラ光るドロップアイテム表示
        x: 16,
        y: 5,
        dialogueKey: "glass_rod",
    }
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

const imageCache = {};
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
    scriptedMove: null,
    cameraPan: null,
    screenShake: null,
    eventImages: [],
};

// ==========================================
// ★ 外部（diaEvents.js）から呼び出す演出用API
// ==========================================
window.GAME_ACTIONS = {
    // 1. 指定した方向に向ける ("up" | "down" | "left" | "right")
    face(dir) {
        if (["up", "down", "left", "right"].includes(dir)) {
            state.player.facing = dir;
        }
    },

    // 2. 指定したマス座標 (targetX, targetY) まで歩かせる
    walkTo(targetX, targetY, options = {}) {
        const speed = options.speed ?? state.player.walkSpeed;
        const onComplete = options.onComplete ?? null;

        // 現在のマスから目標マスまでの最短ルート（BFS）を自動計算（壁を避けて歩く）
        const path = findPath(state.player.gridX, state.player.gridY, targetX, targetY);
        if (path.length === 0) {
            if (onComplete) onComplete();
            return;
        }

        state.heldDirections = [];
        state.scriptedMove = { path, speed, onComplete };
    },

    // 3. カメラを duration 秒かけて指定座標へ動かす
    // target: { gridX, gridY } または { x, y } または "player"
    moveCamera(target, duration = 1.0, onComplete = null) {
        let tx, ty;
        let followPlayer = false;

        if (target === "player") {
            tx = state.player.pixelX + TILE_SIZE / 2 - window.innerWidth / 2;
            ty = state.player.pixelY + TILE_SIZE / 2 - window.innerHeight / 2;
            followPlayer = true;
        } else if (typeof target.gridX === "number" && typeof target.gridY === "number") {
            tx = target.gridX * TILE_SIZE + TILE_SIZE / 2 - window.innerWidth / 2;
            ty = target.gridY * TILE_SIZE + TILE_SIZE / 2 - window.innerHeight / 2;
        } else {
            tx = target.x ?? state.camera.x;
            ty = target.y ?? state.camera.y;
        }

        if (duration <= 0) {
            state.camera.x = Math.round(tx);
            state.camera.y = Math.round(ty);
            state.cameraPan = null;
            if (onComplete) onComplete();
            return;
        }

        state.cameraPan = {
            startX: state.camera.x,
            startY: state.camera.y,
            targetX: tx,
            targetY: ty,
            duration,
            elapsed: 0,
            followPlayer,
            onComplete,
        };
    },

    removeObject(id) {
        const index = MAP_OBJECTS.findIndex(obj => obj.id === id);
        if (index !== -1) {
            MAP_OBJECTS.splice(index, 1);
        }
    },

    // 指定のマス座標に画像を表示する
    // options: { width, height, offsetX, offsetY }（省略すると TILE_SIZE の大きさで中央に表示）
    showImage(id, src, gridX, gridY, options = {}) {
        if (!imageCache[src]) {
            const img = new Image();
            img.src = src;
            imageCache[src] = img;
        }

        // 同じIDが既にあれば削除して上書きする
        state.eventImages = state.eventImages.filter(item => item.id !== id);

        state.eventImages.push({
            id,
            img: imageCache[src],
            gridX,
            gridY,
            width: options.width ?? TILE_SIZE,
            height: options.height ?? TILE_SIZE,
            offsetX: options.offsetX ?? 0, // マス中心からの微調整(px)
            offsetY: options.offsetY ?? 0,
        });
    },

    // 表示した画像をID指定で消す（idを省略すると全部消す）
    removeImage(id) {
        if (!id) {
            state.eventImages = [];
            return;
        }
        state.eventImages = state.eventImages.filter(item => item.id !== id);
    },

    // intensity: 揺れ幅(px) / duration: 秒数 / speed: 揺れの速さ
    shake(intensity = 10, duration = 0.4, speed = 45) {
        state.screenShake = {
            intensity,
            duration,
            elapsed: 0,
            speed,
            offsetY: 0,
        };
    }
};

// 最短経路探索（通路に沿って目的地まで歩くため）
function findPath(startX, startY, goalX, goalY) {
    if (startX === goalX && startY === goalY) return [];
    if (goalX < 0 || goalX >= COLS || goalY < 0 || goalY >= ROWS) return [];
    if (!isWalkable(MONO_DREAM[goalY][goalX])) return [];

    const queue = [{ x: startX, y: startY, path: [] }];
    const visited = new Set([`${startX},${startY}`]);
    const dirs = [
        { dx: 0, dy: -1 },
        { dx: 0, dy: 1 },
        { dx: -1, dy: 0 },
        { dx: 1, dy: 0 },
    ];

    while (queue.length > 0) {
        const cur = queue.shift();
        for (const d of dirs) {
            const nx = cur.x + d.dx;
            const ny = cur.y + d.dy;
            const key = `${nx},${ny}`;
            if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) continue;
            if (visited.has(key) || !isWalkable(MONO_DREAM[ny][nx])) continue;

            const nextPath = [...cur.path, { x: nx, y: ny }];
            if (nx === goalX && ny === goalY) return nextPath;

            visited.add(key);
            queue.push({ x: nx, y: ny, path: nextPath });
        }
    }
    return [];
}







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

// 指定座標にオブジェクトがあるか検索
function getObjectAt(x, y) {
    return MAP_OBJECTS.find(obj => obj.x === x && obj.y === y) || null;
}

// 通行可能かどうかの判定（床タイルであり、かつオブジェクトが置かれていないこと）
function isWalkable(tile, x, y) {
    if (tile !== T.floor) return false;
    if (getObjectAt(x, y)) return false; // ★ オブジェクトがあるマスは通行不可にする
    return true;
}

// ★ tryMove 内の isWalkable 呼び出しも x, y を渡すように変更
function tryMove(dx, dy, facing) {
    state.player.facing = facing;
    const nx = state.player.gridX + dx;
    const ny = state.player.gridY + dy;

    if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) return false;
    if (!isWalkable(MONO_DREAM[ny][nx], nx, ny)) return false;

    state.player.gridX = nx;
    state.player.gridY = ny;
    return true;
}

// プレイヤーが「今向いている正面1マス」の座標を取得
function getFacingTile() {
    const p = state.player;
    const dirOffsets = {
        down:  { dx: 0, dy: 1 },
        up:    { dx: 0, dy: -1 },
        left:  { dx: -1, dy: 0 },
        right: { dx: 1, dy: 0 },
    };
    const off = dirOffsets[p.facing] || { dx: 0, dy: 0 };
    return { x: p.gridX + off.dx, y: p.gridY + off.dy };
}

function update(dt) {
    const p = state.player;
    const dashing = isCurrentlyDashing();

    // 速度決定（イベント移動中は指定速度、通常時は歩き/ダッシュ速度）
    const currentSpeed = state.scriptedMove
        ? state.scriptedMove.speed
        : (dashing ? p.dashSpeed : p.walkSpeed);

    const targetX = p.gridX * TILE_SIZE;
    const targetY = p.gridY * TILE_SIZE;
    const dx = targetX - p.pixelX;
    const dy = targetY - p.pixelY;
    const dist = Math.hypot(dx, dy);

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

    // マスに到着したときの次の移動判定
    if (p.pixelX === p.gridX * TILE_SIZE && p.pixelY === p.gridY * TILE_SIZE) {
        if (state.scriptedMove) {
            // ★ イベント移動中：ルート配列から次の1マスを取り出して進む
            if (state.scriptedMove.path.length > 0) {
                const nextStep = state.scriptedMove.path.shift();
                const stepDx = nextStep.x - p.gridX;
                const stepDy = nextStep.y - p.gridY;
                if (stepDy < 0) p.facing = "up";
                else if (stepDy > 0) p.facing = "down";
                else if (stepDx < 0) p.facing = "left";
                else if (stepDx > 0) p.facing = "right";

                p.gridX = nextStep.x;
                p.gridY = nextStep.y;
                p.isMoving = true;
            } else {
                // 目的地に到着！
                const done = state.scriptedMove.onComplete;
                state.scriptedMove = null;
                p.isMoving = false;
                if (done) done();
            }
        } else if (flag === "searching" && state.heldDirections.length > 0) {
            // 通常探索中（flag === "searching" の時のみ操作受付）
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

    // 足踏みアニメーション
    const animInterval = (!state.scriptedMove && dashing) ? 0.08 : 0.14;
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

    // ★ カメラ更新（カメラ演出中は滑らかに補間、通常時はプレイヤー追従）
    if (state.cameraPan) {
        const pan = state.cameraPan;
        pan.elapsed += dt;
        const t = Math.min(1, pan.elapsed / pan.duration);
        // イージング（加減速をつけて自然に動かす）
        const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

        // "player" に戻す演出の場合はリアルタイムにプレイヤー位置を追う
        const goalX = pan.followPlayer
            ? p.pixelX + TILE_SIZE / 2 - window.innerWidth / 2
            : pan.targetX;
        const goalY = pan.followPlayer
            ? p.pixelY + TILE_SIZE / 2 - window.innerHeight / 2
            : pan.targetY;

        state.camera.x = Math.round(pan.startX + (goalX - pan.startX) * ease);
        state.camera.y = Math.round(pan.startY + (goalY - pan.startY) * ease);

        if (t >= 1) {
            const done = pan.onComplete;
            if (pan.followPlayer) state.cameraPan = null; // 追従モードに復帰
            if (done) done();
        }
    } else {
        state.camera.x = Math.round(p.pixelX + TILE_SIZE / 2 - window.innerWidth / 2);
        state.camera.y = Math.round(p.pixelY + TILE_SIZE / 2 - window.innerHeight / 2);
    }

    if (state.screenShake) {
        const s = state.screenShake;
        s.elapsed += dt;

        if (s.elapsed >= s.duration) {
            state.screenShake = null;
        } else {
            // 残り時間の割合でだんだん弱くする（1.0 → 0.0）
            const damp = 1 - s.elapsed / s.duration;
            s.offsetY = Math.round(Math.sin(s.elapsed * s.speed) * s.intensity * damp);
        }
    }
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

function drawMapObjects(camX, camY) {
    // フワッと軽く浮遊するアニメーション用
    const bob = Math.sin(performance.now() / 250) * 2;

    for (const obj of MAP_OBJECTS) {
        const sx = obj.x * TILE_SIZE - camX;
        const sy = obj.y * TILE_SIZE - camY;

        // 画面外ならスキップ
        if (sx < -TILE_SIZE || sx > window.innerWidth || sy < -TILE_SIZE || sy > window.innerHeight) {
            continue;
        }

        if (obj.type === "letter") {
            const w = 24;
            const h = 16;
            const lx = Math.round(sx + (TILE_SIZE - w) / 2);
            const ly = Math.round(sy + (TILE_SIZE - h) / 2 + bob);

            ctx.save();
            // 白い封筒
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(lx, ly, w, h);

            // 封筒の折り目（黒線）
            ctx.strokeStyle = "#000000";
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(lx + 1, ly + 1);
            ctx.lineTo(lx + w / 2, ly + h * 0.55);
            ctx.lineTo(lx + w - 1, ly + 1);
            ctx.stroke();
            ctx.restore();
        }
        if (obj.type === "sparkle") {
            // 周期的にサイズが伸縮する白い十字の輝き（OMORIのアイテム光風）
            const pulse = 0.7 + 0.3 * Math.sin(performance.now() / 180);
            const cx = Math.round(sx + TILE_SIZE / 2);
            const cy = Math.round(sy + TILE_SIZE / 2);
            const rLong = 11 * pulse;
            const rShort = 3 * pulse;

            ctx.save();
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.moveTo(cx, cy - rLong);
            ctx.lineTo(cx + rShort, cy - rShort);
            ctx.lineTo(cx + rLong, cy);
            ctx.lineTo(cx + rShort, cy + rShort);
            ctx.lineTo(cx, cy + rLong);
            ctx.lineTo(cx - rShort, cy + rShort);
            ctx.lineTo(cx - rLong, cy);
            ctx.lineTo(cx - rShort, cy - rShort);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
    }
}
function drawEventImages(camX, camY) {
    for (const item of state.eventImages) {
        if (!item.img.complete || item.img.naturalWidth === 0) continue;

        const sx = item.gridX * TILE_SIZE - camX + (TILE_SIZE - item.width) / 2 + item.offsetX;
        const sy = item.gridY * TILE_SIZE - camY + (TILE_SIZE - item.height) / 2 + item.offsetY;

        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(item.img, Math.round(sx), Math.round(sy), item.width, item.height);
        ctx.restore();
    }
}

function render() {
    const viewW = window.innerWidth;
    const viewH = window.innerHeight;
    const shakeY = state.screenShake ? state.screenShake.offsetY : 0;
    const camX = state.camera.x;
    const camY = state.camera.y + shakeY;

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
    drawMapObjects(camX, camY); // ★ 床の上・プレイヤーの前に描画
    drawPlayer(camX, camY);
    drawEventImages(camX, camY);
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
    if (flag !== "searching") return;
    if (key === "ArrowUp" || key === "w" || key === "W") return "up";
    if (key === "ArrowDown" || key === "s" || key === "S") return "down";
    if (key === "ArrowLeft" || key === "a" || key === "A") return "left";
    if (key === "ArrowRight" || key === "d" || key === "D") return "right";
    return null;
}

window.addEventListener("keydown", (e) => {
    if (!state.isRunning) return;

    state.isShiftPressed = e.shiftKey;

    // ★ 探索中に Z または Enter を押したら、向いている方向の1マス先を調べる
    if (flag === "searching" && (e.key === "z" || e.key === "Z" || e.key === "Enter") && !e.repeat) {
        // 移動アニメーションの途中（マスとマスの間）では誤爆しないようにする
        if (state.player.pixelX === state.player.gridX * TILE_SIZE &&
            state.player.pixelY === state.player.gridY * TILE_SIZE) {
            
            const front = getFacingTile();
            const targetObj = getObjectAt(front.x, front.y);

            if (targetObj && targetObj.dialogueKey) {
                e.preventDefault();
                state.heldDirections = []; // 押しっぱなしの移動キーをリセット
                playDialogue(targetObj.dialogueKey);
                return;
            }
        }
    }

    const dir = keyToDir(e.key);
    if (dir) {
        e.preventDefault();
        addDirection(dir);
    }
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
