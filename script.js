
const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

const textContainer = document.getElementById("random-texts");

function generateRandomText(length = 12) {
    let result = "";

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(
            Math.random() * characters.length
        );

        result += characters[randomIndex];
    }

    return result;
}

function generateTexts() {
    textContainer.innerHTML = "";

    for (let i = 0; i < 10; i++) {
        const li = document.createElement("li");

        li.textContent = generateRandomText();

        textContainer.appendChild(li);
    }
}

generateTexts();
