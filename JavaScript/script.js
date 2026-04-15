/** =========================
 *  1. タイピング + バウンド
 * ========================= */
const text = "焼きたて、至高の一皿。";
const typing = document.getElementById("typing");
let i = 0;

if (typing) {
  function typeText() {
    if (i < text.length) {
      typing.innerHTML += `<span>${text[i]}</span>`;
      const lastChar = typing.lastElementChild;

      lastChar.style.display = "inline-block";
      lastChar.style.animation = "bounce 0.3s ease";

      i++;
      setTimeout(typeText, 80);
    }
  }
  typeText();
}

/** =========================
 *  2. スクロール連動 ド派手登場 (.fade)
 * ========================= */
const sections = document.querySelectorAll(".fade");

function superFadeIn() {
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    const wh = window.innerHeight;

    if (top < wh - 100) {
      sec.style.opacity = "1";
      sec.style.transform = "translateY(0) scale(1)";
      sec.style.filter = "blur(0px)";
    } else {
      sec.style.opacity = "0";
      sec.style.transform = "translateY(100px) scale(0.9)";
      sec.style.filter = "blur(5px)";
    }
  });
}

window.addEventListener("scroll", superFadeIn);
superFadeIn();

/** =========================
 *  3. 画像ランダムジャンプ
 * ========================= */
const images = document.querySelectorAll("img");

images.forEach(img => {
  img.addEventListener("mouseover", () => {
    img.style.transform = `scale(1.2) rotate(${Math.random() * 10 - 5}deg)`;
    img.style.transition = "0.2s ease";
  });

  img.addEventListener("mouseout", () => {
    img.style.transform = "scale(1) rotate(0deg)";
  });
});

/** =========================
 *  4. 煙アニメーション (.smoke)
 * ========================= */
const smokeElements = document.querySelectorAll(".smoke");

function smokeAppear() {
  smokeElements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    const winH = window.innerHeight;

    if (top < winH - 100) {
      el.classList.add("show");
    }
  });
}

window.addEventListener("scroll", smokeAppear);
smokeAppear();

/** =========================
 *  5. クリック波紋エフェクト
 * ========================= */
document.addEventListener("click", function (e) {
  const ripple = document.createElement("div");

  ripple.style.position = "fixed";
  ripple.style.left = e.clientX + "px";
  ripple.style.top = e.clientY + "px";
  ripple.style.width = "20px";
  ripple.style.height = "20px";
  ripple.style.border = "2px solid red";
  ripple.style.borderRadius = "50%";
  ripple.style.pointerEvents = "none";
  ripple.style.transform = "translate(-50%, -50%) scale(1)";
  ripple.style.opacity = "0.8";
  ripple.style.transition = "0.6s ease-out";

  document.body.appendChild(ripple);

  setTimeout(() => {
    ripple.style.transform = "translate(-50%, -50%) scale(10)";
    ripple.style.opacity = "0";
  }, 10);

  setTimeout(() => {
    ripple.remove();
  }, 700);
});
// 煙をパルス的に発生させる
function extraSmoke() {
  const smokes = document.querySelectorAll(".smoke");
  smokes.forEach(el => {
    if (el.classList.contains("show")) {
      el.classList.remove("show");

      // 一瞬リセット
      setTimeout(() => {
        el.classList.add("show");
      }, 100);
    }
  });
}

// 5秒ごとに煙を再発生
setInterval(extraSmoke, 5000);

// ローディング解除
window.addEventListener("load", () => {
  const loading = document.getElementById("loading");

  // フェードアウト
  loading.style.transition = "1s ease";
  loading.style.opacity = "0";

  setTimeout(() => {
    loading.style.display = "none";
  }, 1000);
});

let count = 0;
const percent = document.getElementById("percent");
const bar = document.getElementById("bar");
const loading = document.getElementById("loading");

const loadingTimer = setInterval(() => {
  count++;
  percent.textContent = count + "%";
  bar.style.width = count + "%";

  if (count >= 100) {
    clearInterval(loadingTimer);

    // フェードアウト
    loading.style.transition = "1s ease";
    loading.style.opacity = "0";

    setTimeout(() => {
      loading.style.display = "none";
    }, 1000);
  }
}, 30);

