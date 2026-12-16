/**
 * 看图说话 · 四幅插图和检查点
 *
 * 每一项：
 *   img      相对路径，图片放在 img/ 目录
 *   alt      给屏幕阅读器用的简短说明
 *   targets  本幅要练的点，显示成小标签
 *   refs     参考答案。写法不同但意思对，学生可以自己判「对」
 *   checks   自动检查点。test 返回 true 算通过；bad 返回 true 时标红并给出 tip
 *            两个函数收到的都是已经规范化的英文（小写、缩写展开）
 *
 * 追加一幅图：把图片放进 img/，再在 NCE_PICTURES 末尾加一项。
 * 检查点只看有没有关键结构，不要求整句和参考答案一模一样。
 */

window.NCE_PICTURES = [
  {
    img: "img/cat-chair.jpg",
    alt: "一只猫坐在椅子上",
    targets: ["单复数", "a / the", "There is"],
    refs: [
      "There is a cat on the chair.",
      "There is one cat on the chair.",
      "The cat is on the chair.",
      "The cat is sitting on the chair.",
      "A cat is on the chair.",
      "A cat is sitting on the chair."
    ],
    checks: [
      {
        label: "There is（单数）",
        test: function (t) { return /\bthere is\b/.test(t) || /\bis\b/.test(t); },
        bad: function (t) { return /\bthere are\b/.test(t) || /\bare\b/.test(t); },
        tip: "只有一只猫，用 is"
      },
      {
        label: "a cat",
        test: function (t) { return /\ba cat\b/.test(t) || /\bthe cat\b/.test(t); },
        bad: function (t) { return /\bcats\b/.test(t); },
        tip: "第一次提到用 a cat"
      },
      {
        label: "on the chair",
        test: function (t) { return /\bon the chair\b/.test(t); },
        bad: function (t) { return /\bon (a )?chair\b/.test(t) && !/\bon the chair\b/.test(t); },
        tip: "说的是图里那把椅子，用 the chair"
      }
    ]
  },
  {
    img: "img/three-books.jpg",
    alt: "桌上有三本书",
    targets: ["单复数", "is / are", "复数 -s", "There are"],
    refs: [
      "There are three books on the table.",
      "Three books are on the table."
    ],
    checks: [
      {
        label: "There are（复数）",
        test: function (t) { return /\bthere are\b/.test(t) || /\bare\b/.test(t); },
        bad: function (t) { return /\bthere is\b/.test(t) || (/\bis\b/.test(t) && !/\bare\b/.test(t)); },
        tip: "三本书是复数，用 are，不用 is"
      },
      {
        label: "复数 -s：books",
        test: function (t) { return /\bbooks\b/.test(t); },
        bad: function (t) { return /\bbook\b/.test(t); },
        tip: "three 后面名词要加 -s：three books"
      },
      {
        label: "数量 three",
        test: function (t) { return /\bthree\b/.test(t); },
        bad: function () { return false; },
        tip: "数一数，桌上有三本书"
      },
      {
        label: "on the table",
        test: function (t) { return /\bon the table\b/.test(t); },
        bad: function (t) { return /\bon (a )?table\b/.test(t) && !/\bon the table\b/.test(t); },
        tip: "图里的桌子用 the table"
      }
    ]
  },
  {
    img: "img/woman-sweeping.jpg",
    alt: "一位女士在扫地",
    targets: ["he / she", "现在进行时", "the"],
    refs: [
      "She is sweeping the floor.",
      "She's sweeping the floor.",
      "The woman is sweeping the floor.",
      "A woman is sweeping the floor."
    ],
    checks: [
      {
        label: "she（女）",
        test: function (t) { return /\b(she|woman)\b/.test(t); },
        bad: function (t) { return /\b(he|they)\b/.test(t); },
        tip: "图里是一位女士，用 she"
      },
      {
        label: "is + -ing",
        test: function (t) { return /\b(is|s) sweeping\b/.test(t) || /she'?s sweeping/.test(t); },
        bad: function (t) { return /\bsweep(s)?\b/.test(t) && !/sweeping/.test(t); },
        tip: "正在做的动作用 be + -ing：is sweeping"
      },
      {
        label: "the floor",
        test: function (t) { return /\bthe floor\b/.test(t); },
        bad: function (t) { return /\bfloor\b/.test(t) && !/\bthe floor\b/.test(t); },
        tip: "扫地的地面用 the floor"
      }
    ]
  },
  {
    img: "img/two-boys.jpg",
    alt: "两个男孩穿着红衬衫",
    targets: ["they / their", "is / are", "复数 -s", "颜色"],
    refs: [
      "They are wearing red shirts.",
      "Their shirts are red.",
      "Two boys are wearing red shirts.",
      "The boys are wearing red shirts.",
      "The two boys are wearing red shirts."
    ],
    checks: [
      {
        label: "they / their（复数）",
        test: function (t) { return /\b(they|their|boys)\b/.test(t); },
        bad: function (t) { return /\b(he|she|his|her)\b/.test(t); },
        tip: "两个男孩，用 they 或 their"
      },
      {
        label: "are（复数）",
        test: function (t) { return /\b(are|re)\b/.test(t); },
        bad: function (t) { return /\bis\b/.test(t) && !/\bare\b/.test(t); },
        tip: "复数主语用 are"
      },
      {
        label: "复数 -s：shirts / boys",
        test: function (t) { return /\b(shirts|boys)\b/.test(t); },
        bad: function (t) { return /\b(shirt|boy)\b/.test(t); },
        tip: "两件衬衫：shirts"
      },
      {
        label: "颜色 red",
        test: function (t) { return /\bred\b/.test(t); },
        bad: function () { return false; },
        tip: "别忘了颜色 red"
      }
    ]
  }
];
