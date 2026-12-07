function title() {
    const caution = document.getElementById("caution");
    setTimeout(() => { caution.style.opacity = 1; },500);
    setTimeout(() => { caution.style.opacity = 0; },3500);
}
title();