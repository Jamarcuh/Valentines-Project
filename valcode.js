"use strict";

const tontonGifs = [
    "https://media.tenor.com/kZzow5agOnkAAAAj/flowers.gif",
    "https://media.tenor.com/WquYhpZJbXAAAAAi/chubby-tonton.gif",
    "https://media.tenor.com/pZk_U5JVWzUAAAAj/tonton-friends-tonton.gif",
    "https://media.tenor.com/Jkha__Yjf0oAAAAj/sad-depression.gif",
    "https://media.tenor.com/WH1YCKX-UTsAAAAj/dog-sticker-line-sticker.gif",
    "https://media.tenor.com/U0OPHZokzkUAAAAj/what-seriously.gif"


];

const title = document.querySelector(".title");
const btnContainer = document.querySelector(".buttons")
const yesBtn = document.querySelector(".btn-yes")
const noBtn = document.querySelector(".btn-no")
const img = document.querySelector(".img")

const MAX_IMAGES = 5;
let play = true;
let noCount = 0;
let noButtonSize = 1;

yesBtn.addEventListener("click", () => {
    title.innerHTML = "YAY! I Love You!!! ❤️ "
    btnContainer.classList.add("hidden");
    changeImage("yes");
});

noBtn.addEventListener("click", () => {
    if(play) {
        noCount ++;
        const imageIndex = Math.min(noCount, MAX_IMAGES)
        changeImage(imageIndex)
        resizeYesButton();
        shrinkNoButton();
        updateNoButtonText();
        if(noCount === MAX_IMAGES) play = false;
    }
});

function resizeYesButton() {
    yesBtn.computedStyleMap.fontSize = `${parseFloat(window.getComputedStyle(yesBtn).fontSize) * 1.4}px`;
}

function shrinkNoButton() {
    noButtonSize *= 0.85;
    noBtn.style.transform = `scale(${noButtonSize})`;
}
function generateMessage(noCount) {
    const messages = [
        "No 😞",
        "Are you sure? 🥺",
        "Don't do this to me 😫",
        "You're breaking my heart.. 💔",
        "Im gonna cry... 😢💔"
    ];
    return messages[Math.min(noCount, messages.length - 1)];
}

function changeImage(image) {
    img.src = 
        image === "yes" 
            ? "https://media1.tenor.com/m/XzTG85lePkgAAAAC/chubby-tonton.gif" :tontonGifs[image];
}

function updateNoButtonText() {
    noBtn.innerHTML = generateMessage(noCount);
}