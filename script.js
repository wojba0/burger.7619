"use strict";

let stickers = [
    "woper cheese", "woper honey max", "woper ultra ham", "woper mega", "woper pineapple zero", "woper","woper pineapple max", "woper junior"
];

let adjectives = [
    "krwisty", "ogromny", "pikantny", "serowy", "złoty", "grillowany", "mięsny", "smoked", "mega sosowy", "chrupiący", "wybuchowy", "pomidorowy"
];

function drawStickers() {
    let stickerIndex = Math.floor(Math.random() * stickers.length);
    let adjectiveIndex = Math.floor(Math.random() * adjectives.length);
    return `${adjectives[adjectiveIndex]} ${stickers[stickerIndex]}`;
}

let counter = 0; 
let table = document.getElementById("album");

function addToAlbum() {
    let sticker = drawStickers();
    counter = counter + 1; 
    let row = table.insertRow() ;
    row.insertCell().textContent = counter;
    row.insertCell().textContent = sticker;
}

let btn = document.getElementById("draw-btn");
btn.addEventListener("click", addToAlbum);