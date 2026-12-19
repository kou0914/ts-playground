// 第19週：タイマー/ストップウォッチアプリ - 設計と基本実装（開始コード）
// ここから一緒に実装していきます

import { save } from "../todo/storage.ts";

const displayEl = document.getElementById("display") as HTMLDivElement;
const startBtn = document.getElementById("startBtn") as HTMLButtonElement;
const stopBtn = document.getElementById("stopBtn") as HTMLButtonElement;
const resetBtn = document.getElementById("resetBtn") as HTMLButtonElement;
const stopwatchModeBtn = document.getElementById("stopwatchModeBtn") as HTMLButtonElement;
const timerModeBtn = document.getElementById("timerModeBtn") as HTMLButtonElement;
const minutesInput = document.getElementById("minutesInput") as HTMLInputElement;
const secondsInput = document.getElementById("secondsInput") as HTMLInputElement;
const setTimerBtn = document.getElementById("setTimerBtn") as HTMLButtonElement;
const lapBtn = document.getElementById("lapBtn") as HTMLButtonElement;
const lapList = document.getElementById("lapList") as HTMLUListElement;

interface Lap {
    id: number;
    time: number;
    lapTime: number;
}

let laps: Lap[] = [];
let lapCounter: number = 1;


function formatTime(seconds: number): string {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    // padStart(2, "0")：2桁になるまで、左を "0" で埋める
    return [hours, minutes, secs]
        .map(n => String(n).padStart(2, "0"))
        .join(":");
}

// 動作確認（Console で確認したら消してよい）
// console.log(formatTime(0));
// console.log(formatTime(65));
// console.log(formatTime(3661));

let isRunning: boolean = false;
let elapsedTime: number = 0;
let intervalId: number | null = null;
let timerDuration: number = 0;
let remainingTime: number = 0;
type Mode = "stopwatch" | "timer";
let mode: Mode = "stopwatch";

function start(): void {
    console.log("start called, isRunning:", isRunning);

    if (isRunning) {
        alert("タイマーがすでに動いています。");
        return;
    }
    isRunning = true;
    console.log("timer started");

    intervalId = setInterval(() => {
        if (mode === "stopwatch") {
            elapsedTime++;
        } else {
            remainingTime--;

            if (remainingTime <= 0) {
                stop();
                remainingTime = 0;
                playAlarm();
            }
        }
        console.log("elapsedTime:", elapsedTime);
        updateUI();
    }, 1000);

    updateUI();
}

function updateDisplay(): void {
    const time = mode === "stopwatch" ? elapsedTime : remainingTime;
    displayEl.textContent = formatTime(time);

    if (mode === "timer" && remainingTime <= 10 && remainingTime > 0) {
        displayEl.classList.add("warning");
    } else {
        displayEl.classList.remove("warning");
    }
}

startBtn.addEventListener("click", start);
stopBtn.addEventListener("click", stop);
resetBtn.addEventListener("click", reset);
stopwatchModeBtn.addEventListener("click", () => switchMode("stopwatch"));
timerModeBtn.addEventListener("click", () => switchMode("timer"));
setTimerBtn.addEventListener("click", setTimer);
lapBtn.addEventListener("click", recordLap);


loadLaps();
updateUI();

function stop(): void {
    console.log("stop called, isRunning:", isRunning);

    // 動いていない場合は何もしない
    if (!isRunning) return;

    isRunning = false;

    // タイマーを停止
    if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
        console.log("timer stopped");
    }

    updateButtons();
}

function reset(): void {
    console.log("reset called");

    // まず停止
    stop();

    if (mode === "stopwatch") {
        elapsedTime = 0;
        laps = [];
        lapCounter = 1;
        renderLaps();
        saveLaps();
    } else {
        remainingTime = timerDuration;
    }

    updateDisplay();
    updateButtons();
}

function playAlarm(): void {
    alert("時間です！！！");
}

function updateButtons(): void {
    if (isRunning) {
        // "none" と "block"で押せなくすることもできる
        startBtn.disabled = true;
        stopBtn.disabled = false;
        resetBtn.disabled = true;
        lapBtn.disabled = false;
        setTimerBtn.disabled = true;
    } else {
        startBtn.disabled = false;
        stopBtn.disabled = true;
        resetBtn.disabled = (mode === "stopwatch" ? elapsedTime === 0 : remainingTime === 0);
        lapBtn.disabled = true;
        setTimerBtn.disabled = false;
    }
}


function setTimer(): void {
    const minutes = parseInt(minutesInput.value);
    const seconds = parseInt(secondsInput.value);

    if (isNaN(minutes) || isNaN(seconds)) {
        alert("数値を入力してください")
        return;
    }

    if (minutes < 0 || seconds < 0) {
        alert("正の数を入力してください");
        return;
    }

    if (minutes === 0 && seconds === 0) {
        alert("0より大きい時間を入力してください");
        return;
    }

    timerDuration = minutes * 60 + seconds;
    remainingTime = timerDuration;
    updateDisplay();
}

function switchMode(newMode: Mode): void {
    if (isRunning) {
        alert("停止してからモード切り替えしてください");
        return;
    }

    mode = newMode;
    reset();
    updateUI();
}

function updateUI(): void {
    if (mode === "stopwatch") {
        document.getElementById("timerSettings")!.style.display = "none";
        document.getElementById("laps")!.style.display = "block";
        stopwatchModeBtn.classList.add("active");
        timerModeBtn.classList.remove("active");
    } else {
        document.getElementById("timerSettings")!.style.display = "block";
        document.getElementById("laps")!.style.display = "none";
        stopwatchModeBtn.classList.remove("active");
        timerModeBtn.classList.add("active");
    }

    updateDisplay();
    updateButtons();
}



function recordLap(): void {
    if (!isRunning || mode !== "stopwatch") return;

    const lapTime = laps.length === 0
    ? elapsedTime
    : elapsedTime - laps[laps.length - 1].time;

    const lap: Lap = {
        id: lapCounter++,
        time: elapsedTime,
        lapTime: lapTime
    };

    laps.push(lap);
    renderLaps();
    saveLaps();
}

function renderLaps(): void {
    lapList.innerHTML = "";

    if (laps.length === 0) {
        const li = document.createElement("li");
        li.textContent = "ラップタイムなし";
        li.className = "empty";
        lapList.appendChild(li);
        return;
    }

    laps.forEach(lap => {
        const li = document.createElement("li");
        li.innerHTML = `
        <span class="lap-id">lap ${lap.id}</span>
        <span class="lap-time">${formatTime(lap.lapTime)}</span>
        <span class="total-time">(合計: ${formatTime(lap.lapTime)})</span>
        `;
        lapList.appendChild(li);
    });
}

function saveLaps(): void {
    localStorage.setItem("laps", JSON.stringify(laps));
}

function loadLaps(): void {
    const saved = localStorage.getItem("laps");
    if (saved) {
        laps = JSON.parse(saved);
        if (laps.length > 0) {
            lapCounter = Math.max(...laps.map(l => l.id)) + 1;
        }
    }
    recordLap();
}