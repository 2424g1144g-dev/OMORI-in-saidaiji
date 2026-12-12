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
    if (event.key === 'z' && flag == "title") {
        titleExecute(titleCurrentIndex)
    }
})

updateSelection(0); //初期表示