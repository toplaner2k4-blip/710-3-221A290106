let timeLeft = 10 * 60; 
let intervalId = null;

const timerDisplay = document.getElementById('timer');
const modal = document.getElementById('modal');
const closeModalBtn = document.getElementById('closeModal');

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function updateTimer() {
  timeLeft--;

  timerDisplay.textContent = formatTime(timeLeft);

  if (timeLeft <= 60) {
    timerDisplay.classList.add('warning');
  }

  if (timeLeft <= 0) {
    clearInterval(intervalId);
    intervalId = null;
    timerDisplay.textContent = "00:00";
    timerDisplay.classList.remove('warning');
    modal.classList.remove('hidden');
  }
}

function startCountdown() {
  if (intervalId) return; 

  intervalId = setInterval(updateTimer, 1000);
  updateTimer(); 
}


closeModalBtn.addEventListener('click', () => {
  modal.classList.add('hidden');
});


startCountdown();

