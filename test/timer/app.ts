// 第19週：タイマー/ストップウォッチアプリ - 設計と基本実装（開始コード）
// ここから一緒に実装していきます

const displayEl = document.getElementById("display") as HTMLDivElement;
const startBtn = document.getElementById("startBtn") as HTMLButtonElement;
const stopBtn = document.getElementById("stopBtn") as HTMLButtonElement;
const resetBtn = document.getElementById("resetBtn") as HTMLButtonElement;
const lapBtn = document.getElementById("lapBtn") as HTMLButtonElement;
const lapListEl = document.getElementById("lapList") as HTMLUListElement;
const laps: string[] = [];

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
let elapsedtime: number = 0;
let intervalId: number | null = null;

function start(): void {
    console.log("start called, isRunning:", isRunning);

    if (isRunning) {
        return;
    }
    
    isRunning = true;
    console.log("timer started");

    intervalId = setInterval(() => {
        elapsedtime++;
        console.log("elapsedTime:", elapsedtime);
        updateDisplay();
    }, 1000);

    updateButtons();
}

function updateDisplay(): void {
    displayEl.textContent = formatTime(elapsedtime);
}

startBtn.addEventListener("click", start);

updateDisplay();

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

    // 時間を0に戻す
    elapsedtime = 0;
    updateDisplay();
    updateButtons();
}

function updateButtons(): void {
    if (isRunning) {
        // "none" と "block"で押せなくすることもできる
        startBtn.disabled = true;
        stopBtn.disabled = false;
        resetBtn.disabled = true;
    } else {
        startBtn.disabled = false;
        stopBtn.disabled = true;
        resetBtn.disabled = elapsedtime === 0;
    }
}

stopBtn?.addEventListener("click", stop);
resetBtn.addEventListener("click", reset);

updateButtons();

function addLap(): void {

    if (!isRunning || elapsedtime === 0) return;

    const formattedTime = formatTime(elapsedtime);

    laps.push(formattedTime);

    const li = document.createElement("li");
    li.textContent = `Lap ${laps.length}: ${formattedTime}`;
    lapListEl.appendChild(li);
}

lapBtn?.addEventListener("click", addLap);