import apple from "./img/apples/apple.svg";
import apple2 from "./img/apples/apple2.svg";
import apple3 from "./img/apples/apple3.svg";

const appleSprites = [apple, apple2, apple3];
const appleImg = document.getElementById("appleImg");

let index = 0;

if (appleImg) {
    appleImg.addEventListener("click", () => {
        index += 1;
        appleImg.src = appleSprites[index % appleSprites.length];
    });
}
