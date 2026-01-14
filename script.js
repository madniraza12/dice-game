const output = document.querySelector(".output");
const audio = document.querySelector(".my-audio");

function roll_dice() {
    const number = Math.floor(Math.random() * 6) + 1;

    audio.currentTime = 0;
    audio.play();

    const diceEmoji = ["⚀","⚁","⚂","⚃","⚄","⚅"];

    output.innerHTML = `
        <div class="dice">${diceEmoji[number - 1]}</div>
        <div>You rolled <b>${number}</b></div>
    `;
}