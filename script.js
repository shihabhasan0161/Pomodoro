const startButton = document.getElementById("start");
const pauseButton = document.getElementById("pause");
const startBreakButton = document.getElementById("start-break");
const pauseBreakButton = document.getElementById("pause-break");
const timerDisplay = document.getElementById("timer");
const pomodoroDisplay = document.getElementById("time25");
const breakDisplay = document.getElementById("time5");
const resetButton = document.getElementById("reset");
const resetBreakButton = document.getElementById("reset-break");
const alertSound = document.getElementsByTagName("audio")[0];
const muteButton = document.getElementById("mute-button");

let isMuted = false;
let pomodoroTimer = 25 * 60;
let breakTimer = 5 * 60;
let pomodoroPausedTime = pomodoroTimer;
let breakPausedTime = breakTimer;

let pomodoroInterval;
let breakInterval;
let isPomodoroStarted = false;
let isBreakStarted = false;

function updatePomodoroDisplay() {
  const minutes = Math.floor(pomodoroTimer / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (pomodoroTimer % 60).toString().padStart(2, "0");
  pomodoroDisplay.textContent = `${minutes}:${seconds}`;
}

function updateBreakDisplay() {
  const minutes = Math.floor(breakTimer / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (breakTimer % 60).toString().padStart(2, "0");
  breakDisplay.textContent = `${minutes}:${seconds}`;
}

function showMuteButton() {
  muteButton.classList.add("show");
  setTimeout(() => {
    muteButton.classList.remove("show");
  }, 5000);
}

function startPomodoroTimer() {
  if (isPomodoroStarted) return;
  isPomodoroStarted = true;

  let startTime = Date.now() - (25 * 60 - pomodoroPausedTime) * 1000;

  pomodoroInterval = setInterval(() => {
    const currentTime = Date.now();
    const elapsedTime = Math.floor((currentTime - startTime) / 1000);
    pomodoroTimer = 25 * 60 - elapsedTime;

    if (pomodoroTimer > 0) {
      updatePomodoroDisplay();
    } else {
      clearInterval(pomodoroInterval);
      pomodoroTimer = 0;
      pomodoroPausedTime = 25 * 60;
      isPomodoroStarted = false;
      alert("Pomodoro completed! Take a 5-minute break!");
      if (!isMuted) {
        alertSound.play();
        showMuteButton();
      }
      updatePomodoroDisplay();
    }
  }, 1000);
}

function startBreakTimer() {
  if (isBreakStarted) return;
  isBreakStarted = true;

let startTime = Date.now() - (5 * 60 - breakPausedTime) * 1000;

  breakInterval = setInterval(() => {
    const currentTime = Date.now();
    const elapsedTime = Math.floor((currentTime - startTime) / 1000);
    breakTimer = 5 * 60 - elapsedTime;

    if (breakTimer > 0) {
      updateBreakDisplay();
    } else {
      clearInterval(breakInterval);
      breakTimer = 0;
      breakPausedTime = 5 * 60;
      isBreakStarted = false;
      alert("Break over! Time to get back to work!");
      if (!isMuted) {
        alertSound.play();
        showMuteButton();
      }
      updateBreakDisplay();
    }
  }, 100);
}

function pausePomodoroTimer() {
  clearInterval(pomodoroInterval);
  pomodoroPausedTime = pomodoroTimer;
  isPomodoroStarted = false;
}

function pauseBreakTimer() {
  clearInterval(breakInterval);
  breakPausedTime = breakTimer;
  isBreakStarted = false;
}

function resetPomodoroTimer() {
  clearInterval(pomodoroInterval);
  pomodoroTimer = 25 * 60;
  pomodoroPausedTime = pomodoroTimer;
  isPomodoroStarted = false;
  updatePomodoroDisplay();
}

function resetBreakTimer() {
  clearInterval(breakInterval);
  breakTimer = 5 * 60;
  breakPausedTime = breakTimer;
  isBreakStarted = false;
  updateBreakDisplay();
}

function toggleMute() {
  isMuted = !isMuted;
  muteButton.textContent = isMuted ? "🔇" : "🔊";
  muteButton.classList.add("muted");
  alertSound.muted = isMuted;
  if (isMuted) {
    alertSound.pause();
    alertSound.currentTime = 0;
    muteButton.classList.remove("show");
  }
}

startButton.addEventListener("click", startPomodoroTimer);
pauseButton.addEventListener("click", pausePomodoroTimer);
startBreakButton.addEventListener("click", startBreakTimer);
pauseBreakButton.addEventListener("click", pauseBreakTimer);
resetButton.addEventListener("click", resetPomodoroTimer);
resetBreakButton.addEventListener("click", resetBreakTimer);
muteButton.addEventListener("click", toggleMute);

updatePomodoroDisplay();
updateBreakDisplay();
