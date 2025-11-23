// ================================
// Select main elements for magnifier
// ================================
const wrapper = document.querySelector(".wrapper");
const lens = document.querySelector(".lens");
const lensImg = document.querySelector(".lens-img");
const mainImg = document.querySelector(".main-img");
const btn = document.getElementById("theme-toggle");
const icon = btn.querySelector(".icon");

// ================================
// Shatter effect container
// ================================
const shatterLayer = document.getElementById("shatter-layer");

// ================================
// Magnifier mouse tracking
// ================================
wrapper.addEventListener("mousemove", (e) => {
  // Make the lens visible
  lens.style.opacity = 1;

  // Get wrapper position
  const rect = wrapper.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  // Move the lens to cursor
  lens.style.left = x + "px";
  lens.style.top = y + "px";

  // Apply zoomed movement to magnified image
  const zoom = 1.3;
  lensImg.style.left = -(x * zoom - 100) + "px";
  lensImg.style.top = -(y * zoom - 100) + "px";
});

// ================================
// Hide lens when cursor leaves image
// ================================
wrapper.addEventListener("mouseleave", () => {
  lens.style.opacity = 0;
});

// ================================
// Create 25 glass shards for explosion animation
// ================================
for (let i = 0; i < 25; i++) {
  const shard = document.createElement("div");
  shard.classList.add("shard");
  shatterLayer.appendChild(shard);
}

// ================================
// Glass shatter image-transition effect
// ================================
function glassShatter(newSrc) {
  const shards = document.querySelectorAll(".shard");

  shards.forEach((shard) => {
    // Copy current image into shard background
    shard.style.backgroundImage = `url(${mainImg.src})`;
    shard.style.opacity = 1;

    // Random explosion direction
    const angle = Math.random() * 360;
    const distance = 400 + Math.random() * 300;

    // Move shard outward + rotate + scale down
    shard.style.transform = `
      translate(${Math.cos(angle) * distance}px, ${
      Math.sin(angle) * distance
    }px)
      rotate(${angle}deg)
      scale(0.3)
    `;
  });

  // Swap the main image after explosion
  setTimeout(() => {
    mainImg.src = newSrc;
    lensImg.src = newSrc;
  }, 300);

  // Fade shards back to original place
  setTimeout(() => {
    shards.forEach((shard) => {
      shard.style.opacity = 0;
      shard.style.transform = "translate(0,0) rotate(0) scale(1)";
    });
  }, 700);
}

// ================================
// Theme switcher with rotating icon + image transition
// ================================
btn.addEventListener("click", () => {
  // Add rotation animation
  btn.classList.add("rotate");

  setTimeout(() => {
    // Toggle icon shape (sun/moon)
    icon.classList.toggle("sun");
    icon.classList.toggle("moon");
    btn.classList.remove("rotate");
  }, 300);

  // Swap image based on theme
  const newSrc = document.body.classList.toggle("dark")
    ? "image/darkmodeBackground.png"
    : "image/whitemodeBackground.jpg";

  // Trigger shatter transition
  glassShatter(newSrc);
});

/* ===========================
       Static sentence (does not change)
       =========================== */
const staticText =
  "Welcome All-in-One AI Platform for Students, Universities, and ";

/* ===========================
       Words that will appear dynamically after the static text
       =========================== */
const changingWords = [
  "Future Careers",
  "Global Innovation",
  "Smart Learning",
  "Career Growth",
];

/* ===========================
       Control variables for typing effect
       =========================== */
let wordIndex = 0; // Which word we are typing
let charIndex = 0; // Which character in the word
let isDeleting = false; // Typing or deleting state
let typingSpeed = 100; // Typing speed in milliseconds

/* ===========================
       Main typing effect function
       =========================== */
function typeEffect() {
  const typingElement = document.getElementById("typingText");
  const currentWord = changingWords[wordIndex];

  // Handle deleting effect
  if (isDeleting) {
    typingElement.textContent =
      staticText + currentWord.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 50; // Faster deleting
  }

  // Handle typing effect
  else {
    typingElement.textContent =
      staticText + currentWord.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 100; // Normal typing
  }

  /* ===========================
           Check if the word is fully typed
           =========================== */
  if (!isDeleting && charIndex === currentWord.length) {
    typingSpeed = 2000; // Pause before deleting
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {

  /* ===========================
           Check if the word is fully deleted
           =========================== */
    isDeleting = false;
    wordIndex = (wordIndex + 1) % changingWords.length; // Go to next word
    typingSpeed = 500; // Pause before typing next word
  }

  /* ===========================
           Call function again after delay
           =========================== */
  setTimeout(typeEffect, typingSpeed);
}

/* ===========================
       Start the typing animation
       =========================== */
typeEffect();

const sendBtn = document.querySelector(".send-btn");

sendBtn.addEventListener("click", () => {
  sendBtn.classList.add("loading");

  setTimeout(() => {
    sendBtn.classList.remove("loading");
  }, 1200);
});
