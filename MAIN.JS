const FLOWERS_FILE = "flowers.html"; // <-- change if needed

const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".yes-btn");

let yesScale = 1;

envelope.addEventListener("click", () => {
  envelope.style.display = "none";
  letter.style.display = "flex";
  setTimeout(() => document.querySelector(".letter-window").classList.add("open"), 50);
});

function moveNo() {
  const x = Math.random() * 420 - 210;
  const y = Math.random() * 260 - 130;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;

  yesScale += 0.25;
  yesBtn.style.transform = `scale(${yesScale})`;
}

noBtn.addEventListener("mouseover", moveNo);
noBtn.addEventListener("click", (e) => { e.preventDefault(); moveNo(); });

yesBtn.addEventListener("click", () => {
  document.body.style.transition = "0.6s";
  document.body.style.opacity = "0";
  setTimeout(() => window.location.href = FLOWERS_FILE, 600);
});
