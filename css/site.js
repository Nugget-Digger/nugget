
/* ========================================
   01. 手機版導覽列
======================================== */

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuButton && nav) {

  menuButton.addEventListener('click', () => {

    const isOpen = nav.classList.toggle('open');

    menuButton.setAttribute('aria-expanded', String(isOpen));

  });

}


/* ========================================
   02. 非首頁隨機圖片廣告
======================================== */

document.addEventListener('DOMContentLoaded', function () {

  // 取得目前頁面的檔案名稱
  const currentPage = window.location.pathname
    .split('/')
    .pop()
    .toLowerCase();

  // 首頁不顯示廣告
  if (
    currentPage === '' ||
    currentPage === 'index.html'
  ) {
    return;
  }

  // 每次進入非首頁，有 50% 機率顯示廣告
  if (Math.random() > 0.5) {
    return;
  }

  // 廣告圖片清單
  const adImages = [
    'images/ad1.png',
    'images/ad2.png',
    'images/ad3.png',
    'images/ad4.png'
  ];

  // 隨機選擇一張圖片
  const randomIndex = Math.floor(
    Math.random() * adImages.length
  );

  const selectedAd = adImages[randomIndex];

  // 建立廣告背景
  const overlay = document.createElement('div');
  overlay.className = 'ad-overlay';

  // 建立廣告視窗
  overlay.innerHTML = `
    <div class="ad-popup" role="dialog" aria-modal="true" aria-labelledby="adTitle">

      <button class="ad-close" aria-label="關閉廣告">
        ×
      </button>

      <span class="ad-label">
        廣告示意
      </span>

      <div class="ad-banner">
        <img src="${selectedAd}" alt="廣告圖片">
      </div>

      <h2 id="adTitle">
        歡迎來到 AA 攻略站！
      </h2>

      <p>
        探索更多 Anime Adventures 攻略、
        角色推薦與最新遊戲資訊。
      </p>

      <span class="ad-hint">
        點擊右上角 × 即可關閉此視窗
      </span>

    </div>
  `;

  // 將廣告加入網頁
  document.body.appendChild(overlay);

  // 關閉廣告按鈕
  const closeButton = overlay.querySelector('.ad-close');

  function closeAd() {
    overlay.remove();
  }

  closeButton.addEventListener('click', closeAd);

  // 點擊背景關閉廣告
  overlay.addEventListener('click', function (event) {

    if (event.target === overlay) {
      closeAd();
    }

  });

  // 按 ESC 關閉廣告
  document.addEventListener('keydown', function (event) {

    if (event.key === 'Escape') {
      closeAd();
    }

  });

});

/* ========================================
   03. 更新資訊即時搜尋
======================================== */

document.addEventListener('DOMContentLoaded', function () {

  const searchInput = document.querySelector('#updateSearch');
  const updateCards = document.querySelectorAll('.update-card');
  const searchResult = document.querySelector('#searchResult');
  const updateList = document.querySelector('.update-list');

  // 如果目前頁面沒有搜尋欄，就不執行
  if (!searchInput || !updateList) {
    return;
  }

  // 建立沒有搜尋結果時的提示
  const emptyMessage = document.createElement('div');
  emptyMessage.className = 'update-empty';
  emptyMessage.textContent = '找不到相關更新資訊，請嘗試其他關鍵字。';

  updateList.after(emptyMessage);

  // 即時搜尋
  searchInput.addEventListener('input', function () {

    const keyword = searchInput.value
      .trim()
      .toLowerCase();

    let visibleCount = 0;

    updateCards.forEach(function (card) {

      const content = card.textContent.toLowerCase();

      const matched = content.includes(keyword);

      card.style.display = matched ? '' : 'none';

      if (matched) {
        visibleCount++;
      }

    });

    // 更新搜尋結果數量
    searchResult.textContent =
      `找到 ${visibleCount} 筆更新資訊`;

    // 顯示或隱藏無搜尋結果提示
    emptyMessage.style.display =
      visibleCount === 0 ? 'block' : 'none';

  });

  // 初始顯示全部更新資訊
  searchResult.textContent =
    `目前共有 ${updateCards.length} 筆更新資訊`;

});

/* ========================================
   04. 兌換碼一鍵複製
======================================== */

document.addEventListener('DOMContentLoaded', function () {

    const copyButtons = document.querySelectorAll('.copy-coupon');

    copyButtons.forEach(function (button) {

        button.addEventListener('click', async function () {

            const card = button.closest('.coupon-card');
            const code = card.querySelector('.coupon-code').textContent.trim();

            try {

                await navigator.clipboard.writeText(code);

                button.textContent = '已複製';
                button.disabled = true;

                setTimeout(function () {
                    button.textContent = '複製';
                    button.disabled = false;
                }, 1500);

            } catch (error) {

                button.textContent = '複製失敗';

                setTimeout(function () {
                    button.textContent = '複製';
                }, 1500);

            }

        });

    });

});

