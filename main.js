function title() {
    const caution = document.getElementById("caution");
    const logo = document.getElementById("logo");
    const logoTitle = document.getElementById("logoTitle");
    const titlelogo = document.getElementById("titlelogo");
    const mitsuhiro = document.getElementById("titleMitsuhiro");
    const titleGuide = document.querySelector("titleKey-guide-container");
    setTimeout(() => { caution.style.opacity = 1; },500);
    setTimeout(() => { caution.style.opacity = 0; },3500);
    setTimeout(() => { logo.style.opacity = 1; },4500);
    setTimeout(() => { logoTitle.style.opacity = 1; },4500);
    setTimeout(() => { logo.style.opacity = 0; },7500);
    setTimeout(() => { logoTitle.style.opacity = 0; },7500);
    setTimeout(() => { titlelogo.style.opacity = 1; },9000);
    setTimeout(() => { mitsuhiro.style.opacity = 1; }, 9000);
    setTimeout(() => { titleGuide.style.opacity = 1; },9000);
}
title();