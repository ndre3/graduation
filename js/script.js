const screens = [...document.querySelectorAll(".screen")];

let current = 0;
let lock = false;

const modal = document.querySelector("#modal");
const mImg = document.querySelector("#mImg");
const mTitle = document.querySelector("#mTitle");
const mText = document.querySelector("#mText");
const mLabel = document.querySelector("#mLabel");


// ===============================
// SCREEN NAVIGATION
// ===============================

function show(n) {
  if (lock || n < 0 || n >= screens.length || n === current) return;

  lock = true;

  screens[current].classList.remove("active");

  setTimeout(() => {
    screens[n].classList.add("active");

    current = n;
    lock = false;

    // Jalankan konfeti ketika masuk ke pesan terakhir
    if (n === 7) {
      confetti();
    }
  }, 220);
}


// Semua tombol dengan data-next
document
  .querySelectorAll("[data-next]")
  .forEach((x) => {
    x.onclick = () => show(+x.dataset.next);
  });


// ===============================
// HOME / RESTART
// ===============================

document.querySelector("#close").onclick = () => home();

document.querySelector("#restart").onclick = () => home();

function home() {
  lock = false;

  screens.forEach((s, i) => {
    s.classList.toggle("active", i === 0);
  });

  current = 0;

  // Bersihkan konfeti ketika kembali ke halaman awal
  const confettiContainer = document.querySelector("#confetti");

  if (confettiContainer) {
    confettiContainer.innerHTML = "";
  }
}


// ===============================
// MODAL
// ===============================

function open(x) {
  mImg.src =
    x.dataset.img ||
    "assets/images/photo-01.svg";

  mTitle.textContent =
    x.dataset.title ||
    "Archive";

  mText.textContent =
    x.dataset.text ||
    "";

  mLabel.textContent =
    x.dataset.img
      ? "ARCHIVE"
      : "CLASSIFIED";

  modal.classList.add("open");
}


function close() {
  modal.classList.remove("open");
}


// Foto dan works
document
  .querySelectorAll(".photo,.works button,.files button")
  .forEach((x) => {
    x.onclick = () => open(x);
  });


// Close modal
document.querySelector("#modalClose").onclick = close;


// Klik area luar modal
modal.onclick = (e) => {
  if (e.target === modal) {
    close();
  }
};


// ===============================
// SECRET BUTTON
// ===============================

document.querySelector("#secret").onclick = () =>
  open({
    dataset: {
      title: "YOU FOUND IT.",
      text:
        "You were not supposed to click that.\n\n" +
        "But since you are already here...\n\n" +
        "Congratulations, magnificent human. ✦",
    },
  });


// ===============================
// TIMELINE
// ===============================

document
  .querySelectorAll(".point")
  .forEach((x) => {
    x.onclick = () => {

      document
        .querySelectorAll(".point")
        .forEach((y) => {
          y.classList.remove("on");
        });

      x.classList.add("on");

      document.querySelector("#tTitle").textContent =
        x.dataset.title;

      document.querySelector("#tText").textContent =
        x.dataset.text;
    };
  });


// ===============================
// ESCAPE KEY
// ===============================

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    close();
  }
});


// ===============================
// STARS
// ===============================

function stars() {

  const l = document.querySelector(".stars");

  for (let i = 0; i < 130; i++) {

    const s = document.createElement("i");

    s.className = "star";

    s.style.left =
      Math.random() * 100 + "%";

    s.style.top =
      Math.random() * 100 + "%";

    s.style.setProperty(
      "--d",
      2 + Math.random() * 4 + "s"
    );

    s.style.animationDelay =
      Math.random() * -5 + "s";

    l.appendChild(s);
  }


  // Shooting stars

  const sh = document.querySelector(".shooting");

  for (let i = 0; i < 4; i++) {

    const s = document.createElement("i");

    s.className = "shooter";

    s.style.left =
      Math.random() * 70 + "%";

    s.style.top =
      Math.random() * 60 + "%";

    s.style.setProperty(
      "--d",
      6 + Math.random() * 6 + "s"
    );

    s.style.animationDelay =
      Math.random() * -8 + "s";

    sh.appendChild(s);
  }
}


// ===============================
// CONFETTI / RIBBON
// ===============================

function confetti() {

  const l =
    document.querySelector("#confetti");

  if (!l) return;

  // Bersihkan konfeti sebelumnya
  l.innerHTML = "";

  const colors = [
    "#ffc21a",
    "#fff7c7",
    "#8b82ff",
    "#ffffff"
  ];


  // Buat 100 potongan konfeti
  for (let i = 0; i < 100; i++) {

    const p =
      document.createElement("i");


    // Posisi awal
    p.style.position = "fixed";

    p.style.top = "-20px";

    p.style.left =
      Math.random() * 100 + "vw";


    // Ukuran
    p.style.width = "7px";

    p.style.height = "12px";


    // Warna random
    p.style.background =
      colors[
        Math.floor(
          Math.random() * colors.length
        )
      ];


    // Bentuk
    p.style.borderRadius = "2px";


    // Pastikan berada di atas semua elemen
    p.style.zIndex = "9999";


    // Gerakan kiri-kanan random
    p.style.setProperty(
      "--fall-x",
      Math.random() * 200 - 100 + "px"
    );


    // Rotasi awal random
    p.style.transform =
      `rotate(${Math.random() * 360}deg)`;


    // Animasi
    p.style.animation =
      `fall ${
        3 + Math.random() * 3
      }s ${
        Math.random() * 0.8
      }s linear forwards`;


    l.appendChild(p);
  }
}


// ===============================
// CONFETTI ANIMATION
// ===============================

const st =
  document.createElement("style");

st.textContent = `
@keyframes fall {

  0% {
    transform:
      translateY(0)
      translateX(0)
      rotate(0deg);

    opacity: 1;
  }

  25% {
    transform:
      translateY(25vh)
      translateX(var(--fall-x))
      rotate(180deg);

    opacity: 1;
  }

  50% {
    transform:
      translateY(50vh)
      translateX(calc(var(--fall-x) * -0.5))
      rotate(360deg);

    opacity: 1;
  }

  75% {
    transform:
      translateY(75vh)
      translateX(var(--fall-x))
      rotate(540deg);

    opacity: 0.8;
  }

  100% {
    transform:
      translateY(110vh)
      translateX(calc(var(--fall-x) * -0.3))
      rotate(720deg);

    opacity: 0;
  }

}
`;

document.head.appendChild(st);


// ===============================
// START
// ===============================

stars();