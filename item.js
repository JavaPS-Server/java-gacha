// ===========================================
// Java Private Server - Prize Pool
// Edit item & chance di sini
// Total chance bebas, ga harus 100
// ===========================================

const ITEMS = [

    {
        id: 1,
        name: "World Lock",
        image: "items/itemgaca/wl.png",
        rarity: "common",
        chance: 350
    },

    {
        id: 2,
        name: "Chicken",
        image: "items/itemgaca/ayam.png",
        rarity: "common",
        chance: 220
    },

    {
        id: 3,
        name: "Worm",
        image: "items/itemgaca/cacing.png",
        rarity: "common",
        chance: 180
    },

    {
        id: 4,
        name: "Cow",
        image: "items/itemgaca/sapi.png",
        rarity: "common",
        chance: 150
    },

    {
        id: 5,
        name: "Tea",
        image: "items/itemgaca/teh.png",
        rarity: "rare",
        chance: 80
    },

    {
        id: 6,
        name: "Diamond Lock",
        image: "items/itemgaca/dl.png",
        rarity: "rare",
        chance: 60
    },

    {
        id: 7,
        name: "Magplant",
        image: "items/itemgaca/magplant.png",
        rarity: "epic",
        chance: 20
    },

    {
        id: 8,
        name: "Legendary Wings",
        image: "items/itemgaca/lwing.png",
        rarity: "legendary",
        chance: 6
    },

    {
        id: 9,
        name: "Legendary Dragon",
        image: "items/itemgaca/ldrag.png",
        rarity: "legendary",
        chance: 3
    },

    {
        id: 10,
        name: "Lkat",
        image: "items/itemgaca/lkat.png",
        rarity: "epic",
        chance: 15
    }

];

// ===========================================
// Jangan diubah
// ===========================================

const TOTAL_CHANCE = ITEMS.reduce((sum, item) => sum + item.chance, 0);