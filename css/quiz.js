
/* ========================================
   AA 知識挑戰 - 題庫
======================================== */

// 所有題目都放在這裡
const quizQuestions = [

    {
        question: "這張圖片是什麼特質?",
        image: "images/Trait_Unique.png",

        options: [
            "Unique",
            "Reaper",
            "Divine",
            "Sniper"
        ],

        answer: 0,
        explanation: "這張圖片是Unique，中文圈通常稱呼皇冠。"
    },
{
        question: "這張圖片是什麼特質?",
        image: "images/Trait_Divine.png",

        options: [
            "Range",
            "Golden",
            "Divine",
            "Culling"
        ],

        answer: 2,
        explanation: "這張圖片是Divine，中文圈通常稱呼天使。"
    },
{
        question: "這張圖片是什麼特質?",
        image: "images/Trait_Golden.png",

        options: [
            "Culling",
            "Sniper",
            "Divine",
            "Golden"
        ],

        answer: 3,
        explanation: "這張圖片是Golden，中文圈通常稱呼黃金。"
    },
{
        question: "這張圖片是什麼特質?",
        image: "images/Trait_Celestial.png",

        options: [
            "Nimble",
            "Reaper",
            "Culling",
            "Celestial"
        ],

        answer: 3,
        explanation: "這張圖片是Celestial，中文圈通常稱呼月亮。"
    },
{
        question: "這張圖片是什麼特質?",
        image: "images/Trait_Reaper.png",

        options: [
            "Unique",
            "Reaper",
            "Divine",
            "Superior"
        ],

        answer: 1,
        explanation: "這張圖片是Reaper，中文圈通常稱呼死神。"
    },
   {
        question: "這張圖片是什麼特質?",
        image: "images/Trait_Sniper.png",

        options: [
            "Nimble",
            "Reaper",
            "Godspeed",
            "Sniper"
        ],

        answer: 3,
        explanation: "這張圖片是Sniper，中文圈通常稱呼狙擊。"
    },

   {
        question: "這張圖片是什麼特質?",
        image: "images/Trait_Godspeed.png",

        options: [
            "Godspeed",
            "Celestial",
            "Adept",
            "Sniper"
        ],

        answer: 0,
        explanation: "這張圖片是Godspeed，中文圈通常稱呼閃電。"
    },

   {
        question: "關於這張圖片的卡池敘述何者正確?",
        image: "images/summon normal.png",

        options: [
            "抽取這卡池的寶石可以在關卡內獲得",
            "這卡池可以透過指南針自主選擇角色",
            "這卡池的寶石需要透過兌換獲得",
            "以上皆非"
        ],

        answer: 2,
        explanation: "圖片上都有顯示兌換寶石了，能選錯也是神了。"
    },
{
        question: "關於這張圖片的卡池敘述何者正確?",
        image: "images/summon special.png",

        options: [
            "這卡池保底是500抽",
            "這卡池可以透過指南針自主選擇角色",
            "這卡池不會抽到Mythic以外的角色",
            "以上皆是"
        ],

        answer: 1,
        explanation: "卡池保底是400抽，這個卡池全部稀有度的角色都有可能抽到。"
    },
   {
        question: "這張圖片上的人他在做什麼?",
        image: "images/hosting.png",

        options: [
            "揪團打關卡，尋找躺分位",
            "揪團打關卡，尋找輸出位跟輔助位",
            "他在找男朋友",
            "揪團打關卡，尋找有皇冠角色的玩家"
        ],

        answer: 1,
        explanation: "他在尋找輸出跟輔助位，皇冠圖案只是拿來當裝飾。"
    },
    {
        question: "我要在哪裡可以抽取角色?",
        image: "",

        options: [
            "Play",
            "Raid",
            "Challenges",
            "Summon"
        ],

        answer: 3,
        explanation: "Summon是召喚的意思，學好英文也很重要。"
    },
{
        question: "我第一次加入遊戲，應該先遊玩哪個模式?",
        image: "",

        options: [
            "Story",
            "Raid",
            "Tournament",
            "Legend Stage"
        ],

        answer: 0,
        explanation: "應該先推主線關卡，後面才能解鎖其他模式。"
    },
{
        question: "Special卡池的保底是多少抽?",
        image: "",

        options: [
            "300",
            "500",
            "100",
            "以上皆非"
        ],

        answer: 3,
        explanation: "答案是400抽，也就是需要20,000寶石(VIP 16,000)"
    },
{
        question: "以下角色誰可以負責賺錢?",
        image: "",

        options: [
            "Iceclaw (葛力姆喬)",
            "Snow Reaper (露琪亞)",
            "Elf Mage (芙莉蓮)",
            "Bulby (布馬)"
        ],

        answer: 3,
        explanation: "上面三隻全是輸出角，按照動漫來看布馬是唯一沒有戰鬥能力的，能選錯也是神了。"
    },
{
        question: "以下角色誰可以提供全隊物理Buff?",
        image: "",

        options: [
            "Commander (艾爾文)",
            "Carrot (悟空)",
            "Elf Mage (芙莉蓮)",
            "Bulby (布馬)"
        ],

        answer: 0,
        explanation: "只有艾爾文可以上物理Buff，悟空跟芙莉蓮都是輸出角，布馬是錢塔。"
    },
{
        question: "在絕大部分的關卡，最適合輸出角的特質是什麼?",
        image: "",

        options: [
            "Unique",
            "Golden",
            "Celestial",
            "Godspeed"
        ],

        answer: 0,
        explanation: "Unique(皇冠)可以使一隻角色的輸出能力平均提升344.4%，是大多數關卡最適合輸出角的特質。"
    },
{
        question: "在絕大部分的關卡，最適合錢塔的特質是什麼?",
        image: "",

        options: [
            "Divine",
            "Golden",
            "Celestial",
            "Adept"
        ],

        answer: 1,
        explanation: "Golden(黃金)可以使一隻角色的賺錢能力提升20%，是最適合錢塔的特質。"
    },
{
        question: "我們要給一隻角色獲得特質，需要使用什麼作為媒介?",
        image: "",

        options: [
            "Star Remnants",
            "Gem",
            "Divine Wish",
            "Stats Cube"
        ],

        answer: 0,
        explanation: "Star Remnants以及Reroll Tokens都可以給角色洗特質。"
    },
{
        question: "如何獲得更好的角色?",
        image: "",

        options: [
            "觀看修空空的影片",
            "查看本站的角色排行榜",
            "擁有超恐怖的運氣",
            "以上皆是"
        ],

        answer: 3,
        explanation: "修空空牛炸了。"
    },
{
        question: "當我們碰到打不過的關卡，可以採取以下哪個措施?",
        image: "",

        options: [
            "撥打110",
            "使用遊戲的尋找組隊功能",
            "向關卡BOSS求情",
            "登出人生"
        ],

        answer: 1,
        explanation: "遊戲有內建的尋找組隊功能，大家可以多加利用，不要輕易放棄！"
    },


    // 之後繼續新增，直到總共 20 題

];

// ========================================
// AA 知識挑戰 - 答題系統
// ========================================

// 遊戲狀態
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let hasAnswered = false;

// 取得 HTML 元素
const progressText = document.getElementById("quiz-progress");
const scoreText = document.getElementById("quiz-score");
const bestScoreText = document.getElementById("quiz-best-score");

// 讀取歷史最高分
let bestScore = Number(localStorage.getItem("aaQuizBestScore")) || 0;

// 顯示歷史最高分
bestScoreText.textContent = `${bestScore} 分`;

const progressFill = document.getElementById("quiz-progress-fill");

const questionNumber = document.getElementById("question-number");
const questionTitle = document.getElementById("question-title");

const imageArea = document.getElementById("quiz-image-area");
const questionImage = document.getElementById("question-image");

const optionsArea = document.getElementById("quiz-options");
const feedbackArea = document.getElementById("quiz-feedback");

const startButton = document.getElementById("quiz-start");
const nextButton = document.getElementById("quiz-next");


// ========================================
// 隨機抽取題目
// ========================================

function shuffleQuestions(questions) {

    const shuffled = [...questions];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];

    }

    return shuffled;
}


// ========================================
// 開始遊戲
// ========================================

function startQuiz() {

    if (quizQuestions.length === 0) {
        alert("目前沒有題目！");
        return;
    }

    // 隨機抽題，最多抽取 10 題
    currentQuestions = shuffleQuestions(quizQuestions).slice(0, 10);

    currentQuestionIndex = 0;
    score = 0;
    hasAnswered = false;

    scoreText.textContent = "0 分";

    startButton.hidden = true;
    nextButton.hidden = true;

    showQuestion();

}


// ========================================
// 顯示題目
// ========================================

function showQuestion() {

    // 顯示選項區域
    optionsArea.hidden = false;
    const question = currentQuestions[currentQuestionIndex];

    hasAnswered = false;

    // 更新題目進度
    questionNumber.textContent =
        `第 ${currentQuestionIndex + 1} 題`;

    progressText.textContent =
        `${currentQuestionIndex + 1} / ${currentQuestions.length}`;

    progressFill.style.width =
        `${((currentQuestionIndex + 1) / currentQuestions.length) * 100}%`;

    // 顯示題目
    questionTitle.textContent = question.question;

    // 顯示圖片或隱藏圖片區域
    if (question.image) {

        imageArea.hidden = false;
        questionImage.src = question.image;

        questionImage.onerror = function () {
            imageArea.hidden = true;
        };

    } else {

        imageArea.hidden = true;
        questionImage.src = "";

    }

    // 清除上一題的回饋
    feedbackArea.hidden = true;
    feedbackArea.className = "quiz-feedback";
    feedbackArea.textContent = "";

    // 顯示四個選項
    optionsArea.innerHTML = "";

    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "quiz-option";

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${option}`;

        button.addEventListener("click", function () {
            checkAnswer(index);
        });

        optionsArea.appendChild(button);

    });

    nextButton.hidden = true;

}


// ========================================
// 判斷答案
// ========================================

function checkAnswer(selectedIndex) {

    if (hasAnswered) return;

    hasAnswered = true;

    const question = currentQuestions[currentQuestionIndex];

    const buttons = optionsArea.querySelectorAll(".quiz-option");

    // 停用所有選項，避免重複作答
    buttons.forEach(button => {
        button.disabled = true;
    });

    // 標示正確答案
    buttons[question.answer].classList.add("correct");

    // 判斷是否答對
    if (selectedIndex === question.answer) {

        score += 10;

        scoreText.textContent = `${score} 分`;

        feedbackArea.className = "quiz-feedback correct";

        feedbackArea.textContent =
            `答對了！+10 分。${question.explanation || ""}`;

    } else {

        buttons[selectedIndex].classList.add("wrong");

        feedbackArea.className = "quiz-feedback wrong";

        feedbackArea.textContent =
            `答錯了！正確答案是：${question.options[question.answer]}。${question.explanation || ""}`;

    }

    feedbackArea.hidden = false;

    // 最後一題顯示完成按鈕
    nextButton.textContent =
        currentQuestionIndex === currentQuestions.length - 1
            ? "查看成績"
            : "下一題";

    nextButton.hidden = false;

}


// ========================================
// 下一題
// ========================================

function nextQuestion() {

    currentQuestionIndex++;

    if (currentQuestionIndex < currentQuestions.length) {

        showQuestion();

    } else {

        showResult();

    }

}


// ========================================
// 顯示最終成績
// ========================================


function showResult() {

    // 如果本次分數超過歷史紀錄，就更新最高分
    if (score > bestScore) {

        bestScore = score;

        localStorage.setItem("aaQuizBestScore", bestScore);

    }

    // 更新歷史最高分顯示
    bestScoreText.textContent = `${bestScore} 分`;

    // 顯示完成畫面
    questionNumber.textContent = "挑戰完成！";

    questionTitle.textContent =
        `你總共獲得 ${score} 分！`;

    imageArea.hidden = true;

    optionsArea.innerHTML = "";

    feedbackArea.hidden = false;
    feedbackArea.className = "quiz-feedback correct";

    feedbackArea.textContent =
        `本次答對 ${score / 10} 題，共 ${currentQuestions.length} 題。歷史最高分：${bestScore} 分。`;

    progressText.textContent =
        `${currentQuestions.length} / ${currentQuestions.length}`;

    progressFill.style.width = "100%";

    nextButton.hidden = true;

    startButton.textContent = "再挑戰一次";
    startButton.hidden = false;

}



// ========================================
// 按鈕事件
// ========================================

startButton.addEventListener("click", startQuiz);

nextButton.addEventListener("click", nextQuestion);


