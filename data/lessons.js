/**
 * 课文句型与语法 · 新概念英语第一册 第 1–40 课
 * 
 * NCE_PAIRS：两课一组。单数课是课文，双数课是配套练习。
 *   lessons  课号，例如 "1–2"
 *   titles   两课标题，中间用换行 \n 分开，英文在前、中文在后
 *   patterns 句型。推荐写成「框架 — 例句」，例句会带朗读按钮
 *   grammar  这一组的语法点，一句话
 * 
 * NCE_GRAMMAR：语法专题。
 *   topic    标题
 *   points   [小标题, 说明] 的列表
 *   mistakes 常见错误，每条一个字符串
 * 
 * 追加第 37 课以后：在 NCE_PAIRS 数组末尾加一项即可，例如
 *   { lessons: "37–38", titles: "...\n...", patterns: ["..."], grammar: "..." }
 * 如果出现新的语法点，再往 NCE_GRAMMAR 末尾加一项。
 */

window.NCE_PAIRS = [
  {
    "lessons": "1–2",
    "titles": "Excuse me! 对不起！\nIs this your…? 这是你的……吗？",
    "patterns": [
      "Is this your…? — Is this your handbag?",
      "Yes, it is."
    ],
    "grammar": "一般疑问句：be 动词提到句首；简略回答 Yes, it is."
  },
  {
    "lessons": "3–4",
    "titles": "Sorry, sir. 对不起，先生。\nIs this your…? 这是你的……吗？",
    "patterns": [
      "… please. — My coat and my umbrella, please.",
      "This is not my… — This is not my umbrella.",
      "No, it isn't."
    ],
    "grammar": "否定句（be + not）；Here is… / Here's…"
  },
  {
    "lessons": "5–6",
    "titles": "Nice to meet you. 很高兴见到你。\nWhat make is it? 它是什么牌子的？",
    "patterns": [
      "This is… — This is Miss Sophie Dupont.",
      "Are you a…? — Are you a new student?",
      "What make is it?"
    ],
    "grammar": "介绍他人 This is…；a/an；国籍；What make…?"
  },
  {
    "lessons": "7–8",
    "titles": "Are you a teacher? 你是教师吗？\nWhat's your job? 你是做什么工作的？",
    "patterns": [
      "What nationality are you? — I'm Italian.",
      "What's your job? — I'm a keyboard operator.",
      "No, I'm not."
    ],
    "grammar": "特殊疑问句 What…?；I am / you are"
  },
  {
    "lessons": "9–10",
    "titles": "How are you today? 你今天好吗？\nLook at… 看……",
    "patterns": [
      "How are you today? — I'm very well, thank you.",
      "How's Emma? — She's very well, too."
    ],
    "grammar": "问候与应答；He's / She's 缩写；Look at…"
  },
  {
    "lessons": "11–12",
    "titles": "Is this your shirt? 这是你的衬衫吗？\nWhose is this…? 这……是谁的？",
    "patterns": [
      "Whose… is that? — Whose shirt is that?",
      "名词所有格 — My shirt's blue. / Is this shirt Tim's?",
      "Whose is this…? — This is my/your/his/her…"
    ],
    "grammar": "whose；名词所有格 's；my/your/his/her"
  },
  {
    "lessons": "13–14",
    "titles": "A new dress 一件新连衣裙\nWhat colour is your…? 你的……是什么颜色的？",
    "patterns": [
      "What colour's your…? — What colour's your new dress?",
      "形容词 + 名词 — a new dress / a nice dress",
      "Come upstairs and see it."
    ],
    "grammar": "What colour…?；形容词放在名词前"
  },
  {
    "lessons": "15–16",
    "titles": "Your passports, please. 请出示你们的护照。\nAre you…? 你们是……吗？",
    "patterns": [
      "Are these your…? — Are these your cases?",
      "What colour are your…? — What colour are your cases?",
      "Here they are."
    ],
    "grammar": "名词复数；these/those；we/they are；aren't"
  },
  {
    "lessons": "17–18",
    "titles": "How do you do? 你好！\nWhat are their jobs? 他们是做什么工作的？",
    "patterns": [
      "What are their jobs? — They're keyboard operators.",
      "Who is this…? — Who is this young man?",
      "How do you do?"
    ],
    "grammar": "复数特殊疑问句；their；Who…?"
  },
  {
    "lessons": "19–20",
    "titles": "Tired and thirsty 又累又渴\nLook at them! 看看他/它们！",
    "patterns": [
      "What's the matter? — What's the matter, children?",
      "形容词 and 形容词 — We're tired and thirsty.",
      "There's an… — Look! There's an ice cream man."
    ],
    "grammar": "What's the matter?；There is 初次出现；宾格 them"
  },
  {
    "lessons": "21–22",
    "titles": "Which book? 哪一本书？\nGive me/him/her/us/them a… 给我/他/她/我们/他们一……",
    "patterns": [
      "Give me a… please. — Give me a book please, Jane.",
      "Which…? — Which book?",
      "the + 形容词 + one — The red one."
    ],
    "grammar": "祈使句 Give me…；which；one 代替名词"
  },
  {
    "lessons": "23–24",
    "titles": "Which glasses? 哪几只杯子？\nGive me/him/her/us/them some… 给我/他/她/我们/他们一些……",
    "patterns": [
      "Give me some… — Give me some glasses please, Jane.",
      "the ones + 介词短语 — The ones on the shelf."
    ],
    "grammar": "some + 复数名词；ones；介词 on"
  },
  {
    "lessons": "25–26",
    "titles": "Mrs. Smith's kitchen 史密斯太太的厨房\nWhere is it? 它在哪里？",
    "patterns": [
      "There is a… in/on… — There is a refrigerator in the kitchen.",
      "in the middle of… — There is a table in the middle of the kitchen.",
      "Where is it?"
    ],
    "grammar": "There is + 单数；方位介词；Where is…?"
  },
  {
    "lessons": "27–28",
    "titles": "Mrs. Smith's living room 史密斯太太的客厅\nWhere are they? 它们在哪里？",
    "patterns": [
      "There are some… — There are some magazines on the television.",
      "near… — The television is near the window.",
      "Where are they?"
    ],
    "grammar": "There are + 复数；near / on the wall"
  },
  {
    "lessons": "29–30",
    "titles": "Come in, Amy. 进来，艾米。\nWhat must I do? 我应该做什么？",
    "patterns": [
      "动词原形… — Shut the door, please.",
      "… and … — Open the window and air the room.",
      "What must I do?"
    ],
    "grammar": "祈使句；must"
  },
  {
    "lessons": "31–32",
    "titles": "Where's Sally? 萨莉在哪里？\nWhat's he/she/it doing? 他/她/它正在做什么？",
    "patterns": [
      "What's she doing? — She's sitting under the tree.",
      "He's climbing the tree.",
      "What about…? — What about the dog?"
    ],
    "grammar": "现在进行时 be + doing（单数）"
  },
  {
    "lessons": "33–34",
    "titles": "A fine day 晴天\nWhat are they doing? 他们在做什么？",
    "patterns": [
      "They are…ing — They are walking over the bridge.",
      "It is a fine day today.",
      "What are they doing?"
    ],
    "grammar": "现在进行时（复数）；over / under"
  },
  {
    "lessons": "35–36",
    "titles": "Our village 我们的村庄\nWhere…? ……在哪里？",
    "patterns": [
      "a photograph of… — This is a photograph of our village.",
      "between… — It is between two hills.",
      "He is swimming across the river."
    ],
    "grammar": "of 所有格；综合复习 Where…?、There be、现在进行时"
  },
  {
    "lessons": "37–38",
    "titles": "Making a bookcase 做书架\nWhat are you going to do? What are you doing now? 你准备做什么？你现在正在做什么？",
    "patterns": [
      "be going to — I'm going to paint the bookcase.",
      "What are you going to do? — I'm going to do my homework.",
      "What colour are you going to paint it? — I'm going to paint it pink.",
      "What are you doing now? — I'm making a bookcase."
    ],
    "grammar": "一般将来：am/is/are + going to + 动词原形，表示打算或准备做的事"
  },
  {
    "lessons": "39–40",
    "titles": "Don't drop it! 别摔了！\nWhat are you going to do? 你准备做什么？",
    "patterns": [
      "Don't… — Don't drop the vase.",
      "Give it to me. / Show it to her.",
      "in front of — The vase is in front of the window.",
      "What are you going to do with…? — I'm going to put it on the shelf."
    ],
    "grammar": "否定祈使句 Don't + 动词原形；代词作直接宾语时用 Give it to me"
  }
];

window.NCE_GRAMMAR = [
  {
    "topic": "be 动词与疑问句（L1–10）",
    "points": [
      [
        "形式",
        "I am · he/she/it is · you/we/they are"
      ],
      [
        "一般疑问句",
        "be 提到主语前：This is your handbag. → Is this your handbag?"
      ],
      [
        "简略回答",
        "Yes, it is. / No, it isn't. 肯定回答不用缩写（不说 Yes, it's.）"
      ],
      [
        "否定句",
        "be + not：This is not my umbrella. / They aren't Danish."
      ],
      [
        "特殊疑问句",
        "疑问词 + be + 主语：What nationality are you? / What's your job?"
      ]
    ],
    "mistakes": [
      "漏掉 be 动词：✗ She very well. → ✓ She's very well.",
      "疑问句忘了倒装：✗ This is your shirt? → ✓ Is this your shirt?"
    ]
  },
  {
    "topic": "this / that / these / those（L1, L11, L15, L19, L23）",
    "points": [
      [
        "近处",
        "this 这个（单数）· these 这些（复数）"
      ],
      [
        "远处",
        "that 那个（单数）· those 那些（复数）"
      ],
      [
        "搭配",
        "this/that + is；these/those + are：This shirt is clean. / These shirts are dirty."
      ],
      [
        "发音",
        "this /ðɪs/ 短音，结尾清音 s；these /ðiːz/ 长音 ee，结尾浊音 z（声带振动）"
      ]
    ],
    "mistakes": [
      "✗ These is my books. → ✓ These are my books.",
      "✗ This clothes → ✓ These clothes（clothes 是复数）"
    ]
  },
  {
    "topic": "a / an（L5, L7, L19, L25）",
    "points": [
      [
        "a",
        "辅音音素开头：a teacher, a new student, a keyboard operator"
      ],
      [
        "an",
        "元音音素开头：an ice cream man, an electric cooker, an aeroplane"
      ],
      [
        "看读音不看字母",
        "a uniform（u 读 /j/）；an hour（h 不发音）"
      ]
    ],
    "mistakes": [
      "✗ a ice cream → ✓ an ice cream",
      "职业、身份前要加 a/an：✗ I'm teacher. → ✓ I'm a teacher."
    ]
  },
  {
    "topic": "名词复数（L15–18, L23）",
    "points": [
      [
        "一般加 -s",
        "passport → passports, case → cases, job → jobs"
      ],
      [
        "s, x, ch, sh 结尾加 -es",
        "glass → glasses, box → boxes"
      ],
      [
        "不规则",
        "child → children, man → men, woman → women, knife → knives"
      ],
      [
        "总是复数",
        "clothes, trousers, glasses（眼镜）"
      ]
    ],
    "mistakes": [
      "复数主语用 are：✗ These ice creams is nice. → ✓ These ice creams are nice."
    ]
  },
  {
    "topic": "所有格：'s 与 my/your/his/her（L3, L11–12, L17, L35）",
    "points": [
      [
        "名词所有格",
        "人 + 's：Tim's shirt, Mrs. Smith's kitchen"
      ],
      [
        "物主代词",
        "my 我的 · your 你的 · his 他的 · her 她的 · our 我们的 · their 他们的"
      ],
      [
        "Whose…?",
        "Whose shirt is that? = Whose is this shirt?"
      ],
      [
        "of 所有格",
        "无生命的东西多用 of：a photograph of our village, the banks of the river（倒着翻译）"
      ]
    ],
    "mistakes": [
      "✗ the shirt of Tim → ✓ Tim's shirt",
      "her 既是“她的”也是“她”（宾格），看位置：Give her her book."
    ]
  },
  {
    "topic": "形容词（L9, L13, L19–22）",
    "points": [
      [
        "放在名词前",
        "a new dress, the red one"
      ],
      [
        "放在 be 后",
        "It's green. / We're tired and thirsty."
      ],
      [
        "常见反义",
        "big/small, large/little, long/short, clean/dirty, old/new, young/old, full/empty, sharp/blunt, open/shut"
      ],
      [
        "代替名词",
        "one / ones：The red one. / The ones on the shelf."
      ]
    ],
    "mistakes": [
      "形容词没有复数：✗ reds ones → ✓ red ones"
    ]
  },
  {
    "topic": "祈使句（L19, L21, L29）",
    "points": [
      [
        "肯定",
        "动词原形开头：Come in. / Shut the door, please. / Sit down here."
      ],
      [
        "双宾语",
        "Give me/him/her/us/them a… / some…"
      ],
      [
        "并列",
        "用 and 连接两个动作：Open the window and air the room."
      ],
      [
        "顺序",
        "用 then 表示然后：Then make the bed."
      ]
    ],
    "mistakes": [
      "祈使句不加主语，也不加 to：✗ To open the window. → ✓ Open the window."
    ]
  },
  {
    "topic": "There is / are + 方位介词（L19, L25–28, L35）",
    "points": [
      [
        "单数",
        "There is a bottle on the table."
      ],
      [
        "复数",
        "There are some newspapers on the table."
      ],
      [
        "提问",
        "Where is it? / Where are they?"
      ],
      [
        "方位介词",
        "in 在……里 · on 在……上 · near 靠近 · under 在……下 · between 在……之间 · beside 在……旁 · in the middle of 在……中间 · on the left/right 在左/右边"
      ]
    ],
    "mistakes": [
      "✗ There is some books… → ✓ There are some books…",
      "There be 表示“某处有”，不要和 have 混用。"
    ]
  },
  {
    "topic": "现在进行时（L31–36）",
    "points": [
      [
        "结构",
        "am/is/are + 动词-ing：She is sitting under the tree."
      ],
      [
        "提问",
        "What are you doing? / What's he/she/it doing? / What are they doing?"
      ],
      [
        "-ing 规则",
        "一般直接加：walk → walking；去 e 加 -ing：make → making；重读闭音节双写：sit → sitting, swim → swimming, run → running"
      ],
      [
        "时态对比",
        "She's sitting = 她正在坐着（此刻）；be 动词本身描述状态：She's tired."
      ]
    ],
    "mistakes": [
      "漏 be 动词：✗ She sitting. → ✓ She is sitting.",
      "✗ He is swim. → ✓ He is swimming."
    ]
  },
  {
    "topic": "一般将来 be going to（L37–40）",
    "points": [
      [
        "结构",
        "am/is/are + going to + 动词原形：I'm going to paint the bookcase."
      ],
      [
        "意思",
        "表示打算、准备去做。I'm painting = 我正在漆；I'm going to paint = 我打算漆。"
      ],
      [
        "疑问句",
        "把 be 提到主语前：Are you going to paint it? / What are you going to do?"
      ],
      [
        "否定句",
        "be 后面加 not：She isn't going to paint the bookcase."
      ],
      [
        "和现在进行时对比",
        "What are you doing now? 问此刻正在做的事。What are you going to do? 问接下来打算做的事。"
      ]
    ],
    "mistakes": [
      "going to 后面用原形：✗ I'm going to painting. → ✓ I'm going to paint.",
      "不要漏 be：✗ I going to paint it. → ✓ I'm going to paint it.",
      "✗ What do you going to do? → ✓ What are you going to do?"
    ]
  },
  {
    "topic": "否定祈使句与 Give it to me（L39–40）",
    "points": [
      [
        "Don't",
        "Don't + 动词原形：Don't drop it. / Don't put it there."
      ],
      [
        "提醒",
        "Be careful! 用来提醒对方小心。"
      ],
      [
        "双宾语",
        "Give me the vase. 也可以说 Give the vase to me."
      ],
      [
        "宾语是 it / them",
        "代词放在动词后面，人放在 to 后面：Give it to me. Show it to her. Send them to him."
      ],
      [
        "in front of",
        "在……前面：The vase is in front of the window."
      ]
    ],
    "mistakes": [
      "✗ Don't dropping it. → ✓ Don't drop it.",
      "✗ Give me it. → ✓ Give it to me.",
      "✗ The vase is in front the window. → ✓ The vase is in front of the window."
    ]
  }
];
