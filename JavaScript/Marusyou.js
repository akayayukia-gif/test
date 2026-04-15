// --- ★★★ 自動ページ数設定 ★★★ ---
const pages = document.querySelectorAll('.page');
const totalPages = pages.length;

// --------------------------------------

const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let currentPage = 0;
let zIndexCounter = totalPages;

// 初期状態の設定
function updateButtons() {
    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage === totalPages;
}

pages.forEach((page, index) => {
    page.style.zIndex = totalPages - index;
});
updateButtons();

// 「次へ」ボタン
nextBtn.addEventListener('click', () => {
    if (currentPage < totalPages) {
        const pageToFlip = pages[currentPage];
        pageToFlip.classList.add('flipped');
        pageToFlip.style.zIndex = zIndexCounter++;
        currentPage++;
        updateButtons();
    }
});

// 「前へ」ボタン
prevBtn.addEventListener('click', () => {
    if (currentPage > 0) {
        currentPage--;
        const pageToFlip = pages[currentPage];
        pageToFlip.classList.remove('flipped');
        updateButtons();
    }
});