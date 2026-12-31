const appleSprites = [
    "img/apples/apple.svg",
    "img/apples/apple2.svg",
    "img/apples/apple3.svg",
];
const appleImg = document.getElementById("appleImg");
let index = 0;

if (appleImg) {
    appleImg.addEventListener("click", () => {
        index += 1;
        appleImg.src = appleSprites[index % appleSprites.length];
    });
}
