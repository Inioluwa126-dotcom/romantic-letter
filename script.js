// 💌 Time-based greeting
const greeting = document.getElementById("greetingText");
const hour = new Date().getHours();
if (hour < 12) greeting.textContent = "Good Morning, My Love 🌅";
else if (hour < 18) greeting.textContent = "Good Afternoon, Beautiful 🌸";
else greeting.textContent = "Good Evening, My Love 🌙";

// 💜 Elements
const landing = document.getElementById("landing");
const letter = document.getElementById("letter");
const openLetterBtn = document.getElementById("openLetterBtn");
const bgMusic = document.getElementById("bgMusic");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const sendHeartBtn = document.getElementById("sendHeartBtn");

let currentPage = 0;
const pages = document.querySelectorAll(".letter-page");

// 🌸 Show first page
pages[currentPage].classList.add("active");

// 💌 Open Letter Transition
openLetterBtn.addEventListener("click", () => {
  landing.classList.add("hidden");
  letter.classList.remove("hidden");

  // Play music with fade-in
  bgMusic.volume = 0;
  bgMusic.play();
  let fade = setInterval(() => {
    if (bgMusic.volume < 1) bgMusic.volume += 0.02;
    else clearInterval(fade);
  }, 200);

  playPetalAnimation();
});

// 💫 Page navigation
nextBtn.addEventListener("click", () => {
  pages[currentPage].classList.remove("active");
  currentPage = (currentPage + 1) % pages.length;
  pages[currentPage].classList.add("active");
});

prevBtn.addEventListener("click", () => {
  pages[currentPage].classList.remove("active");
  currentPage = (currentPage - 1 + pages.length) % pages.length;
  pages[currentPage].classList.add("active");
});

// 💕 Flying hearts at the end
sendHeartBtn.addEventListener("click", () => {
  for (let i = 0; i < 40; i++) {
    const heart = document.createElement("div");
    heart.textContent = "💖";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = window.innerHeight + "px";
    heart.style.fontSize = Math.random() * 30 + 20 + "px";
    heart.style.opacity = Math.random();
    document.body.appendChild(heart);

    const rise = heart.animate(
      [
        { transform: `translateY(0px)`, opacity: 1 },
        { transform: `translateY(-${window.innerHeight}px)`, opacity: 0 }
      ],
      { duration: 3000 + Math.random() * 2000, easing: "ease-out" }
    );

    rise.onfinish = () => heart.remove();
  }
});

// 🌸 Falling petals animation
function playPetalAnimation() {
  const canvas = document.getElementById("petalCanvas");
  const ctx = canvas.getContext("2d");
  let petals = [];
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  for (let i = 0; i < 40; i++) {
    petals.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 4 + 1,
      d: Math.random() * 2,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "rgba(255,182,193,0.8)";
    ctx.beginPath();
    for (let i = 0; i < petals.length; i++) {
      let p = petals[i];
      ctx.moveTo(p.x, p.y);
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2, true);
    }
    ctx.fill();
    update();
  }

  let angle = 0;
  function update() {
    angle += 0.01;
    for (let i = 0; i < petals.length; i++) {
      let p = petals[i];
      p.y +=