let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;
let lapCount = 1;

const display = document.getElementById("display");
const lapList = document.getElementById("lapList");

function updateDisplay() {

    let h = String(hours).padStart(2, "0");
    let m = String(minutes).padStart(2, "0");
    let s = String(seconds).padStart(2, "0");

    display.textContent = `${h}:${m}:${s}`;
}

function startStopwatch() {

    if (timer !== null) return;

    timer = setInterval(() => {

        seconds++;

        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }

        if (minutes === 60) {
            minutes = 0;
            hours++;
        }

        updateDisplay();

    }, 1000);
}

function pauseStopwatch() {
    clearInterval(timer);
    timer = null;
}

function resetStopwatch() {

    clearInterval(timer);

    timer = null;
    seconds = 0;
    minutes = 0;
    hours = 0;
    lapCount = 1;

    updateDisplay();

    lapList.innerHTML = "";
}

function addLap() {

    if(hours === 0 && minutes === 0 && seconds === 0){
        return;
    }

    const lap = document.createElement("li");

    lap.textContent = `Lap ${lapCount}: ${display.textContent}`;

    lapList.appendChild(lap);

    lapCount++;
}

document.getElementById("start").addEventListener("click", startStopwatch);

document.getElementById("pause").addEventListener("click", pauseStopwatch);

document.getElementById("reset").addEventListener("click", resetStopwatch);

document.getElementById("lap").addEventListener("click", addLap);