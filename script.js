// ===== TÙY CHỈNH DỮ LIỆU CỦA BẠN TẠI ĐÂY =====
const CORRECT_PIN = "0603"; // Đổi mã PIN theo ý bạn (ví dụ ngày kỷ niệm)

const PHOTOS = [
  {
    src: "linh07.jpg",
    caption: "Khoảnh khắc đẹp dưới nắng chiều ♡"
  },
  {
    src: "linh02.jpg",
    caption: "Nụ cười làm tan chảy mùa đông"
  },
  {
    src: "linh03.jpg",
    caption: "Giáng sinh ấm áp bên nhau"
  },
  {
    src: "linh04.jpg",
    caption: "Mong chúng ta luôn nắm tay đi tiếp"
  },
  {
    src: "linh05.jpg",
    caption: "Mùa đông này có em thật ấm áp"
  },
  {
    src: "linh06.jpg",
    caption: "Giữ mãi những kỷ niệm ngọt ngào"
  }
];

const LETTER_CONTENT = `Gửi Phương Linh,

Giáng sinh lại về rồi. Cảm ơn em vì đã luôn dịu dàng, ở bên cạnh và mang đến cho anh thật nhiều nụ cười trong suốt thời gian qua. Chỉ cần có em bên cạnh, mùa đông dù lạnh đến đâu cũng trở nên thật ấm áp.

Chúc người thương của anh một mùa Giáng sinh thật bình yên, vui vẻ và luôn rạng rỡ như ánh sao đêm nay. Mong rằng mùa đông này và nhiều mùa đông sau nữa, chúng mình vẫn sẽ nắm tay nhau đi tiếp nhé! 🎄❄️`;

const LETTER_SIGNATURE = "Thành gửi Phương Linh ♥";
// ===============================================

// 1. NỀN SAO & SAO BĂNG
const canvas = document.getElementById("starfield");
const ctx = canvas ? canvas.getContext("2d") : null;
let stars = [];
let shootingStar = null;

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  stars = Array.from({ length: 90 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.8 + 0.5,
    alpha: Math.random() * 0.8 + 0.2,
    speed: Math.random() * 0.015 + 0.005
  }));
}

function drawSky() {
  if (!canvas || !ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const s of stars) {
    s.alpha += s.speed;
    const opacity = 0.35 + Math.abs(Math.sin(s.alpha)) * 0.65;
    ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }

  if (!shootingStar && Math.random() < 0.004) {
    shootingStar = {
      x: Math.random() * canvas.width * 0.7 + canvas.width * 0.2,
      y: Math.random() * canvas.height * 0.3,
      vx: -7,
      vy: 4.5,
      life: 1
    };
  }

  if (shootingStar) {
    ctx.strokeStyle = `rgba(255, 245, 210, ${shootingStar.life})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(shootingStar.x, shootingStar.y);
    ctx.lineTo(shootingStar.x - shootingStar.vx * 8, shootingStar.y - shootingStar.vy * 8);
    ctx.stroke();

    shootingStar.x += shootingStar.vx;
    shootingStar.y += shootingStar.vy;
    shootingStar.life -= 0.025;
    if (shootingStar.life <= 0) shootingStar = null;
  }

  requestAnimationFrame(drawSky);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
drawSky();

// 2. MÀN HÌNH KHÓA PIN
let enteredPin = "";
const pinDots = document.querySelectorAll("#pinDots span");
const pinStatus = document.getElementById("pinStatus");
const keypad = document.getElementById("keypad");

function updatePinUI() {
  pinDots.forEach((dot, idx) => {
    dot.classList.toggle("filled", idx < enteredPin.length);
  });
}

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach((sec) => sec.classList.remove("active"));
  const targetScreen = document.getElementById(screenId);
  if (targetScreen) targetScreen.classList.add("active");
}

if (keypad) {
  keypad.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const key = btn.dataset.key;
    pinStatus.textContent = "";
    pinStatus.classList.remove("error");

    if (key === "C") {
      enteredPin = "";
      updatePinUI();
      return;
    }

    if (key === "DEL") {
      enteredPin = enteredPin.slice(0, -1);
      updatePinUI();
      return;
    }

    if (enteredPin.length < 4) {
      enteredPin += key;
      updatePinUI();
    }

    if (enteredPin.length === 4) {
      if (enteredPin === CORRECT_PIN) {
        pinStatus.textContent = "Mở khóa thành công!";
        setTimeout(() => showScreen("giftScreen"), 550);
      } else {
        pinStatus.textContent = "Sai mật khẩu rồi, thử lại nhé!";
        pinStatus.classList.add("error");
        setTimeout(() => {
          enteredPin = "";
          updatePinUI();
        }, 450);
      }
    }
  });
}

// 3. MODAL & ĐIỀU HƯỚNG
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add("open");
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove("open");
}

document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.dataset.close));
});

document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) backdrop.classList.remove("open");
  });
});

// Render gallery trong Memory Modal & dây Polaroid
const memoryGallery = document.getElementById("memoryGallery");
const polaroidString = document.getElementById("polaroidString");
const featuredPolaroid = document.getElementById("featuredPolaroid");
const featuredMemoryImg = document.getElementById("featuredMemoryImg");
let currentPhotoIndex = 0;

function attachImageFallback(imgEl, src) {
  imgEl.src = src;
  imgEl.addEventListener("error", () => {
    imgEl.alt = `Không tìm thấy ảnh: ${src}`;
    imgEl.style.opacity = "0.65";
  });
}

function openLightbox(index) {
  if (!PHOTOS.length) return;
  currentPhotoIndex = (index + PHOTOS.length) % PHOTOS.length;
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  if (lightboxImg) attachImageFallback(lightboxImg, PHOTOS[currentPhotoIndex].src);
  if (lightboxCaption) lightboxCaption.textContent = PHOTOS[currentPhotoIndex].caption;
  openModal("lightboxModal");
}

if (PHOTOS.length > 0 && featuredMemoryImg && featuredPolaroid) {
  featuredMemoryImg.alt = PHOTOS[0].caption;
  attachImageFallback(featuredMemoryImg, PHOTOS[0].src);
  featuredPolaroid.addEventListener("click", () => openLightbox(0));
}

if (memoryGallery && polaroidString) {
  memoryGallery.innerHTML = "";
  polaroidString.innerHTML = "";

  PHOTOS.forEach((photo, idx) => {
    if (idx > 0 || PHOTOS.length === 1) {
      const thumb = document.createElement("img");
      thumb.alt = photo.caption;
      attachImageFallback(thumb, photo.src);
      thumb.addEventListener("click", () => openLightbox(idx));
      memoryGallery.appendChild(thumb);
    }

    const polaroid = document.createElement("div");
    polaroid.className = "polaroid-item";
    const pImg = document.createElement("img");
    pImg.alt = photo.caption;
    attachImageFallback(pImg, photo.src);
    polaroid.appendChild(pImg);
    polaroid.addEventListener("click", () => openLightbox(idx));
    polaroidString.appendChild(polaroid);
  });
}

// Render 4 chú tuần lộc có khớp chân chuyển động
const reindeerHerd = document.getElementById("reindeerHerd");

function createReindeerSVG(isRudolph = false) {
  const noseColor = isRudolph ? "#ff4d5a" : "#4a2c22";
  return `
    <div class="reindeer-svg-wrap">
      <svg viewBox="0 0 100 80" width="96" height="78" aria-label="Tuần lộc">
        <g class="deer-back-leg">
          <path d="M28 44 L20 64 L15 66" fill="none" stroke="#9e6b43" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="15" cy="67" r="2.6" fill="#2e221d" />
        </g>

        <g class="deer-front-leg">
          <path d="M64 44 L74 62 L79 64" fill="none" stroke="#b37b4e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="80" cy="65" r="2.6" fill="#2e221d" />
        </g>

        <ellipse cx="46" cy="40" rx="22" ry="11" fill="#b87e50" />
        <path d="M61 33 Q65 40 62 48" fill="none" stroke="#d94862" stroke-width="4" stroke-linecap="round" />
        <circle cx="64" cy="48" r="3.5" fill="#f7c948" />

        <g class="deer-head-group">
          <path d="M68 22 L64 10 M66 15 L59 12 M67 13 L73 9" fill="none" stroke="#e6c38c" stroke-width="2.4" stroke-linecap="round" />
          <path d="M74 22 L77 11 M75 16 L82 13" fill="none" stroke="#e6c38c" stroke-width="2.2" stroke-linecap="round" />

          <ellipse cx="64" cy="24" rx="6" ry="3" transform="rotate(-22 64 24)" fill="#9e6b43" />
          <ellipse cx="74" cy="29" rx="11" ry="7.5" transform="rotate(-12 74 29)" fill="#c28758" />
          <circle cx="76" cy="27" r="1.6" fill="#1d1917" />
          <circle cx="85" cy="29" r="3" fill="${noseColor}" />
        </g>
      </svg>
    </div>
  `;
}

if (reindeerHerd) {
  reindeerHerd.innerHTML = [0, 1, 2, 3]
    .map((idx) => createReindeerSVG(idx === 3))
    .join("");
}

document.getElementById("prevPhotoBtn")?.addEventListener("click", () => openLightbox(currentPhotoIndex - 1));
document.getElementById("nextPhotoBtn")?.addEventListener("click", () => openLightbox(currentPhotoIndex + 1));

// Phím tắt ESC đóng modal và mũi tên chuyển ảnh trong Lightbox
document.addEventListener("keydown", (e) => {
  const lightboxOpen = document.getElementById("lightboxModal")?.classList.contains("open");
  if (lightboxOpen) {
    if (e.key === "ArrowLeft") openLightbox(currentPhotoIndex - 1);
    if (e.key === "ArrowRight") openLightbox(currentPhotoIndex + 1);
  }
  if (e.key === "Escape") {
    document.querySelectorAll(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
  }
});

// Hiệu ứng gõ chữ cho thư Giáng sinh
let typewriterTimer = null;
function startTypewriter() {
  clearInterval(typewriterTimer);
  const target = document.getElementById("typewriterText");
  const signEl = document.getElementById("letterSign");
  if (!target || !signEl) return;
  target.textContent = "";
  signEl.textContent = "";

  let i = 0;
  typewriterTimer = setInterval(() => {
    target.textContent += LETTER_CONTENT.charAt(i);
    i++;
    if (i >= LETTER_CONTENT.length) {
      clearInterval(typewriterTimer);
      signEl.textContent = LETTER_SIGNATURE;
    }
  }, 28);
}

// Nút quay lại từ màn hình Ông già Noel về quả cầu tuyết
document.getElementById("backToGlobeBtn")?.addEventListener("click", () => showScreen("giftScreen"));

// Bấm hoặc nhấn Enter trên quả cầu tuyết để lần lượt mở cả 3 món quà
let globeClickCount = 0;
function handleSnowGlobeAction() {
  const step = globeClickCount % 3;
  globeClickCount++;

  if (step === 0) {
    openModal("memoryModal");
  } else if (step === 1) {
    openModal("letterModal");
    startTypewriter();
  } else {
    showScreen("sleighScreen");
  }
}

const snowGlobe = document.getElementById("snowGlobe");
snowGlobe?.addEventListener("click", handleSnowGlobeAction);
snowGlobe?.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    handleSnowGlobeAction();
  }
});

// Nút nhạc
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
if (bgMusic && musicToggle) {
  musicToggle.addEventListener("click", () => {
    if (!bgMusic.getAttribute("src") && !bgMusic.querySelector("source")) {
      alert("Bạn hãy thêm file nhạc .mp3 vào thẻ <audio> trong HTML để phát nhạc nền nhé!");
      return;
    }
    if (bgMusic.paused) {
      bgMusic.play().then(() => {
        musicToggle.textContent = "❚❚";
      }).catch((err) => {
        console.error("Không thể phát nhạc:", err);
        alert("Không phát được file nhạc. Hãy kiểm tra lại file 0.1.mp3 cùng thư mục nhé!");
      });
    } else {
      bgMusic.pause();
      musicToggle.textContent = "♪";
    }
  });
}

// Hiệu ứng tuyết rơi toàn màn hình
for (let i = 0; i < 45; i++) {
  const flake = document.createElement("div");
  flake.textContent = "❄";
  flake.style.position = "fixed";
  flake.style.top = "-20px";
  flake.style.left = Math.random() * 100 + "vw";
  flake.style.fontSize = (Math.random() * 10 + 10) + "px";
  flake.style.opacity = Math.random() * 0.7 + 0.3;
  flake.style.pointerEvents = "none";
  flake.style.zIndex = "20";
  document.body.appendChild(flake);

  function dropFlake() {
    const duration = 6 + Math.random() * 6;
    const drift = (Math.random() - 0.5) * 80;
    flake.style.transition = "none";
    flake.style.transform = "translateY(0) translateX(0)";
    flake.style.left = Math.random() * 100 + "vw";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        flake.style.transition = `transform ${duration}s linear`;
        flake.style.transform = `translateY(110vh) translateX(${drift}px)`;
      });
    });
    setTimeout(dropFlake, duration * 1000 + 200);
  }

  setTimeout(dropFlake, i * 180);
}