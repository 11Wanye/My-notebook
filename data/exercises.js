/**
 * 练习题与问句框架 · 新概念英语第一册 第 1–40 课
 * 
 * NCE_GROUPS：今日练习的题库，分三组。
 *   A. 中译英   B. 填空   C. 改写
 *   每题 { q: 题干, a: 可接受答案数组，第一句是显示出来的主答案 }
 *   填空题的多个空用 " / " 写在同一个答案里，例如 "is / are"。
 *   学生输入时大小写、标点、What's/What is、colour/color 都算对。
 * 
 * NCE_FRAME_PROMPTS：中文 → 英语问句，也会混进今日练习。
 *   a 是可接受答案的数组（缩写和完整形式都算对）。
 * 
 * NCE_FRAMES：问句框架。
 *   forms / examples / answers 显示在框架说明里
 *   drills 是替换练习：{ cue 替换词, zh 中文, a 可接受的完整问句 }
 *   追加替换词时，只往对应框架的 drills 里加一项。
 * 
 * 今日练习每次随机抽 10 题。题库越长，重复越少。
 */

window.NCE_GROUPS = [
  {
    "title": "A. 中译英",
    "items": [
      {
        "q": "厨房里有一个白色的冰箱。",
        "a": [
          "There is a white refrigerator in the kitchen.",
          "There is one white refrigerator in the kitchen.",
          "There is a white fridge in the kitchen."
        ]
      },
      {
        "q": "桌子上有一些报纸。",
        "a": [
          "There are some newspapers on the table.",
          "There are newspapers on the table.",
          "Some newspapers are on the table."
        ]
      },
      {
        "q": "电视旁边有几把扶手椅。",
        "a": [
          "There are some armchairs near the television.",
          "There are a few armchairs near the television.",
          "There are some armchairs beside the television.",
          "There are some armchairs next to the television."
        ]
      },
      {
        "q": "请把这些衣服放进衣柜。",
        "a": [
          "Put these clothes in the wardrobe, please.",
          "Put these clothes into the wardrobe."
        ]
      },
      {
        "q": "打开窗户，给房间通通风。",
        "a": [
          "Open the window and air the room.",
          "Open the window to air the room."
        ]
      },
      {
        "q": "请给我那些红色的书。",
        "a": [
          "Give me those red books, please."
        ]
      },
      {
        "q": "萨莉正在花园里的树下坐着。",
        "a": [
          "Sally is sitting under the tree in the garden.",
          "Sally is sitting in the garden under the tree."
        ]
      },
      {
        "q": "琼斯先生和他的家人正在过桥。",
        "a": [
          "Mr. Jones and his family are walking over the bridge.",
          "Mr. Jones and his family are walking across the bridge.",
          "Mr. Jones is walking over the bridge with his family."
        ]
      },
      {
        "q": "孩子们正从教学楼里出来。",
        "a": [
          "The children are coming out of the school building."
        ]
      },
      {
        "q": "蒂姆的衬衫是白色的。",
        "a": [
          "Tim's shirt is white."
        ]
      }
    ]
  },
  {
    "title": "B. 填空（be 动词 / 单复数 / this-these）",
    "items": [
      {
        "q": "There ___ some clouds in the sky.",
        "a": ["are"]
      },
      {
        "q": "There ___ a bottle on the table. The bottle is empty.",
        "a": ["is"]
      },
      {
        "q": "___ these your passports? — Yes, they are.",
        "a": ["Are"]
      },
      {
        "q": "This dress ___ green, and these dresses ___ blue.",
        "a": ["is / are"]
      },
      {
        "q": "There is ___ electric cooker in the kitchen.",
        "a": ["an"]
      },
      {
        "q": "Look! There is ___ ice cream man.",
        "a": ["an"]
      },
      {
        "q": "What ___ the children doing? — They ___ swimming across the river.",
        "a": ["are / are"]
      },
      {
        "q": "Whose is this tie? — It is ___. (Tim 的)",
        "a": ["Tim's"]
      }
    ]
  },
  {
    "title": "C. 用新句型改写旧句子",
    "items": [
      {
        "q": "The magazines are on the television. → 用 There are 改写",
        "a": [
          "There are some magazines on the television.",
          "There are magazines on the television."
        ]
      },
      {
        "q": "Tim is climbing the tree. → 提问（他在做什么？）",
        "a": ["What is Tim doing?"]
      },
      {
        "q": "Sally is in the garden. → 提问（她在哪里？）",
        "a": ["Where is Sally?"]
      },
      {
        "q": "Shut the door. + Open the window. → 用 and 连成一句",
        "a": [
          "Shut the door and open the window.",
          "Open the window and shut the door."
        ]
      },
      {
        "q": "The glasses are on the shelf. → 回答 Which glasses?（用 ones）",
        "a": ["The ones on the shelf."]
      }
    ]
  }
];

window.NCE_FRAME_PROMPTS = [
  {
    "q": "这是你的手提包吗？",
    "a": [
      "Is this your handbag?",
      "Is this handbag yours?"
    ]
  },
  {
    "q": "这些是你们的箱子吗？",
    "a": [
      "Are these your cases?",
      "Are these cases yours?"
    ]
  },
  {
    "q": "这是什么？",
    "a": [
      "What's this?"
    ]
  },
  {
    "q": "这些是什么？",
    "a": [
      "What are these?"
    ]
  },
  {
    "q": "你的新连衣裙是什么颜色的？",
    "a": [
      "What colour is your new dress?"
    ]
  },
  {
    "q": "你们的箱子是什么颜色的？",
    "a": [
      "What colour are your cases?"
    ]
  },
  {
    "q": "这把伞是谁的？",
    "a": [
      "Whose umbrella is this?",
      "Whose is this umbrella?"
    ]
  },
  {
    "q": "这些书是谁的？",
    "a": [
      "Whose books are these?",
      "Whose are these books?"
    ]
  },
  {
    "q": "冰箱在哪里？",
    "a": [
      "Where is the refrigerator?",
      "Where is the fridge?"
    ]
  },
  {
    "q": "那些报纸在哪里？",
    "a": [
      "Where are the newspapers?",
      "Where are those newspapers?"
    ]
  },
  {
    "q": "厨房里有一个电灶吗？",
    "a": [
      "Is there an electric cooker in the kitchen?"
    ]
  },
  {
    "q": "桌子上有报纸吗？",
    "a": [
      "Are there any newspapers on the table?",
      "Are there newspapers on the table?"
    ]
  },
  {
    "q": "你在做什么？",
    "a": [
      "What are you doing?"
    ]
  },
  {
    "q": "她在做什么？",
    "a": [
      "What is she doing?",
      "What's she doing?"
    ]
  },
  {
    "q": "他们在做什么？",
    "a": [
      "What are they doing?"
    ]
  }
];

window.NCE_FRAMES = [
  {
    "no": "1",
    "forms": [
      "Is this your…?",
      "Are these your…?"
    ],
    "examples": [
      "Is this your handbag?",
      "Are these your cases?"
    ],
    "answers": [
      "Yes, it is. / No, it isn't.",
      "Yes, they are. / No, they aren't."
    ],
    "words": [
      "handbag 手提包",
      "cases 箱子",
      "umbrella 伞",
      "passports 护照",
      "shirt 衬衫",
      "clothes 衣服"
    ],
    "drills": [
      {
        "cue": "handbag",
        "zh": "手提包",
        "a": [
          "Is this your handbag?"
        ]
      },
      {
        "cue": "cases",
        "zh": "箱子",
        "a": [
          "Are these your cases?"
        ]
      },
      {
        "cue": "umbrella",
        "zh": "伞",
        "a": [
          "Is this your umbrella?"
        ]
      },
      {
        "cue": "passports",
        "zh": "护照",
        "a": [
          "Are these your passports?"
        ]
      },
      {
        "cue": "shirt",
        "zh": "衬衫",
        "a": [
          "Is this your shirt?"
        ]
      },
      {
        "cue": "clothes",
        "zh": "衣服（复数）",
        "a": [
          "Are these your clothes?"
        ]
      }
    ],
    "note": ""
  },
  {
    "no": "2",
    "forms": [
      "What's this?",
      "What are these?"
    ],
    "examples": [
      "What's this? — It's a pen.",
      "What are these? — They're glasses."
    ],
    "answers": [
      "It's a…",
      "They're…"
    ],
    "words": [
      "pen 钢笔",
      "books 书",
      "watch 手表",
      "boxes 盒子",
      "bottle 瓶子",
      "cups 杯子"
    ],
    "drills": [
      {
        "cue": "pen",
        "zh": "钢笔",
        "a": [
          "What's this?",
          "What is this?"
        ]
      },
      {
        "cue": "books",
        "zh": "书",
        "a": [
          "What are these?"
        ]
      },
      {
        "cue": "watch",
        "zh": "手表",
        "a": [
          "What's this?",
          "What is this?"
        ]
      },
      {
        "cue": "boxes",
        "zh": "盒子",
        "a": [
          "What are these?"
        ]
      },
      {
        "cue": "bottle",
        "zh": "瓶子",
        "a": [
          "What's this?",
          "What is this?"
        ]
      },
      {
        "cue": "cups",
        "zh": "杯子",
        "a": [
          "What are these?"
        ]
      }
    ],
    "note": ""
  },
  {
    "no": "3",
    "forms": [
      "What colour is…?",
      "What colour are…?"
    ],
    "examples": [
      "What colour is your new dress? — It's green.",
      "What colour are your cases? — They're brown."
    ],
    "answers": [
      "It's + 颜色",
      "They're + 颜色"
    ],
    "words": [
      "your new dress 你的新连衣裙",
      "your cases 你们的箱子",
      "Tim's shirt 蒂姆的衬衫",
      "her shoes 她的鞋",
      "the car 那辆车",
      "these hats 这些帽子"
    ],
    "drills": [
      {
        "cue": "your new dress",
        "zh": "你的新连衣裙",
        "a": [
          "What colour is your new dress?",
          "What color is your new dress?"
        ]
      },
      {
        "cue": "your cases",
        "zh": "你们的箱子",
        "a": [
          "What colour are your cases?",
          "What color are your cases?"
        ]
      },
      {
        "cue": "Tim's shirt",
        "zh": "蒂姆的衬衫",
        "a": [
          "What colour is Tim's shirt?",
          "What color is Tim's shirt?"
        ]
      },
      {
        "cue": "her shoes",
        "zh": "她的鞋",
        "a": [
          "What colour are her shoes?",
          "What color are her shoes?"
        ]
      },
      {
        "cue": "the car",
        "zh": "那辆车",
        "a": [
          "What colour is the car?",
          "What color is the car?"
        ]
      },
      {
        "cue": "these hats",
        "zh": "这些帽子",
        "a": [
          "What colour are these hats?",
          "What color are these hats?"
        ]
      }
    ],
    "note": ""
  },
  {
    "no": "4",
    "forms": [
      "Whose is this…?",
      "Whose are these…?"
    ],
    "examples": [
      "Whose is this shirt?",
      "Whose are these books?"
    ],
    "answers": [
      "It's Tim's. / It's my shirt.",
      "They're Tim's. / They're my books."
    ],
    "words": [
      "shirt 衬衫",
      "books 书",
      "umbrella 伞",
      "passports 护照",
      "tie 领带",
      "clothes 衣服"
    ],
    "drills": [
      {
        "cue": "shirt",
        "zh": "衬衫",
        "a": [
          "Whose is this shirt?",
          "Whose shirt is this?"
        ]
      },
      {
        "cue": "books",
        "zh": "书",
        "a": [
          "Whose are these books?",
          "Whose books are these?"
        ]
      },
      {
        "cue": "umbrella",
        "zh": "伞",
        "a": [
          "Whose is this umbrella?",
          "Whose umbrella is this?"
        ]
      },
      {
        "cue": "passports",
        "zh": "护照",
        "a": [
          "Whose are these passports?",
          "Whose passports are these?"
        ]
      },
      {
        "cue": "tie",
        "zh": "领带",
        "a": [
          "Whose is this tie?",
          "Whose tie is this?"
        ]
      },
      {
        "cue": "clothes",
        "zh": "衣服（复数）",
        "a": [
          "Whose are these clothes?",
          "Whose clothes are these?"
        ]
      }
    ],
    "note": "Whose are these…? 是 Whose is this…? 的复数形式。"
  },
  {
    "no": "5",
    "forms": [
      "Where is the…?",
      "Where are the…?"
    ],
    "examples": [
      "Where is the refrigerator? — It's in the kitchen.",
      "Where are the magazines? — They're on the television."
    ],
    "answers": [
      "It's + 地点",
      "They're + 地点"
    ],
    "words": [
      "refrigerator 冰箱",
      "magazines 杂志",
      "cup 杯子",
      "newspapers 报纸",
      "wardrobe 大衣柜",
      "glasses 玻璃杯"
    ],
    "drills": [
      {
        "cue": "refrigerator",
        "zh": "冰箱",
        "a": [
          "Where is the refrigerator?",
          "Where's the refrigerator?"
        ]
      },
      {
        "cue": "magazines",
        "zh": "杂志",
        "a": [
          "Where are the magazines?"
        ]
      },
      {
        "cue": "cup",
        "zh": "杯子",
        "a": [
          "Where is the cup?",
          "Where's the cup?"
        ]
      },
      {
        "cue": "newspapers",
        "zh": "报纸",
        "a": [
          "Where are the newspapers?"
        ]
      },
      {
        "cue": "wardrobe",
        "zh": "大衣柜",
        "a": [
          "Where is the wardrobe?",
          "Where's the wardrobe?"
        ]
      },
      {
        "cue": "glasses",
        "zh": "玻璃杯",
        "a": [
          "Where are the glasses?"
        ]
      }
    ],
    "note": ""
  },
  {
    "no": "6",
    "forms": [
      "Is there a…?",
      "Are there any…?"
    ],
    "examples": [
      "Is there a refrigerator in the kitchen?",
      "Are there any magazines on the television?"
    ],
    "answers": [
      "Yes, there is. / No, there isn't.",
      "Yes, there are. / No, there aren't."
    ],
    "words": [
      "a refrigerator in the kitchen",
      "any magazines on the television",
      "a bottle on the table",
      "any newspapers on the table",
      "a picture on the wall",
      "any boats on the river"
    ],
    "drills": [
      {
        "cue": "a refrigerator in the kitchen",
        "zh": "厨房里的冰箱",
        "a": [
          "Is there a refrigerator in the kitchen?"
        ]
      },
      {
        "cue": "any magazines on the television",
        "zh": "电视上的杂志",
        "a": [
          "Are there any magazines on the television?"
        ]
      },
      {
        "cue": "a bottle on the table",
        "zh": "桌上的瓶子",
        "a": [
          "Is there a bottle on the table?"
        ]
      },
      {
        "cue": "any newspapers on the table",
        "zh": "桌上的报纸",
        "a": [
          "Are there any newspapers on the table?"
        ]
      },
      {
        "cue": "a picture on the wall",
        "zh": "墙上的画",
        "a": [
          "Is there a picture on the wall?"
        ]
      },
      {
        "cue": "any boats on the river",
        "zh": "河上的船",
        "a": [
          "Are there any boats on the river?"
        ]
      }
    ],
    "note": "Is there a…? / Are there any…? 要到第 41–44 课才正式学，这里先当成一整块记住。"
  },
  {
    "no": "7",
    "forms": [
      "What are you doing?",
      "What is he/she doing?",
      "What are they doing?"
    ],
    "examples": [
      "What's she doing? — She's sitting under the tree.",
      "What are they doing? — They're walking over the bridge."
    ],
    "answers": [
      "I'm…ing.",
      "He's / She's…ing.",
      "They're…ing."
    ],
    "words": [
      "you + sitting under the tree",
      "she + climbing the tree",
      "they + walking over the bridge",
      "he + swimming across the river",
      "the dog + running after a cat",
      "Tim + looking at an aeroplane"
    ],
    "drills": [
      {
        "cue": "you",
        "zh": "你（正在树下坐着）",
        "a": [
          "What are you doing?"
        ]
      },
      {
        "cue": "she",
        "zh": "她（正在爬树）",
        "a": [
          "What is she doing?",
          "What's she doing?"
        ]
      },
      {
        "cue": "they",
        "zh": "他们（正在过桥）",
        "a": [
          "What are they doing?"
        ]
      },
      {
        "cue": "he",
        "zh": "他（正在游过河）",
        "a": [
          "What is he doing?",
          "What's he doing?"
        ]
      },
      {
        "cue": "the dog",
        "zh": "狗（正在追猫）",
        "a": [
          "What is the dog doing?",
          "What's the dog doing?"
        ]
      },
      {
        "cue": "Tim",
        "zh": "蒂姆（正在看飞机）",
        "a": [
          "What is Tim doing?",
          "What's Tim doing?"
        ]
      }
    ],
    "note": ""
  },
  {
    "no": "8",
    "forms": [
      "What are you going to do?",
      "What is he/she going to do?"
    ],
    "examples": [
      "What are you going to do? — I'm going to paint the bookcase.",
      "What is she going to do? — She's going to do her homework."
    ],
    "answers": [
      "I'm going to…",
      "He's / She's going to…",
      "They're going to…"
    ],
    "words": [
      "you",
      "he",
      "she",
      "they",
      "George"
    ],
    "drills": [
      {
        "cue": "you",
        "zh": "你",
        "a": [
          "What are you going to do?"
        ]
      },
      {
        "cue": "he",
        "zh": "他",
        "a": [
          "What is he going to do?",
          "What's he going to do?"
        ]
      },
      {
        "cue": "she",
        "zh": "她",
        "a": [
          "What is she going to do?",
          "What's she going to do?"
        ]
      },
      {
        "cue": "they",
        "zh": "他们",
        "a": [
          "What are they going to do?"
        ]
      },
      {
        "cue": "George",
        "zh": "乔治",
        "a": [
          "What is George going to do?",
          "What's George going to do?"
        ]
      }
    ],
    "note": "going to 后面用动词原形。问的是打算做的事，不是此刻正在做的事。"
  },
  {
    "no": "9",
    "forms": [
      "Are you going to…?",
      "Is he/she going to…?"
    ],
    "examples": [
      "Are you going to paint it? — Yes, I am.",
      "Is she going to make a bookcase? — No, she isn't."
    ],
    "answers": [
      "Yes, I am. / No, I'm not.",
      "Yes, she is. / No, she isn't."
    ],
    "words": [
      "paint it",
      "put it on the shelf",
      "do your homework",
      "show her the magazine",
      "send the book to him",
      "take the vase"
    ],
    "drills": [
      {
        "cue": "paint it",
        "zh": "给它上漆",
        "a": [
          "Are you going to paint it?"
        ]
      },
      {
        "cue": "put it on the shelf",
        "zh": "把它放在架子上",
        "a": [
          "Are you going to put it on the shelf?"
        ]
      },
      {
        "cue": "do your homework",
        "zh": "做作业",
        "a": [
          "Are you going to do your homework?"
        ]
      },
      {
        "cue": "show her the magazine",
        "zh": "把杂志给她看",
        "a": [
          "Are you going to show her the magazine?"
        ]
      },
      {
        "cue": "send the book to him",
        "zh": "把书寄给他",
        "a": [
          "Are you going to send the book to him?"
        ]
      },
      {
        "cue": "take the vase",
        "zh": "拿走花瓶",
        "a": [
          "Are you going to take the vase?"
        ]
      }
    ],
    "note": "一般疑问句把 am/is/are 提到主语前。"
  }
];
