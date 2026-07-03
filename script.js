// =====================================================
// Java Private Server Gacha - script.js (V2 Rolling Engine)
// =====================================================

console.log("SCRIPT LOADED");
console.log("ITEMS:", ITEMS);

const roulette = document.getElementById("roulette");
const popup = document.getElementById("popup");
const popupItem = document.getElementById("popupItem");

const spin1Btn = document.getElementById("spin1");
const spin5Btn = document.getElementById("spin5");

const spinSound = new Audio("sounds/spin/SpinJAVA.mp3");
spinSound.volume = 0.5;

let spinning = false;

// =============================
// WEIGHTED PICK
// =============================
function getRandomItem() {
    const total = ITEMS.reduce((a, b) => a + b.chance, 0);
    let roll = Math.random() * total;

    for (const item of ITEMS) {
        roll -= item.chance;
        if (roll <= 0) return item;
    }
    return ITEMS[0];
}

// =============================
// CARD
// =============================
function card(item) {
    return `
    <div class="item ${item.rarity}">
        <img src="${item.image}">
        <span>${item.name}</span>
    </div>`;
}

// =============================
// BUILD STRIP (PENTING)
// =============================
function buildStrip(targetItem) {
    roulette.innerHTML = "";

    const strip = [];

    // filler random sebelum result
    for (let i = 0; i < 60; i++) {
        strip.push(getRandomItem());
    }

    // TARGET item (yang menang)
    strip.push(targetItem);

    // filler setelah result
    for (let i = 0; i < 60; i++) {
        strip.push(getRandomItem());
    }

    strip.forEach(i => {
        roulette.innerHTML += card(i);
    });
}

// =============================
// ANIMATION CORE
// =============================
function animateToIndex(index) {

    const itemWidth = 170; // adjust kalau CSS beda
    const centerOffset = window.innerWidth / 2 - itemWidth / 2;

    const targetX = -(index * itemWidth) + centerOffset;

    roulette.style.transition = "none";
    roulette.style.transform = "translateX(0)";
    void roulette.offsetWidth;

    roulette.style.transition = "transform 5s cubic-bezier(.12,.78,.12,1)";
    roulette.style.transform = `translateX(${targetX}px)`;
}

// =============================
// POPUP
// =============================
function showRewards(items) {
    popupItem.innerHTML = "";
    items.forEach(i => popupItem.innerHTML += card(i));
    popup.classList.add("show");
}

window.closePopup = function () {
    popup.classList.remove("show");
};

// =============================
// SPIN ENGINE
// =============================
function spin(amount) {

    if (spinning) return;
    spinning = true;

    spin1Btn.disabled = true;
    spin5Btn.disabled = true;

    spinSound.currentTime = 0;
    spinSound.volume = 0.5;
    spinSound.currentTime = 0;
    spinSound.play().catch(()=>{});

    const rewards = [];

    // ambil reward
    for (let i = 0; i < amount; i++) {
        rewards.push(getRandomItem());
    }

    // pakai reward pertama sebagai target animasi utama
    const target = rewards[0];

    buildStrip(target);

    // cari posisi target di strip
    const items = Array.from(roulette.children);

    let targetIndex = 60; // karena kita taro di tengah

    setTimeout(() => {
        animateToIndex(targetIndex);
    }, 50);

    setTimeout(() => {
        showRewards(rewards);

        spinning = false;
        spin1Btn.disabled = false;
        spin5Btn.disabled = false;

    }, 5200);
}

// =============================
// BUTTON
// =============================
spin1Btn.addEventListener("click", () => spin(1));
spin5Btn.addEventListener("click", () => spin(5));