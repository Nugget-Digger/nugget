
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

  // 同一個分頁工作階段只顯示一次
  if (sessionStorage.getItem('aaAdShown') === 'true') {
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
        ADVERTISEMENT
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

  // 記錄已顯示廣告
  sessionStorage.setItem('aaAdShown', 'true');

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
