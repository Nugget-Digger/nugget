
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
  if (currentPage === '' || currentPage === 'index.html') {
    return;
  }

  // 廣告出現機率（70%）
  if (Math.random() > 0.7) {
    return;
  }

  // ========================================
  // APEX 代打廣告：可自行修改以下內容
  // ========================================

  
const apexAd = {
  image: 'images/apex-ad.jpeg',

  title: 'APEX 排位代打｜站主賣藝！',

  description:
    '多季鑽石、三次大師經歷，最高接至鑽石！' +

    '\n\n【代打價格｜新台幣】' +
    '\n新手～黃金：每階 NT$100' +
    '\n黃金～白金：每階 NT$150' +
    '\n白金～鑽石：每階 NT$200' +

    '\n\n價格皆可詳談，依實際需求報價。' +

    '\n\n【服務特色】' +
    '\n全程直播，真人手打。' +

    '\n\n【付款方式】' +
    '\n銀行匯款／超商代碼／8591' +

    '\n\n【聯絡方式】' +
    '\nLINE ID：gt5433' +
    '\n有興趣歡迎私訊洽詢！' +

    '\n\n【風險提醒】' +
    '\n代打涉及 EA 帳號共享，可能違反 EA 相關規範。' +
    '\n若因此遭到帳號限制或封鎖，站主不負責，請自行評估風險。' +

    '\n\n站主賣藝，有興趣可以看看！',

  buttonText: '立即洽詢',

  link: ''
};


  // ========================================
  // AA 攻略站原本廣告
  // ========================================

  const aaAdImages = [
    'images/ad1.png',
    'images/ad2.png',
    'images/ad3.png',
    'images/ad4.png'
  ];

  const aaAd = {
    image: aaAdImages[
      Math.floor(Math.random() * aaAdImages.length)
    ],
    title: '歡迎來到 AA 攻略站！',
    description:
      '探索更多 Anime Adventures 攻略、角色推薦與最新遊戲資訊。',
    buttonText: '',
    link: ''
  };

  // ========================================
  // 隨機決定廣告類型
  // APEX 80% / AA 20%
  // ========================================

  const selectedAd = Math.random() < 0.6
    ? apexAd
    : aaAd;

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
        ${selectedAd === apexAd ? '服務廣告' : '廣告示意'}
      </span>

      <div class="ad-banner">
        <img src="${selectedAd.image}" alt="廣告圖片">
      </div>

      <h2 id="adTitle">
        ${selectedAd.title}
      </h2>

      <p style="white-space: pre-line;">
        ${selectedAd.description}
      </p>

      ${
        selectedAd.link
          ? `<a class="text-link" href="${selectedAd.link}" target="_blank" rel="noopener">${selectedAd.buttonText} ↗</a>`
          : ''
      }

      <span class="ad-hint">
        點擊右上角 × 即可關閉此視窗
      </span>

    </div>
  `;

  // 將廣告加入網頁
  document.body.appendChild(overlay);

  // 關閉廣告
  const closeButton = overlay.querySelector('.ad-close');

  function closeAd() {
    overlay.remove();
  }

  closeButton.addEventListener('click', closeAd);

  // 點擊背景關閉
  overlay.addEventListener('click', function (event) {
    if (event.target === overlay) {
      closeAd();
    }
  });

  // 按 ESC 關閉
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


/* ========================================
   05. 電腦版網站寬度切換
======================================== */

document.addEventListener('DOMContentLoaded', function () {

  // 手機版不建立按鈕
  if (window.innerWidth <= 760) {
    return;
  }

  // 讀取上次儲存的版面狀態
  const savedLayout = localStorage.getItem('aa-wide-layout');

  if (savedLayout === 'true') {
    document.documentElement.classList.add('wide-layout');
  }

  // 建立浮動按鈕
  const toggleButton = document.createElement('button');

  toggleButton.className = 'layout-width-toggle';
  toggleButton.type = 'button';

  // 更新按鈕文字與圖示
  function updateButton() {

    const isWide = document.documentElement.classList.contains('wide-layout');

    toggleButton.innerHTML = isWide
      ? '<span>⤢</span> 恢復版面'
      : '<span>⛶</span> 放寬版面';

    toggleButton.setAttribute(
      'aria-label',
      isWide ? '恢復原本版面寬度' : '放寬網站版面'
    );
  }

  updateButton();

  // 點擊切換
  toggleButton.addEventListener('click', function () {

    const isWide = document.documentElement.classList.toggle('wide-layout');

    localStorage.setItem('aa-wide-layout', String(isWide));

    updateButton();

  });

  // 加入頁面
  document.body.appendChild(toggleButton);

});


