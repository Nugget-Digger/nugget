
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
    }

    // 之後繼續新增，直到總共 20 題

];


// ========================================
// 題庫格式測試
// ========================================

console.log("題庫總數：", quizQuestions.length);

quizQuestions.forEach((item, index) => {

    console.log(`第 ${index + 1} 題：`, item.question);

    // 檢查選項是否為四個
    console.log(
        "選項數量：",
        item.options.length
    );

    // 檢查正確答案編號
    console.log(
        "正確答案：",
        item.options[item.answer]
    );

    // 檢查圖片
    if (item.image) {
        console.log("圖片路徑：", item.image);
    } else {
        console.log("沒有圖片");
    }

});

