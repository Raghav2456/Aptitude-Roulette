const BASE_URL = "http://localhost:3000";
let streak = 0;
let score = 0;
let topic = "All";
let time = 60;
let streak = 0;

// SET TOPIC
function setTopic(t) {
  topic = t;
}

// SPIN (BACKEND CONNECT)
async function spin() {
  const box = document.getElementById("questionBox");
  const optBox = document.getElementById("optionsBox");

  box.classList.add("spin-animate");
  box.innerText = "Spinning... 🎲";
  optBox.innerHTML = "";

  setTimeout(async () => {

    const res = await fetch(`${BASE_URL}/api/question?topic=${topic}`);
    const data = await res.json();

    box.innerText = data.q;

    btn.onclick = () => {
  if (opt === data.answer) {
    alert("Correct!");
    streak++;
    score += 10;
  } else {
    alert("Wrong!");
    streak = 0;
  }

  document.getElementById("streak").innerText = streak;
};

    // render options
    data.options.forEach(opt => {
      const btn = document.createElement("button");
      btn.innerText = opt;
      btn.classList.add("option-btn");

      btn.onclick = () => {
        if (opt === data.answer) {
          alert("✅ Correct!");
          increaseStreak();
        } else {
          alert("❌ Wrong!");
        }
      };

      optBox.appendChild(btn);
    });

    box.classList.remove("spin-animate");
    resetTimer();

  }, 800);
}

// TIMER
let timer;

function startTimer() {
  timer = setInterval(() => {
    if (time > 0) {
      time--;
      document.getElementById("time").innerText = time;
    } else {
      streak++;
      document.getElementById("streak").innerText = streak;
      resetTimer();
    }
  }, 1000);
}

function resetTimer() {
  time = 60;
  document.getElementById("time").innerText = time;
}

// AI PAGE
function openAI() {
  window.location.href = "dashboard.html";
}

// LOGOUT
function logout() {
  window.location.href = "login.html";
}

// INIT
window.onload = () => {
  startTimer();
};