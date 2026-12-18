window.DIALOGUE_EVENTS = {
    flag: (event) => {
        flag = event.id;
    },

    diaToggle: (event) => {
        const log = activeDialog;
        log.classList.toggle("hidden");
    },

    face: (event) => {
        window.GAME_ACTIONS?.face(event.dir);
    },

    move: (event) => {
        window.GAME_ACTIONS?.walkTo(event.x, event.y, {
            speed: event.speed,
            onComplete: () => {
                // nextOnEnd: true をつけると、到着した瞬間に次のセリフへ自動進行する
                if (event.nextOnEnd) {
                    DIALOGUE.lineIndex++;
                    DIALOGUE.typeLine();
                }
            }
        });
    },

    // 例: { type: "camera", gridX: 20, gridY: 12, duration: 1.5, nextOnEnd: true }
    // 戻す例: { type: "camera", target: "player", duration: 1.0, nextOnEnd: true }
    camera: (event) => {
        const target = event.target === "player"
            ? "player"
            : { gridX: event.gridX, gridY: event.gridY, x: event.x, y: event.y };

        window.GAME_ACTIONS?.moveCamera(target, event.duration ?? 1.0, () => {
            if (event.nextOnEnd) {
                DIALOGUE.lineIndex++;
                DIALOGUE.typeLine();
            }
        });
    },

    removeObj: (event) => {
        window.GAME_ACTIONS?.removeObject(event.id);
    },
    
    shake: (event) => {
        window.GAME_ACTIONS?.shake(
            event.intensity ?? 30,
            event.duration ?? 1.0,
            event.speed ?? 45
        );
    },
}