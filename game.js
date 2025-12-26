let score = 0;
let time = 10;
let started = false;

const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const btn = document.getElementById("tapBtn");

btn.addEventListener("click", () => {
  if (!started) startGame();
  score++;
  scoreEl.innerText = score;
});

function startGame() {
  started = true;
  const timer = setInterval(() => {
    time--;
    timeEl.innerText = time;
    if (time === 0) {
      clearInterval(timer);
      btn.disabled = true;
      alert("Hết giờ! Score của bạn: " + score);
    }
  }, 1000);
}
