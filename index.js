let timeDisplay = document.getElementById('timeDisplay');
let startBtn = document.getElementById('startBtn');
let resetBtn = document.getElementById('resetBtn');
let stopBtn = document.getElementById('stopBtn');

let isRunning = false;
let startTime = 0;
let elapsedTime = 0;
let timer = null;


startBtn.onclick = function () {
    if (!isRunning) {
        isRunning = true;
        startTime = Date.now() - elapsedTime;
        timer = setInterval(updateDisplay, 10);
    }
};

stopBtn.onclick = function () {
    if (isRunning) {
        isRunning = false;
        clearInterval(timer);
    }
};
resetBtn.onclick = function () {
    isRunning = false;
    clearInterval(timer);
    elapsedTime = 0;
    startTime = 0;
    timeDisplay.textContent = "00:00:00:00";
};

function updateDisplay() {
    let currentTime = Date.now();
    elapsedTime = currentTime - startTime;

    let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
    let minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
    let seconds = Math.floor((elapsedTime / 1000) % 60);
    let milliseconds = Math.floor((elapsedTime % 1000) / 10);

    hours = String(hours).padStart(2, '0');
    minutes = String(minutes).padStart(2, '0');
    seconds = String(seconds).padStart(2, '0');
    milliseconds = String(milliseconds).padStart(2, '0');

    timeDisplay.textContent = `${hours}:${minutes}:${seconds}:${milliseconds}`;
}