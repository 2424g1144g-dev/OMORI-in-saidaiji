let textEnter = false;

const VOICE = {
    audio: new Audio(),
    play(src) {
        if (!src) return;
        this.audio.pause();
        this.audio.currentTime = 0;
        this.audio.src = src;
        this.audio.play().catch(() => {});
    },
    stop() {
        this.audio.pause();
        this.audio.currentTime = 0;
    }
};

window.DIALOGUE = {
    root: null,
    data: [],
    dialogueIndex: 0,
    lineIndex: 0,
    segmentIndex: 0,
    charIndex: 0,
    isTyping: false,
    timer: null,
    activeLog: null,
    els: null,
    init(root, data) {
        this.root = root;
        this.data = data;

        this.els = {
            name: root.querySelector(".name"),
            text: root.querySelector(".text"),
            enter: root.querySelector("#enterKey"),
            img: root.querySelector("#speaker-img")
        };
    },

    start(dialogues) {
        this.dialogueIndex = 0;
        this.data = dialogues;
        this.play();
    },

    play() {
        console.log("PLAY",
            "dialogueIndex:", this.dialogueIndex,
            "data.length:", this.data.length
        );
        const d = this.data[this.dialogueIndex];
    if (!d) {
      console.error("dialogue not found", this.dialogueIndex);
      return;
    };
    if (!d) return;
    const previous = this.dialogueIndex > 0 ? this.data[this.dialogueIndex - 1] : null;
    const previousName = previous ? previous.name : "";
    const speaker = document.getElementById("speaker-img-container");

    if (d.img !== "none") {
        this.els.img.src = `assets/characters/${d.img}.png`;
        speaker.classList.remove("prehidden");
        this.els.name.classList.remove("prehidden");

    }
    else {
        speaker.classList.add("prehidden");
        this.els.name.classList.add("prehidden");
    }

    this.els.name.innerText = d.name;
    this.els.text.innerHTML = "";
    this.lineIndex = 0;
    this.typeLine();
  },

  next() {
    if (this.isTyping) {
      this.showAll();
      return;
    }
    VOICE.stop();
    this.dialogueIndex++;
    if (this.data[this.dialogueIndex]) {
      this.play();
    }
  },

  typeLine() {
    this.els.enter.style.opacity = 0;
    const d = this.data[this.dialogueIndex];
    
    if (!d) return;
    const line = d.lines[this.lineIndex];
    if (!line) {
      this.isTyping = false;
      this.els.enter.style.opacity = 1;
      return;
    }

    VOICE.stop();
    if (line.voice) {
      VOICE.play(line.voice);
    }

    if (line.event) {
      line.event.forEach(ev => runEvent(ev));
    }

    if (line.autoNext) {
      setTimeout(() => {
        if (line.dialogueAutoNext) {
          this.dialogueIndex++;
          this.play();
        } else {
          this.lineIndex++;
          this.typeLine();
        }
      }, line.wait ?? 0);
  return;
}
    const div = document.createElement("div");
    this.els.text.appendChild(div);
    this.segmentIndex = 0;
    this.charIndex = 0;
    this.isTyping = true;
    this.typeSegment(line, div);
  },

  typeSegment(line, div) {
    const seg = line.segments[this.segmentIndex];
    if (!seg) {
      this.lineIndex++;
      this.typeLine();
      return;
    }
    const span = document.createElement("span");
    span.className = seg.class || "white";
    div.appendChild(span);

    this.charIndex = 0;
    this.timer = setInterval(() => {
      span.textContent += seg.text[this.charIndex++];
      if (this.charIndex >= seg.text.length) {
        clearInterval(this.timer);
        this.segmentIndex++;
        this.typeSegment(line, div);
      }
    }, 40);
  },

  showAll() {
    clearInterval(this.timer);
    const d = this.data[this.dialogueIndex];
    this.els.text.innerHTML = "";
    d.lines.forEach(line => {
      const div = document.createElement("div");
      line.segments.forEach(seg => {
        const span = document.createElement("span");
        span.className = seg.class || "white";
        span.textContent = seg.text;
        div.appendChild(span);
      });
      this.els.text.appendChild(div);
    });
    this.isTyping = false;
    this.els.enter.style.opacity = 0.5;
  }
};

document.addEventListener("keydown", e => {
    if (flag !== "dialog") return;
    if (e.key !== "z" || e.key !== "Enter" || e.repeat) return;
  
    e.preventDefault();
    e.stopImmediatePropagation();
    //playSE("dialoguePass");
    DIALOGUE.next();
});

function runEvent(event) {
    const handler = DIALOGUE_EVENTS[event.type];
    if (!handler) {
        console.warn("未定義イベント:", event.type);
        return;
    }
    console.log("event: ", event);
    handler(event);
}


function useDialog(id) {
    activeDialog = document.getElementById(id);
}

function setName(name) {
    const el = activeDialog.querySelector(".name");
    if (el) el.textContent = name;
}


function spriteChange(src, d=100) {
    const el = document.getElementById("spriteContain");
    el.style.transition = `opacity ${d}ms linear`;
    el.style.opacity = 0;
    if (src === "none") return;
    setTimeout(() => {
        console.log("スプライトを変更", src);
        el.src = `assets/characters/${src}.png`;
        el.style.opacity = 1;
    },d);
}


function changeBackground(id, fade = 800) {
    const src = backgrounds[id];
    if (!src) {
        console.warn("背景が未定義:", id);
        return;
    }
    if (src === "none") {
        bgEl.style.transition = `opacity ${fade}ms ease`;
        bgEl.style.opacity = 0;
        return
    }
    // 即時切り替え
    if (fade === 0) {
        bgEl.style.transition = "none";
        bgEl.style.opacity = 1;
        bgEl.style.backgroundImage = `url(${src})`;
        return;
    }
    //フェード切り替え
    bgEl.style.transition = `opacity ${fade}ms ease`;
    bgEl.style.opacity = 0;
    setTimeout(() => {
        bgEl.style.backgroundImage = `url(${src})`;
        bgEl.style.opacity = 1;
    }, fade);
}

function spriteChange(src, d=100) {
    const el = document.getElementById("spriteContain");
    el.style.transition = `opacity ${d}ms linear`;
    el.style.opacity = 0;
    if (src === "none") return;
    setTimeout(() => {
        console.log("スプライトを変更", src);
        el.src = `assets/characters/${src}.png`;
        el.style.opacity = 1;
    },d);
}

function showChoice(...args) {
    const menu = document.getElementById('selectMenu');
    menu.innerHTML = '';
    // 引数を2つずつ（テキスト, ダイアログキーまたは関数）セットで処理
    for (let i = 0; i < args.length; i += 2) {
        const text = args[i];
        const target = args[i + 1]; // 文字列(ダイアログのキー) または 関数
        if (!text) continue;
        const option = document.createElement('span');
        option.className = 'select-option';
        option.textContent = `▶ ${text}`;
        option.onclick = function() {
            menu.innerHTML = ''; // 選択肢を消す
            if (typeof target === 'function') {
                // 関数が渡された場合はそのまま実行
                target();
            } else if (typeof target === 'string') {
                // 文字列（ダイアログのキー）が渡された場合はダイアログを開始
                playDialogue(target);
            }
        };
        menu.appendChild(option);
    }
    menu.style.display = 'flex';
}
function playDialogue(dialogueKey) {
    if (typeof DIALOGUE_LINES !== 'undefined' && DIALOGUE_LINES[dialogueKey]) {
        DIALOGUE.start(DIALOGUE_LINES[dialogueKey]);
    } else {
        console.warn("指定されたダイアログが見つかりません:", dialogueKey);
    }
}