// DOM Elements
const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const lapBtn = document.getElementById('lapBtn');
const resetBtn = document.getElementById('resetBtn');
const lapsList = document.getElementById('lapsList');
const lapCountBadge = document.getElementById('lapCountBadge');

// SVGs
const playSVG = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
const pauseSVG = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>';

// Variables for Timer Logic
let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let isRunning = false;
let lapCounter = 1;
let lastLapTime = 0;

/**
 * Formats time from milliseconds to HH:MM:SS.MS
 */
function formatTime(time) {
    const hours = Math.floor(time / 3600000).toString().padStart(2, '0');
    const minutes = Math.floor((time % 3600000) / 60000).toString().padStart(2, '0');
    const seconds = Math.floor((time % 60000) / 1000).toString().padStart(2, '0');
    const milliseconds = Math.floor((time % 1000) / 10).toString().padStart(2, '0');

    return {
        main: `${hours}:${minutes}:${seconds}`,
        ms: milliseconds
    };
}

/**
 * Updates the stopwatch display
 */
function updateDisplay(time) {
    const formatted = formatTime(time);
    display.innerHTML = `${formatted.main}<span class="ms-display">.${formatted.ms}</span>`;
}

/**
 * Starts the stopwatch timer
 */
function startTimer() {
    if (isRunning) return;
    
    isRunning = true;
    startTime = Date.now() - elapsedTime;
    
    timerInterval = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        updateDisplay(elapsedTime);
    }, 10);

    startBtn.disabled = true;
    pauseBtn.disabled = false;
    lapBtn.disabled = false;
    
    startBtn.innerHTML = `${playSVG} Start`;
}

/**
 * Pauses the stopwatch timer
 */
function pauseTimer() {
    if (!isRunning) return;

    isRunning = false;
    clearInterval(timerInterval);

    startBtn.disabled = false;
    startBtn.innerHTML = `${playSVG} Resume`;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
}

/**
 * Resets the stopwatch timer and lap history
 */
function resetTimer() {
    isRunning = false;
    clearInterval(timerInterval);
    
    elapsedTime = 0;
    lapCounter = 1;
    lastLapTime = 0;
    updateDisplay(0);
    
    // Clear Laps History
    lapsList.innerHTML = `
        <li class="empty-state" id="emptyLapsState">
            <svg viewBox="0 0 24 24" width="48" height="48" fill="currentColor" class="empty-icon"><path d="M15 1H9v2h6V1zm-4 13h2V8h-2v6zm8.03-6.61l1.42-1.42c-.43-.51-.9-.99-1.41-1.41l-1.42 1.42C16.07 4.74 14.12 4 12 4c-4.97 0-9 4.03-9 9s4.02 9 9 9 9-4.03 9-9c0-2.12-.74-4.07-1.97-5.61zM12 20c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z"/></svg>
            <span class="empty-text">No laps recorded yet</span>
        </li>
    `;
    lapCountBadge.textContent = '0 Laps';
    
    // Update Buttons State
    startBtn.disabled = false;
    startBtn.innerHTML = `${playSVG} Start`;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
}

/**
 * Records a lap time and adds it to the list
 */
function addLap() {
    if (!isRunning) return;

    const formatted = formatTime(elapsedTime);
    const lapTimeStr = `${formatted.main}.${formatted.ms}`;
    
    // Remove empty state if it's the first lap
    const emptyState = document.getElementById('emptyLapsState');
    if (emptyState) {
        emptyState.remove();
    }
    
    const li = document.createElement('li');
    li.className = 'lap-item';
    
    li.innerHTML = `
        <span class="lap-index">Lap ${lapCounter.toString().padStart(2, '0')}</span>
        <span class="lap-duration">${lapTimeStr}</span>
    `;
    
    // Insert at the top
    lapsList.prepend(li);
    
    lapCountBadge.textContent = `${lapCounter} Lap${lapCounter !== 1 ? 's' : ''}`;
    lapCounter++;
    lastLapTime = elapsedTime;
}

// Event Listeners
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);
lapBtn.addEventListener('click', addLap);

// Initialize Display
updateDisplay(0);
