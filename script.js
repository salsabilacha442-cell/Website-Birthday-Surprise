const $ = (id) => document.getElementById(id);

function celebrate() {
  const layer = $("confettiLayer");
  const colors = ["#f2a9c4", "#d8b4e2", "#f5d58b", "#b6d8d0", "#ffffff"];
  for (let i = 0; i < 85; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = Math.random() * 100 + "%";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = Math.random() * 1.2 + "s";
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 4500);
  }
}

$("openGift").addEventListener("click", () => {
  celebrate();
  $("celebrate").scrollIntoView({ behavior: "smooth" });
});

$("blowBtn").addEventListener("click", () => {
  $("flames").classList.add("out");
  $("wishResult").textContent = "Yay! Semoga semua harapan baikmu terwujud. 💗";
  $("blowBtn").textContent = "Lilin sudah ditiup ♡";
  $("blowBtn").disabled = true;
  celebrate();
});

document.querySelectorAll(".next-btn").forEach(button => {
  button.addEventListener("click", () => {
    const target = $(button.dataset.next);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
});

$("envelopeBtn").addEventListener("click", () => {
  $("letterPaper").hidden = false;
  $("envelopeBtn").classList.add("opened");
  $("envelopeBtn").textContent = "Surat sudah dibuka 💗";
  $("envelopeBtn").disabled = true;
  $("letterPaper").scrollIntoView({ behavior: "smooth", block: "center" });
});

const questions = [
  { q: "Apa hadiah terbaik untuk hari ini?", a: ["Kebahagiaan dan kesehatan", "Tugas tambahan 😭", "Alarm lebih pagi"], correct: 0, note: "Betul! Semoga dua hal itu selalu menyertaimu." },
  { q: "Apa yang paling penting di usia baru?", a: ["Selalu membandingkan diri", "Terus bertumbuh dan bahagia", "Tidak pernah istirahat"], correct: 1, note: "Benar! Jalani hidup dengan caramu sendiri." },
  { q: "Apa harapan untuk hari ini?", a: ["Lebih banyak kebahagiaan", "Lebih banyak drama", "Lebih banyak deadline"], correct: 0, note: "Aamiin! Semoga banyak hal baik datang." }
];
let questionIndex = 0;
function renderQuestion() {
  const item = questions[questionIndex];
  $("questionCount").textContent = `PERTANYAAN ${questionIndex + 1} DARI ${questions.length}`;
  $("question").textContent = item.q;
  $("quizFeedback").textContent = "";
  $("nextQuestion").hidden = true;
  $("answers").innerHTML = "";
  item.a.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.type = "button";
    button.textContent = answer;
    button.addEventListener("click", () => {
      [...$("answers").children].forEach(el => el.disabled = true);
      button.classList.add("selected");
      $("quizFeedback").textContent = index === item.correct ? item.note : "Tidak apa-apa, yang penting bersenang-senang! 💕";
      $("nextQuestion").hidden = false;
    });
    $("answers").appendChild(button);
  });
}
$("nextQuestion").addEventListener("click", () => {
  questionIndex++;
  if (questionIndex < questions.length) renderQuestion();
  else {
    $("questionCount").textContent = "QUIZ SELESAI!";
    $("question").textContent = "Kamu luar biasa! 🎉";
    $("answers").innerHTML = "";
    $("quizFeedback").textContent = "Semoga hari ulang tahunmu menyenangkan!";
    $("nextQuestion").hidden = true;
  }
});
renderQuestion();

const music = $("birthdayMusic");
$("musicBtn").addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      $("musicBtn").textContent = "♫ Musik: ON";
    } catch {
      $("musicBtn").textContent = "♫ Tambahkan file musik";
    }
  } else {
    music.pause();
    $("musicBtn").textContent = "♫ Musik: OFF";
  }
});

$("confettiBtn").addEventListener("click", celebrate);
$("replayBtn").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
  $("flames").classList.remove("out");
  $("wishResult").textContent = "Buat satu permohonan, lalu tiup lilinnya!";
  $("blowBtn").disabled = false;
  $("blowBtn").textContent = "Tiup Lilinnya ✨";
  $("letterPaper").hidden = true;
  $("envelopeBtn").disabled = false;
  $("envelopeBtn").innerHTML = '<span class="envelope-heart">♥</span><span class="envelope-label">OPEN ME</span>';
  questionIndex = 0;
  renderQuestion();
});
