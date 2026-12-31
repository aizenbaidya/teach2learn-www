const apple = "./img/apples/apple.svg";
const apple2 = "./img/apples/apple2.svg";
const apple3 = "./img/apples/apple3.svg";
const appleSprites = [apple, apple2, apple3];
const appleImg = document.getElementById("appleImg");
let index = 0;

if (appleImg) {
    appleImg.addEventListener("click", () => {
        index += 1;
        appleImg.src = appleSprites[index % appleSprites.length];
    });
}
