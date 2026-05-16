const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

let isPlaying = false;

musicBtn.addEventListener("click", async () => {
  try {
    if (!isPlaying) {
      await bgMusic.play();
      musicBtn.classList.add("playing");
      musicBtn.innerHTML = "Ⅱ";
      isPlaying = true;
    } else {
      bgMusic.pause();
      musicBtn.classList.remove("playing");
      musicBtn.innerHTML = "♫";
      isPlaying = false;
    }
  } catch (error) {
    console.log("Music play blocked:", error);
  }
});


const weddingDate = new Date("2026-06-14T17:00:00+02:00").getTime();

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function updateCountdown() {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  if (distance <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.15
});

revealElements.forEach(el => revealObserver.observe(el));


const navLinks = document.querySelectorAll(".custom-navbar a");
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 160;

    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});


const rsvpForm = document.getElementById("rsvpForm");
const successMessage = document.querySelector(".success-message");

rsvpForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const formData = {
    name: document.getElementById("guestName").value,
    email: document.getElementById("guestEmail").value,
    attendance: document.querySelector('input[name="attendance"]:checked').value,
    message: document.getElementById("guestMessage").value
  };

  localStorage.setItem("weddingRSVP", JSON.stringify(formData));

  successMessage.classList.add("show");
  rsvpForm.reset();

  setTimeout(() => {
    successMessage.classList.remove("show");
  }, 5000);
});


window.addEventListener("scroll", () => {
  const hero = document.querySelector(".hero-section");

  if (window.innerWidth > 768) {
    hero.style.backgroundPositionY = `${window.scrollY * 0.25}px`;
  } else {
    hero.style.backgroundPositionY = "center";
  }
});