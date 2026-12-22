/**
 * 单词卡 · 新概念英语第一册 第 1–40 课
 * 
 * NCE_THEMES：主题顺序。筛选芯片按这个顺序排列。
 * NCE_CARDS：一张卡片一个单词或短语。
 *   theme 必须是 NCE_THEMES 里已有的主题；新主题要先加进 NCE_THEMES
 *   en    英文，作为卡片的唯一标识（不要重复）
 *   zh    中文意思
 *   ex    一句课文里的例句
 * 
 * 追加单词：把新卡片放到对应主题那一段的末尾。
 * 认识 / 不认识的进度存在浏览器 localStorage（nce1.srs），改这里的词表不会清掉旧记录。
 */

window.NCE_THEMES = [
  "衣物与随身物品",
  "职业",
  "颜色",
  "国籍",
  "人物",
  "描述词",
  "房屋与家具",
  "日常物品",
  "动作",
  "户外与方位"
];

window.NCE_CARDS = [
  {
    "theme": "衣物与随身物品",
    "en": "handbag",
    "zh": "手提包",
    "ex": "Is this your handbag?"
  },
  {
    "theme": "衣物与随身物品",
    "en": "coat",
    "zh": "上衣",
    "ex": "My coat and my umbrella, please."
  },
  {
    "theme": "衣物与随身物品",
    "en": "dress",
    "zh": "连衣裙",
    "ex": "What colour's your new dress?"
  },
  {
    "theme": "衣物与随身物品",
    "en": "skirt",
    "zh": "裙子",
    "ex": "Is this your skirt?"
  },
  {
    "theme": "衣物与随身物品",
    "en": "shirt",
    "zh": "衬衣",
    "ex": "Is this your shirt, Dave?"
  },
  {
    "theme": "衣物与随身物品",
    "en": "suit",
    "zh": "一套衣服",
    "ex": "Is this your suit?"
  },
  {
    "theme": "衣物与随身物品",
    "en": "blouse",
    "zh": "女衬衫",
    "ex": "Is this your blouse?"
  },
  {
    "theme": "衣物与随身物品",
    "en": "tie",
    "zh": "领带",
    "ex": "Whose is this tie?"
  },
  {
    "theme": "衣物与随身物品",
    "en": "hat",
    "zh": "帽子",
    "ex": "My hat's new, too."
  },
  {
    "theme": "衣物与随身物品",
    "en": "shoe",
    "zh": "鞋",
    "ex": "Her shoes are brown."
  },
  {
    "theme": "衣物与随身物品",
    "en": "umbrella",
    "zh": "伞",
    "ex": "This is not my umbrella."
  },
  {
    "theme": "衣物与随身物品",
    "en": "clothes",
    "zh": "衣服",
    "ex": "Put these clothes in the wardrobe."
  },
  {
    "theme": "衣物与随身物品",
    "en": "trousers",
    "zh": "长裤",
    "ex": "Are these your trousers?"
  },
  {
    "theme": "职业",
    "en": "teacher",
    "zh": "教师",
    "ex": "Are you a teacher?"
  },
  {
    "theme": "职业",
    "en": "keyboard operator",
    "zh": "电脑录入员",
    "ex": "I'm a keyboard operator."
  },
  {
    "theme": "职业",
    "en": "engineer",
    "zh": "工程师",
    "ex": "What's his job? He's an engineer."
  },
  {
    "theme": "职业",
    "en": "policeman",
    "zh": "警察",
    "ex": "Is he a policeman?"
  },
  {
    "theme": "职业",
    "en": "policewoman",
    "zh": "女警察",
    "ex": "Is she a policewoman?"
  },
  {
    "theme": "职业",
    "en": "taxi driver",
    "zh": "出租车司机",
    "ex": "He's a taxi driver."
  },
  {
    "theme": "职业",
    "en": "air hostess",
    "zh": "空中小姐",
    "ex": "She's an air hostess."
  },
  {
    "theme": "职业",
    "en": "postman",
    "zh": "邮递员",
    "ex": "Is he a postman?"
  },
  {
    "theme": "职业",
    "en": "nurse",
    "zh": "护士",
    "ex": "She's a nurse."
  },
  {
    "theme": "职业",
    "en": "mechanic",
    "zh": "机械师",
    "ex": "He's a mechanic."
  },
  {
    "theme": "职业",
    "en": "hairdresser",
    "zh": "理发师",
    "ex": "She's a hairdresser."
  },
  {
    "theme": "职业",
    "en": "housewife",
    "zh": "家庭主妇",
    "ex": "She's a housewife."
  },
  {
    "theme": "职业",
    "en": "milkman",
    "zh": "送牛奶的人",
    "ex": "Is he a milkman?"
  },
  {
    "theme": "职业",
    "en": "sales reps",
    "zh": "推销员",
    "ex": "They're sales reps."
  },
  {
    "theme": "职业",
    "en": "office assistant",
    "zh": "办公室助理",
    "ex": "He's our office assistant."
  },
  {
    "theme": "职业",
    "en": "customs officer",
    "zh": "海关官员",
    "ex": "Your passports, please."
  },
  {
    "theme": "颜色",
    "en": "blue",
    "zh": "蓝色",
    "ex": "My shirt's blue."
  },
  {
    "theme": "颜色",
    "en": "white",
    "zh": "白色",
    "ex": "Tim's shirt's white."
  },
  {
    "theme": "颜色",
    "en": "green",
    "zh": "绿色",
    "ex": "It's green."
  },
  {
    "theme": "颜色",
    "en": "brown",
    "zh": "棕色",
    "ex": "Our cases are brown."
  },
  {
    "theme": "颜色",
    "en": "red",
    "zh": "红色",
    "ex": "The red one."
  },
  {
    "theme": "颜色",
    "en": "grey",
    "zh": "灰色",
    "ex": "What colour is it? It's grey."
  },
  {
    "theme": "颜色",
    "en": "yellow",
    "zh": "黄色",
    "ex": "Is your car yellow?"
  },
  {
    "theme": "颜色",
    "en": "black",
    "zh": "黑色",
    "ex": "My hat is black."
  },
  {
    "theme": "颜色",
    "en": "orange",
    "zh": "橘黄色",
    "ex": "Her dress is orange."
  },
  {
    "theme": "颜色",
    "en": "pink",
    "zh": "粉红色",
    "ex": "I'm going to paint the bookcase pink."
  },
  {
    "theme": "国籍",
    "en": "Chinese",
    "zh": "中国人",
    "ex": "Are you Chinese?"
  },
  {
    "theme": "国籍",
    "en": "French",
    "zh": "法国人",
    "ex": "I'm French."
  },
  {
    "theme": "国籍",
    "en": "German",
    "zh": "德国人",
    "ex": "Is he German?"
  },
  {
    "theme": "国籍",
    "en": "Japanese",
    "zh": "日本人",
    "ex": "She's Japanese."
  },
  {
    "theme": "国籍",
    "en": "Korean",
    "zh": "韩国人",
    "ex": "Are you Korean?"
  },
  {
    "theme": "国籍",
    "en": "Swedish",
    "zh": "瑞典人",
    "ex": "Are you Swedish?"
  },
  {
    "theme": "国籍",
    "en": "Italian",
    "zh": "意大利人",
    "ex": "I'm Italian."
  },
  {
    "theme": "国籍",
    "en": "American",
    "zh": "美国人",
    "ex": "Is she American?"
  },
  {
    "theme": "国籍",
    "en": "English",
    "zh": "英国人",
    "ex": "Are they English?"
  },
  {
    "theme": "国籍",
    "en": "Danish",
    "zh": "丹麦人",
    "ex": "We are Danish."
  },
  {
    "theme": "国籍",
    "en": "Norwegian",
    "zh": "挪威人",
    "ex": "They are Norwegian."
  },
  {
    "theme": "国籍",
    "en": "Russian",
    "zh": "俄罗斯人",
    "ex": "Are you Russian?"
  },
  {
    "theme": "国籍",
    "en": "Dutch",
    "zh": "荷兰人",
    "ex": "They are Dutch."
  },
  {
    "theme": "人物",
    "en": "student",
    "zh": "学生",
    "ex": "Are you a new student?"
  },
  {
    "theme": "人物",
    "en": "son",
    "zh": "儿子",
    "ex": "This is my son."
  },
  {
    "theme": "人物",
    "en": "daughter",
    "zh": "女儿",
    "ex": "This is my daughter."
  },
  {
    "theme": "人物",
    "en": "father",
    "zh": "父亲",
    "ex": "This is my father."
  },
  {
    "theme": "人物",
    "en": "mother",
    "zh": "母亲",
    "ex": "This is my mother."
  },
  {
    "theme": "人物",
    "en": "sister",
    "zh": "姐妹",
    "ex": "Is this your sister's blouse?"
  },
  {
    "theme": "人物",
    "en": "brother",
    "zh": "兄弟",
    "ex": "This is my brother."
  },
  {
    "theme": "人物",
    "en": "friend",
    "zh": "朋友",
    "ex": "Are your friends Danish, too?"
  },
  {
    "theme": "人物",
    "en": "girl",
    "zh": "女孩",
    "ex": "The girls are Danish."
  },
  {
    "theme": "人物",
    "en": "boy",
    "zh": "男孩",
    "ex": "There is a boy in the water."
  },
  {
    "theme": "人物",
    "en": "man",
    "zh": "男人",
    "ex": "Who is this young man?"
  },
  {
    "theme": "人物",
    "en": "woman",
    "zh": "女人",
    "ex": "Those women are very hard-working."
  },
  {
    "theme": "人物",
    "en": "child / children",
    "zh": "孩子/孩子们",
    "ex": "What's the matter, children?"
  },
  {
    "theme": "人物",
    "en": "wife",
    "zh": "妻子",
    "ex": "My wife and I are walking along the banks of the river."
  },
  {
    "theme": "人物",
    "en": "grandfather",
    "zh": "祖父",
    "ex": "This is my grandfather."
  },
  {
    "theme": "人物",
    "en": "grandmother",
    "zh": "祖母",
    "ex": "This is my grandmother."
  },
  {
    "theme": "人物",
    "en": "family",
    "zh": "家人",
    "ex": "Mr. Jones is with his family."
  },
  {
    "theme": "描述词",
    "en": "new",
    "zh": "新的",
    "ex": "It's a new dress."
  },
  {
    "theme": "描述词",
    "en": "old",
    "zh": "旧的/老的",
    "ex": "Is your car old?"
  },
  {
    "theme": "描述词",
    "en": "young",
    "zh": "年轻的",
    "ex": "Who is this young man?"
  },
  {
    "theme": "描述词",
    "en": "nice",
    "zh": "美好的",
    "ex": "That's a nice dress."
  },
  {
    "theme": "描述词",
    "en": "smart",
    "zh": "时髦的",
    "ex": "It's very smart."
  },
  {
    "theme": "描述词",
    "en": "lovely",
    "zh": "可爱的",
    "ex": "What a lovely hat!"
  },
  {
    "theme": "描述词",
    "en": "well / fine",
    "zh": "身体好",
    "ex": "I'm very well, thank you. / I'm fine, thanks."
  },
  {
    "theme": "描述词",
    "en": "fat",
    "zh": "胖的",
    "ex": "Is he fat?"
  },
  {
    "theme": "描述词",
    "en": "thin",
    "zh": "瘦的",
    "ex": "She's thin."
  },
  {
    "theme": "描述词",
    "en": "tall",
    "zh": "高的",
    "ex": "He's tall."
  },
  {
    "theme": "描述词",
    "en": "short",
    "zh": "矮的",
    "ex": "Is she short?"
  },
  {
    "theme": "描述词",
    "en": "dirty",
    "zh": "脏的",
    "ex": "These shirts are dirty."
  },
  {
    "theme": "描述词",
    "en": "clean",
    "zh": "干净的",
    "ex": "The cup is clean."
  },
  {
    "theme": "描述词",
    "en": "hot",
    "zh": "热的",
    "ex": "It's hot today."
  },
  {
    "theme": "描述词",
    "en": "cold",
    "zh": "冷的",
    "ex": "The water is cold."
  },
  {
    "theme": "描述词",
    "en": "busy",
    "zh": "忙的",
    "ex": "They aren't very busy!"
  },
  {
    "theme": "描述词",
    "en": "lazy",
    "zh": "懒的",
    "ex": "They're very lazy."
  },
  {
    "theme": "描述词",
    "en": "hard-working",
    "zh": "勤奋的",
    "ex": "Those women are very hard-working."
  },
  {
    "theme": "描述词",
    "en": "tired",
    "zh": "累的",
    "ex": "We're tired and thirsty, Mum."
  },
  {
    "theme": "描述词",
    "en": "thirsty",
    "zh": "渴的",
    "ex": "We're tired and thirsty, Mum."
  },
  {
    "theme": "描述词",
    "en": "big / large",
    "zh": "大的",
    "ex": "Sally is looking at a big ship. / The living room is large."
  },
  {
    "theme": "描述词",
    "en": "small / little",
    "zh": "小的",
    "ex": "Mrs. Smith's kitchen is small."
  },
  {
    "theme": "描述词",
    "en": "empty",
    "zh": "空的",
    "ex": "The bottle is empty."
  },
  {
    "theme": "描述词",
    "en": "full",
    "zh": "满的",
    "ex": "Is the bottle full?"
  },
  {
    "theme": "描述词",
    "en": "sharp",
    "zh": "锋利的",
    "ex": "Is the knife sharp?"
  },
  {
    "theme": "描述词",
    "en": "blunt",
    "zh": "钝的",
    "ex": "The knife is blunt."
  },
  {
    "theme": "描述词",
    "en": "untidy",
    "zh": "不整洁的",
    "ex": "This bedroom's very untidy."
  },
  {
    "theme": "描述词",
    "en": "tidy",
    "zh": "整齐的",
    "ex": "This bedroom's very untidy."
  },
  {
    "theme": "描述词",
    "en": "favourite",
    "zh": "最喜欢的",
    "ex": "Pink is her favourite colour."
  },
  {
    "theme": "描述词",
    "en": "careful",
    "zh": "小心的",
    "ex": "Be careful! Don't drop the vase."
  },
  {
    "theme": "描述词",
    "en": "hard",
    "zh": "努力地",
    "ex": "He is working hard."
  },
  {
    "theme": "房屋与家具",
    "en": "house",
    "zh": "房子",
    "ex": "Is this your house?"
  },
  {
    "theme": "房屋与家具",
    "en": "room",
    "zh": "房间",
    "ex": "Open the window and air the room."
  },
  {
    "theme": "房屋与家具",
    "en": "kitchen",
    "zh": "厨房",
    "ex": "Mrs. Smith's kitchen is small."
  },
  {
    "theme": "房屋与家具",
    "en": "living room",
    "zh": "客厅",
    "ex": "Mrs. Smith's living room is large."
  },
  {
    "theme": "房屋与家具",
    "en": "bedroom",
    "zh": "卧室",
    "ex": "This bedroom's very untidy."
  },
  {
    "theme": "房屋与家具",
    "en": "door",
    "zh": "门",
    "ex": "Shut the door, please."
  },
  {
    "theme": "房屋与家具",
    "en": "window",
    "zh": "窗户",
    "ex": "The television is near the window."
  },
  {
    "theme": "房屋与家具",
    "en": "wall",
    "zh": "墙",
    "ex": "The pictures are on the wall."
  },
  {
    "theme": "房屋与家具",
    "en": "floor",
    "zh": "地板",
    "ex": "Then sweep the floor."
  },
  {
    "theme": "房屋与家具",
    "en": "table",
    "zh": "桌子",
    "ex": "There is a bottle on the table."
  },
  {
    "theme": "房屋与家具",
    "en": "desk",
    "zh": "课桌",
    "ex": "The book is on the desk."
  },
  {
    "theme": "房屋与家具",
    "en": "armchair",
    "zh": "扶手椅",
    "ex": "The armchairs are near the table."
  },
  {
    "theme": "房屋与家具",
    "en": "bed",
    "zh": "床",
    "ex": "Then make the bed."
  },
  {
    "theme": "房屋与家具",
    "en": "dressing table",
    "zh": "梳妆台",
    "ex": "Dust the dressing table."
  },
  {
    "theme": "房屋与家具",
    "en": "wardrobe",
    "zh": "大衣柜",
    "ex": "Put these clothes in the wardrobe."
  },
  {
    "theme": "房屋与家具",
    "en": "shelf",
    "zh": "架子",
    "ex": "The ones on the shelf."
  },
  {
    "theme": "房屋与家具",
    "en": "cupboard",
    "zh": "食橱",
    "ex": "The cups are in the cupboard."
  },
  {
    "theme": "房屋与家具",
    "en": "refrigerator",
    "zh": "冰箱",
    "ex": "There is a refrigerator in the kitchen."
  },
  {
    "theme": "房屋与家具",
    "en": "electric cooker",
    "zh": "电灶",
    "ex": "There is an electric cooker in the kitchen."
  },
  {
    "theme": "房屋与家具",
    "en": "television",
    "zh": "电视机",
    "ex": "There are some magazines on the television."
  },
  {
    "theme": "房屋与家具",
    "en": "stereo",
    "zh": "立体声音响",
    "ex": "The stereo is near the door."
  },
  {
    "theme": "房屋与家具",
    "en": "carpet",
    "zh": "地毯",
    "ex": "What colour is the carpet?"
  },
  {
    "theme": "房屋与家具",
    "en": "picture",
    "zh": "画",
    "ex": "The pictures are on the wall."
  },
  {
    "theme": "房屋与家具",
    "en": "bookcase",
    "zh": "书橱，书架",
    "ex": "He is making a bookcase."
  },
  {
    "theme": "日常物品",
    "en": "pen",
    "zh": "钢笔",
    "ex": "Is this your pen?"
  },
  {
    "theme": "日常物品",
    "en": "pencil",
    "zh": "铅笔",
    "ex": "Give me a pencil, please."
  },
  {
    "theme": "日常物品",
    "en": "book",
    "zh": "书",
    "ex": "Give me a book please, Jane."
  },
  {
    "theme": "日常物品",
    "en": "watch",
    "zh": "手表",
    "ex": "Is this your watch?"
  },
  {
    "theme": "日常物品",
    "en": "ticket",
    "zh": "票",
    "ex": "Here is my ticket."
  },
  {
    "theme": "日常物品",
    "en": "passport",
    "zh": "护照",
    "ex": "Your passports, please."
  },
  {
    "theme": "日常物品",
    "en": "case",
    "zh": "箱子",
    "ex": "Are these your cases?"
  },
  {
    "theme": "日常物品",
    "en": "glass",
    "zh": "玻璃杯",
    "ex": "Give me some glasses please, Jane."
  },
  {
    "theme": "日常物品",
    "en": "cup",
    "zh": "杯子",
    "ex": "The cup is clean."
  },
  {
    "theme": "日常物品",
    "en": "bottle",
    "zh": "瓶子",
    "ex": "The bottle is empty."
  },
  {
    "theme": "日常物品",
    "en": "box",
    "zh": "盒子",
    "ex": "Which box?"
  },
  {
    "theme": "日常物品",
    "en": "plate",
    "zh": "盘子",
    "ex": "The plates are on the table."
  },
  {
    "theme": "日常物品",
    "en": "knife",
    "zh": "刀",
    "ex": "Give me a knife, please."
  },
  {
    "theme": "日常物品",
    "en": "fork",
    "zh": "叉",
    "ex": "Where is the fork?"
  },
  {
    "theme": "日常物品",
    "en": "magazine",
    "zh": "杂志",
    "ex": "There are some magazines on the television."
  },
  {
    "theme": "日常物品",
    "en": "newspaper",
    "zh": "报纸",
    "ex": "There are some newspapers on the table."
  },
  {
    "theme": "日常物品",
    "en": "hammer",
    "zh": "锤子",
    "ex": "Give me that hammer, please."
  },
  {
    "theme": "日常物品",
    "en": "homework",
    "zh": "作业",
    "ex": "I'm going to do my homework."
  },
  {
    "theme": "日常物品",
    "en": "dish",
    "zh": "盘子，碟子",
    "ex": "This dish is clean."
  },
  {
    "theme": "日常物品",
    "en": "vase",
    "zh": "花瓶",
    "ex": "Don't drop the vase."
  },
  {
    "theme": "日常物品",
    "en": "flower",
    "zh": "花",
    "ex": "Those flowers are lovely."
  },
  {
    "theme": "动作",
    "en": "come",
    "zh": "来",
    "ex": "Come in, Amy."
  },
  {
    "theme": "动作",
    "en": "give",
    "zh": "给",
    "ex": "Give me a book please, Jane."
  },
  {
    "theme": "动作",
    "en": "open",
    "zh": "打开",
    "ex": "Open the window and air the room."
  },
  {
    "theme": "动作",
    "en": "shut",
    "zh": "关",
    "ex": "Shut the door, please."
  },
  {
    "theme": "动作",
    "en": "put",
    "zh": "放",
    "ex": "Put these clothes in the wardrobe."
  },
  {
    "theme": "动作",
    "en": "dust",
    "zh": "掸灰",
    "ex": "Dust the dressing table."
  },
  {
    "theme": "动作",
    "en": "sweep",
    "zh": "扫",
    "ex": "Then sweep the floor."
  },
  {
    "theme": "动作",
    "en": "make the bed",
    "zh": "铺床",
    "ex": "Then make the bed."
  },
  {
    "theme": "动作",
    "en": "air",
    "zh": "使通风",
    "ex": "Open the window and air the room."
  },
  {
    "theme": "动作",
    "en": "sit",
    "zh": "坐",
    "ex": "She's sitting under the tree."
  },
  {
    "theme": "动作",
    "en": "climb",
    "zh": "爬",
    "ex": "He's climbing the tree."
  },
  {
    "theme": "动作",
    "en": "run",
    "zh": "跑",
    "ex": "It's running across the grass."
  },
  {
    "theme": "动作",
    "en": "walk",
    "zh": "走",
    "ex": "They are walking over the bridge."
  },
  {
    "theme": "动作",
    "en": "fly",
    "zh": "飞",
    "ex": "The aeroplane is flying over the river."
  },
  {
    "theme": "动作",
    "en": "swim",
    "zh": "游泳",
    "ex": "He is swimming across the river."
  },
  {
    "theme": "动作",
    "en": "read",
    "zh": "读",
    "ex": "She's reading a book."
  },
  {
    "theme": "动作",
    "en": "eat",
    "zh": "吃",
    "ex": "The dog is eating a bone."
  },
  {
    "theme": "动作",
    "en": "drink",
    "zh": "喝",
    "ex": "He's drinking milk."
  },
  {
    "theme": "动作",
    "en": "cook",
    "zh": "做饭",
    "ex": "She's cooking a meal."
  },
  {
    "theme": "动作",
    "en": "sleep",
    "zh": "睡觉",
    "ex": "The baby is sleeping."
  },
  {
    "theme": "动作",
    "en": "wash",
    "zh": "洗",
    "ex": "He's washing his hands."
  },
  {
    "theme": "动作",
    "en": "wait",
    "zh": "等",
    "ex": "She's waiting for the bus."
  },
  {
    "theme": "动作",
    "en": "jump",
    "zh": "跳",
    "ex": "The dog is jumping."
  },
  {
    "theme": "动作",
    "en": "work",
    "zh": "工作",
    "ex": "She is working in the kitchen."
  },
  {
    "theme": "动作",
    "en": "make",
    "zh": "做，制作",
    "ex": "He is making a bookcase."
  },
  {
    "theme": "动作",
    "en": "paint",
    "zh": "上漆，涂",
    "ex": "I'm going to paint it pink."
  },
  {
    "theme": "动作",
    "en": "listen",
    "zh": "听",
    "ex": "Listen to me, please."
  },
  {
    "theme": "动作",
    "en": "drop",
    "zh": "掉下，摔下",
    "ex": "Don't drop the vase."
  },
  {
    "theme": "动作",
    "en": "show",
    "zh": "给……看",
    "ex": "Show me the magazine, please."
  },
  {
    "theme": "动作",
    "en": "send",
    "zh": "送，寄",
    "ex": "Send the book to her."
  },
  {
    "theme": "动作",
    "en": "take",
    "zh": "带给，拿走",
    "ex": "Take this book to your father."
  },
  {
    "theme": "户外与方位",
    "en": "garden",
    "zh": "花园",
    "ex": "She's in the garden, Jean."
  },
  {
    "theme": "户外与方位",
    "en": "tree",
    "zh": "树",
    "ex": "He's climbing the tree."
  },
  {
    "theme": "户外与方位",
    "en": "grass",
    "zh": "草地",
    "ex": "It's running across the grass."
  },
  {
    "theme": "户外与方位",
    "en": "bridge",
    "zh": "桥",
    "ex": "They are walking over the bridge."
  },
  {
    "theme": "户外与方位",
    "en": "river",
    "zh": "河",
    "ex": "There are some boats on the river."
  },
  {
    "theme": "户外与方位",
    "en": "boat",
    "zh": "船",
    "ex": "There are some boats on the river."
  },
  {
    "theme": "户外与方位",
    "en": "ship",
    "zh": "轮船",
    "ex": "Sally is looking at a big ship."
  },
  {
    "theme": "户外与方位",
    "en": "sky",
    "zh": "天空",
    "ex": "There are some clouds in the sky."
  },
  {
    "theme": "户外与方位",
    "en": "cloud",
    "zh": "云",
    "ex": "There are some clouds in the sky."
  },
  {
    "theme": "户外与方位",
    "en": "sun",
    "zh": "太阳",
    "ex": "The sun is shining."
  },
  {
    "theme": "户外与方位",
    "en": "village",
    "zh": "村庄",
    "ex": "This is a photograph of our village."
  },
  {
    "theme": "户外与方位",
    "en": "valley",
    "zh": "山谷",
    "ex": "Our village is in a valley."
  },
  {
    "theme": "户外与方位",
    "en": "hill",
    "zh": "小山",
    "ex": "It is between two hills."
  },
  {
    "theme": "户外与方位",
    "en": "bank",
    "zh": "河岸",
    "ex": "My wife and I are walking along the banks of the river."
  },
  {
    "theme": "户外与方位",
    "en": "park",
    "zh": "公园",
    "ex": "It is beside a park."
  },
  {
    "theme": "户外与方位",
    "en": "building",
    "zh": "大楼",
    "ex": "This is the school building."
  },
  {
    "theme": "户外与方位",
    "en": "across",
    "zh": "穿过",
    "ex": "He is swimming across the river."
  },
  {
    "theme": "户外与方位",
    "en": "along",
    "zh": "沿着",
    "ex": "We are walking along the banks of the river."
  },
  {
    "theme": "户外与方位",
    "en": "over",
    "zh": "在……上方",
    "ex": "They are walking over the bridge."
  },
  {
    "theme": "户外与方位",
    "en": "into",
    "zh": "进入",
    "ex": "Some of them are going into the park."
  },
  {
    "theme": "户外与方位",
    "en": "front",
    "zh": "前面",
    "ex": "The front of the bookcase is pink."
  },
  {
    "theme": "户外与方位",
    "en": "in front of",
    "zh": "在……前面",
    "ex": "The vase is in front of the window."
  }
];
