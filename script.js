function openGift() {
  const giftBox = document.querySelector(".gift-box");
  const giftScreen = document.getElementById("gift-screen");
  const mainContent = document.getElementById("main-content");

  // 🎁 Hiệu ứng lắc hộp quà
  giftBox.classList.add("shake");

  setTimeout(() => {
    giftBox.classList.remove("shake");
    giftScreen.style.opacity = "0";
    setTimeout(() => {
      giftScreen.style.display = "none";
      mainContent.classList.remove("hidden");
      startStarAndImageRain();
    }, 800);
  }, 1000);
}

// 🌠 Sao băng + emoji + ảnh rơi (dày hơn, nằm sau nội dung)
function startStarAndImageRain() {
  const canvas = document.getElementById("star-canvas");
  const ctx = canvas.getContext("2d");

  // Đặt canvas dưới cùng (phía sau message-box)
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.style.zIndex = "0"; // nằm sau nội dung

  const icons = ["💜", "🌌", "✨", "💫", "🌠", "🪐"];
  const imageFiles = ["1.1.JPG", "1.2.JPG", "1.3.JPG", "1.4.JPG", "1.5.JPG"];
  const images = [];

  imageFiles.forEach(src => {
    const img = new Image();
    img.src = src;
    images.push(img);
  });

  const particles = [];
  // 🌌 Tăng gấp đôi số lượng sao và ảnh
  for (let i = 0; i < 220; i++) {
    const type = Math.random() < 0.55 ? "star" : (Math.random() < 0.8 ? "icon" : "image");
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2.5 + 1,
      speedY: Math.random() * 1.8 + 0.5,
      opacity: Math.random(),
      type: type,
      icon: icons[Math.floor(Math.random() * icons.length)],
      img: images[Math.floor(Math.random() * images.length)],
      rotation: Math.random() * 360
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      if (p.type === "star") {
        ctx.beginPath();
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
        grad.addColorStop(0, `rgba(255,255,255,${p.opacity})`);
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === "icon") {
        ctx.font = `${18 + p.size * 3}px 'Segoe UI Emoji'`;
        ctx.fillText(p.icon, p.x, p.y);
      } else {
        const size = 50;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = p.opacity * 0.8;
        ctx.drawImage(p.img, -size / 2, -size / 2, size, size);
        ctx.restore();
      }

      // Di chuyển
      p.y += p.speedY;
      p.rotation += 0.5;

      // Reset khi ra khỏi màn hình
      if (p.y > canvas.height + 50) {
        p.y = -10;
        p.x = Math.random() * canvas.width;
      }
    });
    requestAnimationFrame(draw);
  }

  draw();
}

// 🪩 Tự điều chỉnh khi đổi kích thước
window.addEventListener("resize", () => {
  const canvas = document.getElementById("star-canvas");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
