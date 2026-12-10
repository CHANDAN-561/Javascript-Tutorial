const startButton = document.getElementById('start');
const stopButton = document.getElementById('stop');
const colorBox = document.getElementById('colorBox');
const textBox = document.getElementById('message');
let colorChanger;

startButton.addEventListener('click', function() {
    colorChanger = setInterval(function() {
        colorBox.style.backgroundColor = getRandomColor();
    }, 1000);
    textBox.textContent = 'color changer started';

    startButton.disabled = true;
    startButton.style.cursor = "not-allowed";
    stopButton.disabled = false;
    stopButton.style.cursor = "pointer";
});

stopButton.addEventListener('click', function() {
    clearInterval(colorChanger);
    textBox.textContent = 'color changer stopped';

    startButton.disabled = false;
    startButton.style.cursor = "pointer";
    stopButton.disabled = true;
    stopButton.style.cursor = "not-allowed";
});

function getRandomColor() {
    let hexCode = "0123456789ABCDEF";
    let colorCode = "#";
    for (let i = 0; i <= 5; i++) {
        colorCode += hexCode[Math.floor(Math.random() * 16)];
    };
    return colorCode;
};