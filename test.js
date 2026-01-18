let timeLeft = 10; // 120 seconds

const timer = document.getElementById("timer");
const nextBtn = document.getElementById("nextBtn");

// Run timer every 1 second
const countdown = setInterval(() => {
  timeLeft--;

  timer.innerText = "Time Left: " + timeLeft + "s";

  // When timer ends
  if (timeLeft <= 0) {
    clearInterval(countdown);

    timer.innerText = "Test Completed";

    // Enable button
    nextBtn.disabled = false;

    // Change button color to green
    nextBtn.style.backgroundColor = "green";
  }
}, 1000);
