/**
 * 看图说话 · 48 幅插图和检查点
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
        test: function (t) { return /\b(a|one|the) cat\b/.test(t); },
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
  },
  /* 第 5 张起是后来加的 44 幅。字段和上面相同，图片都在 img/。 */
  {
    img: "img/dog-under-table.jpg",
    alt: "一只狗躺在桌子下面",
    targets: ["under", "There is", "the"],
    refs: [
      "The dog is under the table.",
      "There is a dog under the table.",
      "A dog is under the table."
    ],
    checks: [
      { label: "is（单数）", test: function (t) { return /\bis\b/.test(t); }, bad: function (t) { return /\bare\b/.test(t) && !/\bis\b/.test(t); }, tip: "只有一只狗，用 is" },
      { label: "under the table", test: function (t) { return /\bunder the table\b/.test(t); }, bad: function (t) { return /\b(on|in|behind|near) the table\b/.test(t); }, tip: "狗在桌子下面，用 under" },
      { label: "the table", test: function (t) { return /\bthe table\b/.test(t); }, bad: function (t) { return /\bunder a table\b/.test(t); }, tip: "图里的桌子用 the table" }
    ]
  },
  {
    img: "img/two-apples-chair.jpg",
    alt: "椅子上的盘子里有两个苹果",
    targets: ["数量 two", "复数 -s", "There are"],
    refs: [
      "There are two apples on the chair.",
      "Two apples are on the chair.",
      "There are two apples on the plate.",
      "There are two red apples on the chair."
    ],
    checks: [
      { label: "are（复数）", test: function (t) { return /\bare\b/.test(t); }, bad: function (t) { return /\bis\b/.test(t) && !/\bare\b/.test(t); }, tip: "两个苹果是复数，用 are" },
      { label: "数量 two", test: function (t) { return /\btwo\b/.test(t); }, bad: function (t) { return false; }, tip: "数一数，有两个苹果" },
      { label: "复数 -s：apples", test: function (t) { return /\bapples\b/.test(t); }, bad: function (t) { return /\bapple\b/.test(t); }, tip: "two 后面名词要加 -s：two apples" }
    ]
  },
  {
    img: "img/five-pencils-desk.jpg",
    alt: "桌上有五支铅笔",
    targets: ["数量 five", "复数 -s", "There are"],
    refs: [
      "There are five pencils on the desk.",
      "Five pencils are on the desk.",
      "There are five pencils on the table.",
      "There are five yellow pencils on the desk."
    ],
    checks: [
      { label: "are（复数）", test: function (t) { return /\bare\b/.test(t); }, bad: function (t) { return /\bis\b/.test(t) && !/\bare\b/.test(t); }, tip: "五支铅笔是复数，用 are" },
      { label: "数量 five", test: function (t) { return /\bfive\b/.test(t); }, bad: function (t) { return false; }, tip: "数一数，有五支铅笔" },
      { label: "复数 -s：pencils", test: function (t) { return /\bpencils\b/.test(t); }, bad: function (t) { return /\bpencil\b/.test(t); }, tip: "five 后面名词要加 -s：five pencils" }
    ]
  },
  {
    img: "img/three-cups-table.jpg",
    alt: "桌上有三个杯子",
    targets: ["数量 three", "复数 -s", "There are"],
    refs: [
      "There are three cups on the table.",
      "Three cups are on the table.",
      "There are three blue cups on the table."
    ],
    checks: [
      { label: "are（复数）", test: function (t) { return /\bare\b/.test(t); }, bad: function (t) { return /\bis\b/.test(t) && !/\bare\b/.test(t); }, tip: "三个杯子是复数，用 are" },
      { label: "数量 three", test: function (t) { return /\bthree\b/.test(t); }, bad: function (t) { return false; }, tip: "数一数，有三个杯子" },
      { label: "复数 -s：cups", test: function (t) { return /\bcups\b/.test(t); }, bad: function (t) { return /\bcup\b/.test(t); }, tip: "three 后面名词要加 -s：three cups" },
      { label: "on the table", test: function (t) { return /\bon the (table|desk)\b/.test(t); }, bad: function (t) { return false; }, tip: "杯子在桌子上面，用 on" }
    ]
  },
  {
    img: "img/orange-on-table.jpg",
    alt: "桌上有一个橙子",
    targets: ["a / an", "There is", "on"],
    refs: [
      "There is an orange on the table.",
      "An orange is on the table.",
      "The orange is on the table."
    ],
    checks: [
      { label: "is（单数）", test: function (t) { return /\bis\b/.test(t); }, bad: function (t) { return /\bare\b/.test(t) && !/\bis\b/.test(t); }, tip: "只有一个橙子，用 is" },
      { label: "an orange", test: function (t) { return /\b(an|the) orange\b/.test(t); }, bad: function (t) { return /\ba orange\b|\boranges\b/.test(t); }, tip: "orange 以元音音素开头，用 an orange" }
    ]
  },
  {
    img: "img/this-book-that-book.jpg",
    alt: "近处桌上有一本大书，远处桌上有一本小书",
    targets: ["this / that", "big / small"],
    refs: [
      "This book is big. That book is small.",
      "This is a big book. That is a small book.",
      "This book is big and that book is small."
    ],
    checks: [
      { label: "this（近处）", test: function (t) { return /\bthis\b/.test(t); }, bad: function (t) { return false; }, tip: "近处的大书用 this" },
      { label: "that（远处）", test: function (t) { return /\bthat\b/.test(t); }, bad: function (t) { return false; }, tip: "远处的小书用 that" },
      { label: "big / small", test: function (t) { return /\bbig\b.*\bsmall\b/.test(t); }, bad: function (t) { return false; }, tip: "近处的书大（big），远处的书小（small）" }
    ]
  },
  {
    img: "img/girl-reading-book.jpg",
    alt: "一个女孩坐在扶手椅上看书",
    targets: ["he / she", "现在进行时"],
    refs: [
      "She is reading a book.",
      "She's reading a book.",
      "The girl is reading a book.",
      "She is reading."
    ],
    checks: [
      { label: "she（女）", test: function (t) { return /\b(she|girl)\b/.test(t); }, bad: function (t) { return /\b(he|they|boy)\b/.test(t); }, tip: "图里是一个女孩，用 she" },
      { label: "is + -ing", test: function (t) { return /\b(is|s) reading\b/.test(t); }, bad: function (t) { return (/\breads?\b/.test(t) && !/reading/.test(t)) || /\b(are|re) reading\b/.test(t); }, tip: "正在做的动作用 be + -ing：is reading" }
    ]
  },
  {
    img: "img/boy-typing.jpg",
    alt: "一个男孩坐在桌前打字",
    targets: ["he / she", "现在进行时"],
    refs: [
      "He is typing.",
      "He's typing.",
      "The boy is typing."
    ],
    checks: [
      { label: "he（男）", test: function (t) { return /\b(he|boy)\b/.test(t); }, bad: function (t) { return /\b(she|they|girl)\b/.test(t); }, tip: "图里是一个男孩，用 he" },
      { label: "is + -ing", test: function (t) { return /\b(is|s) typing\b/.test(t); }, bad: function (t) { return (/\btypes?\b/.test(t) && !/typing/.test(t)) || /\b(are|re) typing\b/.test(t); }, tip: "正在做的动作用 be + -ing：is typing" }
    ]
  },
  {
    img: "img/keyboard-operator.jpg",
    alt: "一位女士坐在电脑前打字",
    targets: ["职业", "he / she", "现在进行时"],
    refs: [
      "She is a keyboard operator.",
      "The keyboard operator is typing.",
      "She is typing.",
      "She's typing."
    ],
    checks: [
      { label: "she（女）", test: function (t) { return /\b(she|woman|operator)\b/.test(t); }, bad: function (t) { return /\b(he|they)\b/.test(t); }, tip: "图里是一位女士，用 she" },
      { label: "typing / keyboard operator", test: function (t) { return /\btyping\b|\bkeyboard operator\b/.test(t); }, bad: function (t) { return /\btypes\b/.test(t); }, tip: "她正在打字：is typing；她的职业是 keyboard operator" }
    ]
  },
  {
    img: "img/nurse.jpg",
    alt: "一位护士站着",
    targets: ["职业", "he / she", "a / an"],
    refs: [
      "She is a nurse.",
      "She's a nurse.",
      "The woman is a nurse."
    ],
    checks: [
      { label: "she（女）", test: function (t) { return /\b(she|woman)\b/.test(t); }, bad: function (t) { return /\b(he|they)\b/.test(t); }, tip: "图里是一位女士，用 she" },
      { label: "a nurse", test: function (t) { return /\b(a|the) nurse\b/.test(t); }, bad: function (t) { return false; }, tip: "职业前要加 a：a nurse" }
    ]
  },
  {
    img: "img/policeman.jpg",
    alt: "一位警察站着",
    targets: ["职业", "he / she", "a / an"],
    refs: [
      "He is a policeman.",
      "He's a policeman.",
      "The man is a policeman."
    ],
    checks: [
      { label: "he（男）", test: function (t) { return /\b(he|man)\b/.test(t); }, bad: function (t) { return /\b(she|they)\b/.test(t); }, tip: "图里是一位男士，用 he" },
      { label: "a policeman", test: function (t) { return /\b(a|the) policeman\b/.test(t); }, bad: function (t) { return false; }, tip: "职业前要加 a：a policeman" }
    ]
  },
  {
    img: "img/postman.jpg",
    alt: "一位邮递员拿着信件",
    targets: ["职业", "he / she", "a / an"],
    refs: [
      "He is a postman.",
      "He's a postman.",
      "The man is a postman."
    ],
    checks: [
      { label: "he（男）", test: function (t) { return /\b(he|man)\b/.test(t); }, bad: function (t) { return /\b(she|they)\b/.test(t); }, tip: "图里是一位男士，用 he" },
      { label: "a postman", test: function (t) { return /\b(a|the) postman\b/.test(t); }, bad: function (t) { return false; }, tip: "职业前要加 a：a postman" }
    ]
  },
  {
    img: "img/teacher-blackboard.jpg",
    alt: "一位老师站在黑板旁边",
    targets: ["职业", "he / she", "a / an"],
    refs: [
      "She is a teacher.",
      "She's a teacher.",
      "The woman is a teacher.",
      "She is a teacher and she is standing near the blackboard."
    ],
    checks: [
      { label: "she（女）", test: function (t) { return /\b(she|woman)\b/.test(t); }, bad: function (t) { return /\b(he|they)\b/.test(t); }, tip: "图里是一位女士，用 she" },
      { label: "a teacher", test: function (t) { return /\b(a|the) teacher\b/.test(t); }, bad: function (t) { return false; }, tip: "职业前要加 a：a teacher" }
    ]
  },
  {
    img: "img/mechanic-fixing-car.jpg",
    alt: "一位机械师在修汽车",
    targets: ["职业", "he / she", "a / an"],
    refs: [
      "He is a mechanic.",
      "He's a mechanic.",
      "The mechanic is working on the car."
    ],
    checks: [
      { label: "he（男）", test: function (t) { return /\b(he|man|mechanic)\b/.test(t); }, bad: function (t) { return /\b(she|they)\b/.test(t); }, tip: "图里是一位男士，用 he" },
      { label: "a mechanic", test: function (t) { return /\b(a|the) mechanic\b/.test(t); }, bad: function (t) { return false; }, tip: "职业前要加 a：a mechanic" }
    ]
  },
  {
    img: "img/hairdresser.jpg",
    alt: "一位理发师在给男孩剪头发",
    targets: ["职业", "he / she", "a / an"],
    refs: [
      "She is a hairdresser.",
      "She's a hairdresser.",
      "The hairdresser is cutting the boy's hair."
    ],
    checks: [
      { label: "she（女）", test: function (t) { return /\b(she|woman|hairdresser)\b/.test(t); }, bad: function (t) { return /\b(he|they)\b/.test(t); }, tip: "图里是一位女士，用 she" },
      { label: "a hairdresser", test: function (t) { return /\b(a|the) hairdresser\b/.test(t); }, bad: function (t) { return false; }, tip: "职业前要加 a：a hairdresser" }
    ]
  },
  {
    img: "img/air-hostess.jpg",
    alt: "一位空姐站在飞机客舱里",
    targets: ["职业", "he / she", "a / an"],
    refs: [
      "She is an air hostess.",
      "She's an air hostess.",
      "The woman is an air hostess."
    ],
    checks: [
      { label: "she（女）", test: function (t) { return /\b(she|woman)\b/.test(t); }, bad: function (t) { return /\b(he|they)\b/.test(t); }, tip: "图里是一位女士，用 she" },
      { label: "an air hostess", test: function (t) { return /\b(an|the) air hostess\b/.test(t); }, bad: function (t) { return /\ba air hostess\b/.test(t); }, tip: "职业前要加 an：an air hostess（元音音素开头用 an）" }
    ]
  },
  {
    img: "img/engineer.jpg",
    alt: "一位工程师戴着安全帽，拿着图纸",
    targets: ["职业", "he / she", "a / an"],
    refs: [
      "He is an engineer.",
      "He's an engineer.",
      "The man is an engineer."
    ],
    checks: [
      { label: "he（男）", test: function (t) { return /\b(he|man)\b/.test(t); }, bad: function (t) { return /\b(she|they)\b/.test(t); }, tip: "图里是一位男士，用 he" },
      { label: "an engineer", test: function (t) { return /\b(an|the) engineer\b/.test(t); }, bad: function (t) { return /\ba engineer\b/.test(t); }, tip: "职业前要加 an：an engineer（元音音素开头用 an）" }
    ]
  },
  {
    img: "img/girl-yellow-dress.jpg",
    alt: "一个女孩穿着黄色连衣裙",
    targets: ["衣服", "颜色", "he / she"],
    refs: [
      "She is wearing a yellow dress.",
      "She's wearing a yellow dress.",
      "The girl is wearing a yellow dress.",
      "Her dress is yellow."
    ],
    checks: [
      { label: "she / her（女）", test: function (t) { return /\b(she|her|girl)\b/.test(t); }, bad: function (t) { return /\b(he|his|they|boy)\b/.test(t); }, tip: "图里是一个女孩，用 she 或 her" },
      { label: "wearing", test: function (t) { return /\bwearing\b|\b(is|are) (yellow|blue|red|pink)\b/.test(t); }, bad: function (t) { return false; }, tip: "穿着用 is wearing" },
      { label: "yellow dress", test: function (t) { return /\byellow dress\b|\bdress is yellow\b/.test(t); }, bad: function (t) { return false; }, tip: "dress 是黄色的：yellow dress" }
    ]
  },
  {
    img: "img/man-blue-hat.jpg",
    alt: "一个男人戴着蓝色帽子",
    targets: ["衣服", "颜色", "he / she"],
    refs: [
      "He is wearing a blue hat.",
      "He's wearing a blue hat.",
      "His hat is blue.",
      "The man is wearing a blue hat."
    ],
    checks: [
      { label: "he / his（男）", test: function (t) { return /\b(he|his|man)\b/.test(t); }, bad: function (t) { return /\b(she|her|they)\b/.test(t); }, tip: "图里是一个男人，用 he 或 his" },
      { label: "wearing", test: function (t) { return /\bwearing\b|\b(is|are) (yellow|blue|red|pink)\b/.test(t); }, bad: function (t) { return false; }, tip: "穿着用 is wearing" },
      { label: "blue hat", test: function (t) { return /\bblue hat\b|\bhat is blue\b/.test(t); }, bad: function (t) { return false; }, tip: "hat 是蓝色的：blue hat" }
    ]
  },
  {
    img: "img/woman-red-coat.jpg",
    alt: "一位女士穿着红色外套",
    targets: ["衣服", "颜色", "he / she"],
    refs: [
      "She is wearing a red coat.",
      "She's wearing a red coat.",
      "Her coat is red.",
      "The woman is wearing a red coat."
    ],
    checks: [
      { label: "she / her（女）", test: function (t) { return /\b(she|her|woman)\b/.test(t); }, bad: function (t) { return /\b(he|his|they)\b/.test(t); }, tip: "图里是一位女士，用 she 或 her" },
      { label: "wearing", test: function (t) { return /\bwearing\b|\b(is|are) (yellow|blue|red|pink)\b/.test(t); }, bad: function (t) { return false; }, tip: "穿着用 is wearing" },
      { label: "red coat", test: function (t) { return /\bred coat\b|\bcoat is red\b/.test(t); }, bad: function (t) { return false; }, tip: "coat 是红色的：red coat" }
    ]
  },
  {
    img: "img/girl-pink-skirt.jpg",
    alt: "一个女孩穿着粉色短裙",
    targets: ["衣服", "颜色", "he / she"],
    refs: [
      "She is wearing a pink skirt.",
      "She's wearing a pink skirt.",
      "Her skirt is pink.",
      "The girl is wearing a pink skirt."
    ],
    checks: [
      { label: "she / her（女）", test: function (t) { return /\b(she|her|girl)\b/.test(t); }, bad: function (t) { return /\b(he|his|they|boy)\b/.test(t); }, tip: "图里是一个女孩，用 she 或 her" },
      { label: "wearing", test: function (t) { return /\bwearing\b|\b(is|are) (yellow|blue|red|pink)\b/.test(t); }, bad: function (t) { return false; }, tip: "穿着用 is wearing" },
      { label: "pink skirt", test: function (t) { return /\bpink skirt\b|\bskirt is pink\b/.test(t); }, bad: function (t) { return false; }, tip: "skirt 是粉色的：pink skirt" }
    ]
  },
  {
    img: "img/cat-in-box.jpg",
    alt: "一只猫坐在箱子里",
    targets: ["in", "There is", "the"],
    refs: [
      "The cat is in the box.",
      "There is a cat in the box.",
      "A cat is sitting in the box.",
      "The cat is sitting in the box."
    ],
    checks: [
      { label: "is（单数）", test: function (t) { return /\bis\b/.test(t); }, bad: function (t) { return /\bare\b/.test(t) && !/\bis\b/.test(t); }, tip: "只有一只猫，用 is" },
      { label: "in the box", test: function (t) { return /\bin the box\b/.test(t); }, bad: function (t) { return /\b(on|under|behind) the box\b/.test(t); }, tip: "猫在箱子里面，用 in" }
    ]
  },
  {
    img: "img/dog-behind-tree.jpg",
    alt: "一只狗站在树后面",
    targets: ["behind", "the"],
    refs: [
      "The dog is behind the tree.",
      "There is a dog behind the tree.",
      "A dog is standing behind the tree.",
      "The dog is standing behind the tree."
    ],
    checks: [
      { label: "is（单数）", test: function (t) { return /\bis\b/.test(t); }, bad: function (t) { return /\bare\b/.test(t) && !/\bis\b/.test(t); }, tip: "只有一只狗，用 is" },
      { label: "behind the tree", test: function (t) { return /\bbehind the tree\b/.test(t); }, bad: function (t) { return /\b(in front of|under|on) the tree\b/.test(t); }, tip: "狗在树后面，用 behind" }
    ]
  },
  {
    img: "img/ball-between-boxes.jpg",
    alt: "一个球在两个箱子中间",
    targets: ["between", "There is"],
    refs: [
      "The ball is between the boxes.",
      "There is a ball between the boxes.",
      "The ball is between two boxes.",
      "There is a red ball between two boxes."
    ],
    checks: [
      { label: "is（单数）", test: function (t) { return /\bis\b/.test(t); }, bad: function (t) { return /\bare\b/.test(t) && !/\bis\b/.test(t); }, tip: "只有一个球，用 is" },
      { label: "between", test: function (t) { return /\bbetween\b/.test(t); }, bad: function (t) { return false; }, tip: "球在两个箱子中间，用 between" },
      { label: "复数 -s：boxes", test: function (t) { return /\bboxes\b/.test(t); }, bad: function (t) { return /\bbox\b/.test(t); }, tip: "两个箱子：boxes" }
    ]
  },
  {
    img: "img/boy-in-front-of-car.jpg",
    alt: "一个男孩站在一辆红色汽车前面",
    targets: ["in front of", "he / she"],
    refs: [
      "The boy is standing in front of the car.",
      "He is standing in front of the car.",
      "The boy is in front of the car.",
      "He is in front of a red car."
    ],
    checks: [
      { label: "he（男）", test: function (t) { return /\b(he|boy)\b/.test(t); }, bad: function (t) { return /\b(she|they)\b/.test(t); }, tip: "图里是一个男孩，用 he" },
      { label: "in front of", test: function (t) { return /\bin front of\b/.test(t); }, bad: function (t) { return /\bbehind\b/.test(t); }, tip: "男孩在汽车前面，用 in front of" }
    ]
  },
  {
    img: "img/lamp-over-table.jpg",
    alt: "一盏灯挂在桌子上方",
    targets: ["over", "There is"],
    refs: [
      "The lamp is over the table.",
      "There is a lamp over the table.",
      "A lamp is over the table."
    ],
    checks: [
      { label: "is（单数）", test: function (t) { return /\bis\b/.test(t); }, bad: function (t) { return /\bare\b/.test(t) && !/\bis\b/.test(t); }, tip: "只有一盏灯，用 is" },
      { label: "over the table", test: function (t) { return /\bover the table\b/.test(t); }, bad: function (t) { return /\b(on|under) the table\b/.test(t); }, tip: "灯在桌子上方（没碰到桌子），用 over" }
    ]
  },
  {
    img: "img/dog-near-door.jpg",
    alt: "一只白色的狗坐在门旁边",
    targets: ["near", "There is"],
    refs: [
      "The dog is near the door.",
      "There is a dog near the door.",
      "A white dog is sitting near the door.",
      "The dog is sitting near the door."
    ],
    checks: [
      { label: "is（单数）", test: function (t) { return /\bis\b/.test(t); }, bad: function (t) { return /\bare\b/.test(t) && !/\bis\b/.test(t); }, tip: "只有一只狗，用 is" },
      { label: "near the door", test: function (t) { return /\bnear the door\b/.test(t); }, bad: function (t) { return false; }, tip: "狗在门旁边，用 near the door" }
    ]
  },
  {
    img: "img/woman-cooking.jpg",
    alt: "一位女士在做饭",
    targets: ["he / she", "现在进行时"],
    refs: [
      "She is cooking.",
      "She's cooking.",
      "The woman is cooking."
    ],
    checks: [
      { label: "she（女）", test: function (t) { return /\b(she|woman)\b/.test(t); }, bad: function (t) { return /\b(he|they)\b/.test(t); }, tip: "图里是一位女士，用 she" },
      { label: "is + -ing", test: function (t) { return /\b(is|s) cooking\b/.test(t); }, bad: function (t) { return (/\bcooks?\b/.test(t) && !/cooking/.test(t)) || /\b(are|re) cooking\b/.test(t); }, tip: "正在做的动作用 be + -ing：is cooking" }
    ]
  },
  {
    img: "img/boy-swimming.jpg",
    alt: "一个男孩在游泳",
    targets: ["he / she", "现在进行时"],
    refs: [
      "He is swimming.",
      "He's swimming.",
      "The boy is swimming.",
      "He is swimming in the water."
    ],
    checks: [
      { label: "he（男）", test: function (t) { return /\b(he|boy)\b/.test(t); }, bad: function (t) { return /\b(she|they)\b/.test(t); }, tip: "图里是一个男孩，用 he" },
      { label: "is + -ing", test: function (t) { return /\b(is|s) swimming\b/.test(t); }, bad: function (t) { return (/\bswims?\b/.test(t) && !/swimming/.test(t)) || /\b(are|re) swimming\b/.test(t); }, tip: "正在做的动作用 be + -ing：is swimming" }
    ]
  },
  {
    img: "img/girl-running.jpg",
    alt: "一个女孩在跑步",
    targets: ["he / she", "现在进行时"],
    refs: [
      "She is running.",
      "She's running.",
      "The girl is running."
    ],
    checks: [
      { label: "she（女）", test: function (t) { return /\b(she|girl)\b/.test(t); }, bad: function (t) { return /\b(he|they)\b/.test(t); }, tip: "图里是一个女孩，用 she" },
      { label: "is + -ing", test: function (t) { return /\b(is|s) running\b/.test(t); }, bad: function (t) { return (/\bruns?\b/.test(t) && !/running/.test(t)) || /\b(are|re) running\b/.test(t); }, tip: "正在做的动作用 be + -ing：is running" }
    ]
  },
  {
    img: "img/man-sleeping.jpg",
    alt: "一个男人躺在床上睡觉",
    targets: ["he / she", "现在进行时"],
    refs: [
      "He is sleeping.",
      "He's sleeping.",
      "The man is sleeping.",
      "He is sleeping in bed."
    ],
    checks: [
      { label: "he（男）", test: function (t) { return /\b(he|man)\b/.test(t); }, bad: function (t) { return /\b(she|they)\b/.test(t); }, tip: "图里是一个男人，用 he" },
      { label: "is + -ing", test: function (t) { return /\b(is|s) sleeping\b/.test(t); }, bad: function (t) { return (/\bsleeps?\b/.test(t) && !/sleeping/.test(t)) || /\b(are|re) sleeping\b/.test(t); }, tip: "正在做的动作用 be + -ing：is sleeping" }
    ]
  },
  {
    img: "img/two-girls-eating.jpg",
    alt: "两个女孩坐在桌前吃东西",
    targets: ["they", "现在进行时", "复数"],
    refs: [
      "They are eating.",
      "They're eating.",
      "The girls are eating.",
      "Two girls are eating.",
      "They are eating sandwiches."
    ],
    checks: [
      { label: "they（复数）", test: function (t) { return /\b(they|girls)\b/.test(t); }, bad: function (t) { return /\b(he|she)\b/.test(t); }, tip: "两个女孩，用 they" },
      { label: "are + -ing", test: function (t) { return /\b(are|re) eating\b/.test(t); }, bad: function (t) { return (/\beats?\b/.test(t) && !/eating/.test(t)) || /\b(is|s) eating\b/.test(t); }, tip: "复数主语用 are eating" }
    ]
  },
  {
    img: "img/woman-drinking-tea.jpg",
    alt: "一位女士坐在桌前喝茶",
    targets: ["he / she", "现在进行时"],
    refs: [
      "She is drinking tea.",
      "She's drinking tea.",
      "The woman is drinking tea.",
      "She is drinking."
    ],
    checks: [
      { label: "she（女）", test: function (t) { return /\b(she|woman)\b/.test(t); }, bad: function (t) { return /\b(he|they)\b/.test(t); }, tip: "图里是一位女士，用 she" },
      { label: "is + -ing", test: function (t) { return /\b(is|s) drinking\b/.test(t); }, bad: function (t) { return (/\bdrinks?\b/.test(t) && !/drinking/.test(t)) || /\b(are|re) drinking\b/.test(t); }, tip: "正在做的动作用 be + -ing：is drinking" }
    ]
  },
  {
    img: "img/man-walking.jpg",
    alt: "一个男人在走路",
    targets: ["he / she", "现在进行时"],
    refs: [
      "He is walking.",
      "He's walking.",
      "The man is walking."
    ],
    checks: [
      { label: "he（男）", test: function (t) { return /\b(he|man)\b/.test(t); }, bad: function (t) { return /\b(she|they)\b/.test(t); }, tip: "图里是一个男人，用 he" },
      { label: "is + -ing", test: function (t) { return /\b(is|s) walking\b/.test(t); }, bad: function (t) { return (/\bwalks?\b/.test(t) && !/walking/.test(t)) || /\b(are|re) walking\b/.test(t); }, tip: "正在做的动作用 be + -ing：is walking" }
    ]
  },
  {
    img: "img/people-waiting-bus.jpg",
    alt: "四个孩子站在公交站牌旁",
    targets: ["they", "现在进行时", "复数"],
    refs: [
      "They are waiting for the bus.",
      "They're waiting for the bus.",
      "The children are waiting for the bus.",
      "Four children are waiting for the bus."
    ],
    checks: [
      { label: "they（复数）", test: function (t) { return /\b(they|children|kids|people|boys)\b/.test(t); }, bad: function (t) { return /\b(he|she)\b/.test(t); }, tip: "图里有好几个孩子，用 they" },
      { label: "are + -ing", test: function (t) { return /\b(are|re) waiting\b/.test(t); }, bad: function (t) { return (/\bwaits?\b/.test(t) && !/waiting/.test(t)) || /\b(is|s) waiting\b/.test(t); }, tip: "复数主语用 are waiting" }
    ]
  },
  {
    img: "img/boy-cleaning-shoes.jpg",
    alt: "一个男孩坐在凳子上擦鞋",
    targets: ["he / she", "现在进行时"],
    refs: [
      "He is cleaning his shoes.",
      "He's cleaning his shoes.",
      "The boy is cleaning his shoes.",
      "He is cleaning shoes."
    ],
    checks: [
      { label: "he / his（男）", test: function (t) { return /\b(he|his|boy)\b/.test(t); }, bad: function (t) { return /\b(she|her|they)\b/.test(t); }, tip: "图里是一个男孩，用 he" },
      { label: "is + -ing", test: function (t) { return /\b(is|s) cleaning\b/.test(t); }, bad: function (t) { return (/\bcleans?\b/.test(t) && !/cleaning/.test(t)) || /\b(are|re) cleaning\b/.test(t); }, tip: "正在做的动作用 be + -ing：is cleaning" }
    ]
  },
  {
    img: "img/fat-man-thin-man.jpg",
    alt: "左边一个胖男人，右边一个瘦男人",
    targets: ["fat / thin"],
    refs: [
      "One man is fat and the other is thin.",
      "The fat man is on the left. The thin man is on the right.",
      "One man is fat. The other man is thin."
    ],
    checks: [
      { label: "fat", test: function (t) { return /\bfat\b/.test(t); }, bad: function (t) { return false; }, tip: "左边的男人很胖：fat" },
      { label: "thin", test: function (t) { return /\bthin\b/.test(t); }, bad: function (t) { return false; }, tip: "右边的男人很瘦：thin" }
    ]
  },
  {
    img: "img/tall-man-short-girl.jpg",
    alt: "一个高个子男人和一个矮个子女孩",
    targets: ["tall / short"],
    refs: [
      "The man is tall and the girl is short.",
      "He is tall and she is short.",
      "The man is tall. The girl is short."
    ],
    checks: [
      { label: "tall", test: function (t) { return /\btall\b/.test(t); }, bad: function (t) { return false; }, tip: "男人很高：tall" },
      { label: "short", test: function (t) { return /\bshort\b/.test(t); }, bad: function (t) { return false; }, tip: "女孩很矮：short" },
      { label: "man / girl（或 he / she）", test: function (t) { return /\b(man|he)\b.*\b(girl|she)\b/.test(t); }, bad: function (t) { return false; }, tip: "高的是男人（he），矮的是女孩（she）" }
    ]
  },
  {
    img: "img/old-man-young-boy.jpg",
    alt: "一位老人和一个小男孩",
    targets: ["old / young"],
    refs: [
      "The man is old and the boy is young.",
      "The man is old. The boy is young.",
      "One is old and the other is young."
    ],
    checks: [
      { label: "old", test: function (t) { return /\bold\b/.test(t); }, bad: function (t) { return false; }, tip: "老人：old" },
      { label: "young", test: function (t) { return /\byoung\b/.test(t); }, bad: function (t) { return false; }, tip: "小男孩：young" }
    ]
  },
  {
    img: "img/big-dog-small-dog.jpg",
    alt: "左边一只大狗，右边一只小狗",
    targets: ["big / small"],
    refs: [
      "One dog is big and the other is small.",
      "The big dog is on the left. The small dog is on the right.",
      "One dog is big. The other dog is small.",
      "This dog is big and that dog is small."
    ],
    checks: [
      { label: "big", test: function (t) { return /\bbig\b/.test(t); }, bad: function (t) { return false; }, tip: "左边的狗很大：big" },
      { label: "small", test: function (t) { return /\bsmall\b/.test(t); }, bad: function (t) { return false; }, tip: "右边的狗很小：small" }
    ]
  },
  {
    img: "img/dirty-shoes.jpg",
    alt: "一双沾满泥的脏鞋",
    targets: ["clean / dirty", "复数"],
    refs: [
      "The shoes are dirty.",
      "They are dirty.",
      "These shoes are dirty."
    ],
    checks: [
      { label: "are（复数）", test: function (t) { return /\bare\b/.test(t); }, bad: function (t) { return /\bis\b/.test(t) && !/\bare\b/.test(t); }, tip: "一双鞋是复数，用 are" },
      { label: "复数 -s：shoes", test: function (t) { return /\bshoes\b|\bthey\b|\bthese\b/.test(t); }, bad: function (t) { return /\bshoe\b/.test(t); }, tip: "一双鞋：shoes" },
      { label: "dirty", test: function (t) { return /\bdirty\b/.test(t); }, bad: function (t) { return /\bclean\b/.test(t); }, tip: "鞋很脏：dirty" }
    ]
  },
  {
    img: "img/open-window.jpg",
    alt: "一扇打开的窗户",
    targets: ["open / shut", "the"],
    refs: [
      "The window is open.",
      "It is open.",
      "It's open."
    ],
    checks: [
      { label: "is（单数）", test: function (t) { return /\bis\b/.test(t); }, bad: function (t) { return /\bare\b/.test(t) && !/\bis\b/.test(t); }, tip: "一扇窗户，用 is" },
      { label: "open", test: function (t) { return /\bopen\b/.test(t); }, bad: function (t) { return /\b(shut|closed)\b/.test(t); }, tip: "窗户是开着的：open" }
    ]
  },
  {
    img: "img/shut-door.jpg",
    alt: "一扇关着的门",
    targets: ["open / shut", "the"],
    refs: [
      "The door is shut.",
      "The door is closed.",
      "It is shut.",
      "It's shut."
    ],
    checks: [
      { label: "is（单数）", test: function (t) { return /\bis\b/.test(t); }, bad: function (t) { return /\bare\b/.test(t) && !/\bis\b/.test(t); }, tip: "一扇门，用 is" },
      { label: "shut / closed", test: function (t) { return /\b(shut|closed)\b/.test(t); }, bad: function (t) { return /\bopen\b/.test(t); }, tip: "门是关着的：shut" }
    ]
  },
  {
    img: "img/empty-glass-full-glass.jpg",
    alt: "左边一个空杯子，右边一个装满橙汁的杯子",
    targets: ["full / empty"],
    refs: [
      "One glass is empty and the other is full.",
      "The glass on the left is empty. The glass on the right is full.",
      "One glass is empty. The other glass is full."
    ],
    checks: [
      { label: "empty", test: function (t) { return /\bempty\b/.test(t); }, bad: function (t) { return false; }, tip: "左边的杯子是空的：empty" },
      { label: "full", test: function (t) { return /\bfull\b/.test(t); }, bad: function (t) { return false; }, tip: "右边的杯子是满的：full" }
    ]
  }
];
