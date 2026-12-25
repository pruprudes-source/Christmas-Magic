
const greetings = {
    A: "Suga Bean! 🍬",
    B: "Sweet Pea! 🌸",
    C: "Cupcake! 🧁",
    D: "Darling! 🎀",
    E: "Elfie! 🧝",
    F: "Frosty! ☃️",
    G: "Gingerbread! 🍪",
    H: "Holly Berry! 🌿",
    I: "Ice Crystal! ❄️",
    J: "Jingle Bell! 🔔",
    K: "Kringle Cutie! 🎅",
    L: "Little Snowflake! ❄️",
    M: "Marshmallow! ☁️",
    N: "Noel! 🎄",
    O: "Ornament! ✨",
    P: "Peppermint! 🍭",
    Q: "Queen of Christmas! 👑",
    R: "Reindeer! 🦌",
    S: "Sugarplum! 🍬",
    T: "Tinsel Toes! ✨",
    U: "Unwrapped Treasure! 🎁",
    V: "Velvet Snowflake! ❄️",
    W: "Winter Wish! 🌨️",
    X: "Xmas Star! ⭐",
    Y: "Yuletide Darling! 🎄",
    Z: "Zippy Elf! 🧝"
};

const button = document.getElementById("magicButton");

button.addEventListener("click", function() {

    const name = document.getElementById("userName").value.trim();

    const result = document.getElementById("result");

    if (name === "") {
        result.textContent = "Please enter your name first! 🎄";
        return;
    }

    const firstLetter = name[0].toUpperCase();

    const nickname = greetings[firstLetter];

    result.textContent = "Merry Christmas, " + nickname;

});


// Gentle snowfall

const snowContainer = document.getElementById("snow-container");

for (let i = 0; i < 25; i++) {

    const snowflake = document.createElement("div");

    snowflake.classList.add("snowflake");

    snowflake.textContent = "❄";

    snowflake.style.left = Math.random() * 100 + "vw";

    snowflake.style.fontSize = (Math.random() * 10 + 10) + "px";

    snowflake.style.animationDuration = (Math.random() * 5 + 5) + "s";

    snowflake.style.animationDelay = Math.random() * 5 + "s";

    snowContainer.appendChild(snowflake);

}
