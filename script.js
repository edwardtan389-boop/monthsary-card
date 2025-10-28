document.addEventListener("DOMContentLoaded", () => {
  const authBtn = document.getElementById("authButton");
  const authInput = document.getElementById("authInput");
  const authBox = document.getElementById("auth");
  const authError = document.getElementById("authError");
  const message = document.querySelector('.message-box p');
  const photos = document.querySelectorAll('.photo-carousel img');
  const bgMusic = document.getElementById("bgMusic");
  const cardCheck = document.getElementById('open-card');

  // 🌸 Carousel
  let index = 0;
  setInterval(() => {
    photos[index].classList.remove('active');
    index = (index + 1) % photos.length;
    photos[index].classList.add('active');
  }, 3000);

  // 💬 Floating text
  function floatingText(msg) {
    const text = document.createElement('span');
    text.textContent = msg;
    text.className = 'float-text';
    document.body.appendChild(text);
    text.style.left = Math.random() * 90 + "%";
    text.style.top = Math.random() * 80 + "%";
    setTimeout(() => text.remove(), 4000);
  }

  setInterval(() => {
    const msgs = ["I love you 💖", "Let’s grow old together 💞", "My only buldak 💗", "You’re my forever 💓"];
    floatingText(msgs[Math.floor(Math.random() * msgs.length)]);
  }, 3000);

  // 💌 Typing message
  const text = message.innerHTML.trim();
  message.innerHTML = '';
  let i = 0;
  function typeMessage() {
    if (i < text.length) {
      message.innerHTML += text.charAt(i);
      i++;
      setTimeout(typeMessage, 40);
    }
  }
  cardCheck.addEventListener('change', (e) => {
    if (e.target.checked) typeMessage();
  });

  // 🔐 Unlock logic
  const correctCode = "29092025"; // <-- adjust to your date

  authBtn.addEventListener("click", () => {
    const input = authInput.value.trim();
    if (input === correctCode) {
      bgMusic.volume = 0.5;
      bgMusic.play().catch(() => console.warn("Autoplay blocked, needs manual tap."));

      authBox.style.transition = "opacity 1s ease";
      authBox.style.opacity = "0";
      const hearts = document.createElement("div");
      hearts.classList.add("unlock-hearts");
      hearts.innerHTML = "💖 💕 💞 💓 💗 💘";
      authBox.appendChild(hearts);
      setTimeout(() => {
        authBox.style.opacity = "0";
        authBox.style.pointerEvents = "none";
        authBox.style.display = "none";
        document.body.style.overflow = "auto";
      }, 1000);
    } else {
      authError.style.display = "block";
      authError.textContent = "sakit mo, kinakalimutan mo agad 😭";
      authBox.querySelector(".auth-box").style.animation = "shake 0.3s ease";
      setTimeout(() => (authBox.querySelector(".auth-box").style.animation = ""), 300);
    }
  });
});
