function title() {
    const caution = document.getElementById("caution");
    const logo = document.getElementById("logo");
    const logoTitle = document.getElementById("logoTitle");
    const titlelogo = document.getElementById("titlelogo");
    const mitsuhiro = document.getElementById("titleMitsuhiro");
    const titleGuide = document.querySelector(".titleKey-guide-container");
    const titleChoice = document.querySelector(".title-choice-container");
    setTimeout(() => { caution.style.opacity = 1; },500);
    setTimeout(() => { caution.style.opacity = 0; },3500);
    setTimeout(() => { logo.style.opacity = 1; },4500);
    setTimeout(() => { logoTitle.style.opacity = 1; },4500);
    setTimeout(() => { logo.style.opacity = 0; },7500);
    setTimeout(() => { logoTitle.style.opacity = 0; },7500);
    setTimeout(() => { titlelogo.style.opacity = 1; },9000);
    setTimeout(() => { mitsuhiro.style.opacity = 1; },9000);
    setTimeout(() => { titleGuide.style.opacity = 1; },9000);
    setTimeout(() => { titleChoice.style.opacity = 1; },9000);
    setTimeout(() => { flag = "title"; },9000);
}
title();

const items = document.querySelectorAll('.choice-item'); //選択肢を取得
let titleCurrentIndex = 0; //今選ばれている番号一番左は０

function updateSelection(index) {
    titleCurrentIndex = index; // 現在の番号を更新
    items.forEach((item, i) => {
        if (i === titleCurrentIndex) {
            item.classList.add('is-selected');
        } else {
            item.classList.remove('is-selected');
        }
    });
}

const opCon = document.querySelector(".option-container");
function titleExecute(index) {
    if (index === 0) {
        flag = "titleChoiced";
        const fade = document.getElementById("fade");
        const fadeWhite = document.getElementById("fadeWhite");
        const title = document.getElementById("title");
        const side = document.querySelectorAll(".sidebar");
        fade.classList.add("show");
        setTimeout(() => { title.style.display = "none";},1000);
        setTimeout(() => { fade.classList.remove("show");}, 2000);
        setTimeout(() => {
            side.forEach(element => {
                element.style.opacity = "1";
            });
        }, 1500); 
        setTimeout(() => { window.action();}, 1500);
        setTimeout(() => { fadeWhite.style.display = "block";
            setTimeout(() => {
                fadeWhite.style.opacity = 0;
            },2000)
        }, 1500);
        setTimeout(() => {
            const dia = document.getElementById("dialog");
            useDialog("dialog");
            DIALOGUE.init(dia, DIALOGUE.data);
            DIALOGUE.start(DIALOGUE_LINES.opening);
        },5000)
    } else if (index === 1) {
        alert("つづけるを選択");
    } else if (index === 2) {
        flag = "option";
        opCon.classList.add("show");
    }
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'x' && flag == "option") {
        opCon.classList.remove("show");
        flag = "title";
    }
})

let flag = "start";
document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight' && flag == "title") {
        // 右キー：次の番号へ（2番目の次は0番目に戻る）
        const nextIndex = (titleCurrentIndex + 1) % items.length;
        updateSelection(nextIndex);
    } else if (event.key === 'ArrowLeft' && flag == "title") {
        // 左キー：前の番号へ（0番目の前は2番目に戻る）
        const prevIndex = (titleCurrentIndex - 1 + items.length) % items.length;
        updateSelection(prevIndex);
    }
});
document.addEventListener('keydown', (event) => {
    if (event.key === 'z' && flag == "title" || event.key === "Enter" && flag == "title") {
        titleExecute(titleCurrentIndex)
    }
})

updateSelection(0); //初期表示




//メニュー
/*let menuIndex = 0;
const menuEl = document.getElementById("omori-menu");
const menuItems = Array.from(document.querySelectorAll(".menu-item"));
const statusEl = document.querySelector(".status-container")
function updateMenuCursor() {
    menuItems.forEach((item, i) => {
        item.classList.toggle("is-selected", i === menuIndex);
    });
}
window.addEventListener("keydown", (e) => {
    // 探索中に X または Escape でメニューを開く
    if (flag === "searching" && (e.key === "x" || e.key === "X" || e.key === "Escape")) {
        e.preventDefault();
        flag = "menu";
        state.heldDirections = [];
        menuEl.style.display = "block";
        statusEl.classList.remove("hidden");
        updateMenuCursor();
        canvas.classList.add("menu");
        return;
    }

    // メニュー操作中
    if (flag === "menu") {
        if (e.key === "x" || e.key === "X" || e.key === "Escape") {
            e.preventDefault();
            menuEl.style.display = "none";
            statusEl.classList.add("hidden");
            canvas.classList.remove("menu");
            flag = "searching";
        } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
            e.preventDefault();
            menuIndex = (menuIndex + 1) % menuItems.length;
            updateMenuCursor();
        } else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
            e.preventDefault();
            menuIndex = (menuIndex - 1 + menuItems.length) % menuItems.length;
            updateMenuCursor();
        } else if (e.key === "Enter" || e.key === "z" || e.key === "Z") {
            e.preventDefault();
            // 選択中のメニューを決定したときの処理（例: オプションなら設定画面を開く）
            if (menuIndex === 1) {
                flag = "menuSelect";
            }
            if (menuIndex === 4) {
                console.log("オプションを開く");
            }
        }
    }
});

let menuSelectIndex = 0;
const menuSelectEl = document.querySelector(".whoSelectMenu");
const menuSelectItems = document.querySelectorAll(".whoSelect");
function updateMenuSelectCursor() {
    menuSelectItems.forEach((item, i) => {
        item.classList.toggle("is-selected", i === menuSelectIndex);
    });
}
window.addEventListener("keydown", (e) => {
    if (flag !== "menuSelect") return;
    if (e.key === "Enter" || e.key === "z") {
        if (e.key === "x" || e.key === "X" || e.key === "Escape") {

        } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
            e.preventDefault();
            menuIndex = (menuIndex + 1) % menuItems.length;
            updateMenuCursor();
        } else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
            e.preventDefault();
            menuIndex = (menuIndex - 1 + menuItems.length) % menuItems.length;
            updateMenuCursor();
        } else if (e.key === "Enter" || e.key === "z" || e.key === "Z") {
            e.preventDefault();
            // 選択中のメニューを決定したときの処理（例: オプションなら設定画面を開く）
            if (menuIndex === 1) {
                flag = "menuSelect";
            }
            if (menuIndex === 4) {
                console.log("オプションを開く");
            }
        }
    }
})*/



let menuIndex = 0;       // 上のメニューバーの番号 (0〜4)
let whoSelectIndex = 0;  // 誰を選ぶ？の番号 (0 〜 PARTY.members.length - 1)
let pendingMenu = null;  // 誰を選んだ後に開く画面 ("equip" | "skill" など)

const menuEl = document.getElementById("omori-menu");
const menuItems = Array.from(document.querySelectorAll(".menu-item"));
const statusEl = document.querySelector(".status-container")
const whoSelectMenuEl = document.querySelector(".whoSelectMenu");
const whoSelectPointerEl = document.querySelector(".whoSelect-img");

// 上部メニューバーのカーソル更新
function updateMenuCursor() {
    menuItems.forEach((item, i) => {
        item.classList.toggle("is-selected", i === menuIndex);
    });
}

// パーティメンバーのカード要素一覧を取得（HTML側のクラス名に合わせて .status-card を変更OK）
function getMemberCards() {
    return Array.from(document.querySelectorAll(".status-container"));
}

// 「誰を選ぶ？」を開く
function openWhoSelect(nextScreen) {
    pendingMenu = nextScreen;
    whoSelectIndex = 0;
    flag = "whoSelect";

    if (whoSelectMenuEl) whoSelectMenuEl.classList.remove("hidden");
    updateWhoSelectCursor();
}

// 「誰を選ぶ？」を閉じて上部メニューに戻る
function closeWhoSelect() {
    pendingMenu = null;
    if (whoSelectMenuEl) whoSelectMenuEl.classList.add("hidden");
    getMemberCards().forEach(card => card.classList.remove("is-selected"));
    flag = "menu";
}

// 「誰を選ぶ？」のカーソル位置を更新（PARTY.members の人数に自動対応）
function updateWhoSelectCursor() {
    const memberCount = PARTY.members.length;
    if (memberCount === 0) return;

    whoSelectIndex = Math.max(0, Math.min(whoSelectIndex, memberCount - 1));

    const cards = getMemberCards();
    cards.forEach((card, i) => {
        card.classList.toggle("is-selected", i === whoSelectIndex);
    });

    const targetCard = cards[whoSelectIndex];
    if (whoSelectPointerEl && targetCard) {
        const rect = targetCard.getBoundingClientRect();
        //whoSelectPointerEl.style.left = `${rect.left - 40}px`;
        //whoSelectPointerEl.style.top = `${rect.top + rect.height / 2 - 20}px`;
    }
}

// キー入力処理（メニュー開閉・上部メニュー・誰を選ぶ？）
window.addEventListener("keydown", (e) => {
    if (flag === "searching" && (e.key === "x" || e.key === "X" || e.key === "Escape")) {
        e.preventDefault();
        flag = "menu";
        state.heldDirections = [];
        menuEl.style.display = "block";
        statusEl.classList.remove("hidden");
        canvas.classList.add("menu");
        updateMenuCursor();
        return;
    }

    if (flag === "menu") {
        if (e.key === "x" || e.key === "X" || e.key === "Escape") {
            e.preventDefault();
            menuEl.style.display = "none";
            statusEl.classList.add("hidden");
            canvas.classList.remove("menu");
            flag = "searching";
        } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
            e.preventDefault();
            menuIndex = (menuIndex + 1) % menuItems.length;
            updateMenuCursor();
        } else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
            e.preventDefault();
            menuIndex = (menuIndex - 1 + menuItems.length) % menuItems.length;
            updateMenuCursor();
        } else if (e.key === "Enter" || e.key === "z" || e.key === "Z") {
            e.preventDefault();
            if (menuIndex === 1) {
                openWhoSelect("equip");
            } else if (menuIndex === 3) {
                openWhoSelect("skill");
            } else if (menuIndex === 4) {
                console.log("オプションを開く");
            }
        }
    } else if (flag === "whoSelect") {
        const count = PARTY.members.length;
        if (count === 0) return;

        if (e.key === "x" || e.key === "X" || e.key === "Escape") {
            e.preventDefault();
            closeWhoSelect();
        } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
            e.preventDefault();
            whoSelectIndex = (whoSelectIndex + 1) % count;
            updateWhoSelectCursor();
        } else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
            e.preventDefault();
            whoSelectIndex = (whoSelectIndex - 1 + count) % count;
            updateWhoSelectCursor();
        } else if (e.key === "Enter" || e.key === "z" || e.key === "Z") {
            e.preventDefault();
            const selectedCharId = PARTY.members[whoSelectIndex];
            if (whoSelectMenuEl) whoSelectMenuEl.classList.add("hidden");

            if (pendingMenu === "equip") {
                flag = "equip";
                console.log("装備画面を開く:", selectedCharId);
                // openEquipMenu(selectedCharId);
            } else if (pendingMenu === "skill") {
                flag = "skill";
                console.log("スキル画面を開く:", selectedCharId);
                // openSkillMenu(selectedCharId);
            }
        }
    }
});