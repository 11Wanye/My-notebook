/**
 * 动词变形 · 原形、过去式、过去分词、现在分词
 *
 * 每一项：
 *   id          唯一标识。多数动词用原形即可；原形相同、意思不同时必须分开写（lie 躺 / lie 说谎）
 *   base        原形
 *   past        过去式。字符串，或字符串数组（英美两种都算对，例如 ["learnt", "learned"]）
 *   pp          过去分词，写法同 past
 *   ing         现在分词，写法同 past
 *   zh          中文意思
 *   irregular   true 不规则 / false 规则
 *   note        可选。测验答完后显示，例如读音、主语搭配
 *
 * 追加动词：在 NCE_VERBS 末尾加一项。规则动词照抄一个现成的改单词即可。
 * 拼写说明在 NCE_VERB_RULES，给学生看，不参与判分。
 *
 * 词表从新概念第一册第 1–40 课的动词起头（be, have, do, go, come, look, sit…），
 * 再补上最常见的不规则动词，方便后面课文直接用。
 */

window.NCE_VERBS = [
  { id: "be", base: "be", past: ["was", "were"], pp: "been", ing: "being", zh: "是", irregular: true, note: "过去式看主语：I / he / she / it 用 was，you / we / they 用 were。" },
  { id: "have", base: "have", past: "had", pp: "had", ing: "having", zh: "有", irregular: true },
  { id: "do", base: "do", past: "did", pp: "done", ing: "doing", zh: "做", irregular: true },
  { id: "go", base: "go", past: "went", pp: "gone", ing: "going", zh: "去", irregular: true },
  { id: "come", base: "come", past: "came", pp: "come", ing: "coming", zh: "来", irregular: true, note: "过去分词和原形一样，都是 come。-ing 要去掉 e。" },
  { id: "see", base: "see", past: "saw", pp: "seen", ing: "seeing", zh: "看见", irregular: true },
  { id: "give", base: "give", past: "gave", pp: "given", ing: "giving", zh: "给", irregular: true },
  { id: "take", base: "take", past: "took", pp: "taken", ing: "taking", zh: "拿、带走", irregular: true },
  { id: "make", base: "make", past: "made", pp: "made", ing: "making", zh: "做、制造", irregular: true, note: "-ing 先去掉 e：making，不是 makeing。" },
  { id: "get", base: "get", past: "got", pp: ["got", "gotten"], ing: "getting", zh: "得到", irregular: true, note: "过去分词英式常用 got，美式常用 gotten。" },
  { id: "put", base: "put", past: "put", pp: "put", ing: "putting", zh: "放", irregular: true, note: "过去式和过去分词拼写不变。-ing 要双写 t。" },
  { id: "sit", base: "sit", past: "sat", pp: "sat", ing: "sitting", zh: "坐", irregular: true, note: "-ing 双写 t：sitting。" },
  { id: "stand", base: "stand", past: "stood", pp: "stood", ing: "standing", zh: "站", irregular: true },
  { id: "run", base: "run", past: "ran", pp: "run", ing: "running", zh: "跑", irregular: true, note: "过去分词和原形一样。-ing 双写 n：running。" },
  { id: "swim", base: "swim", past: "swam", pp: "swum", ing: "swimming", zh: "游泳", irregular: true, note: "-ing 双写 m：swimming。" },
  { id: "read", base: "read", past: "read", pp: "read", ing: "reading", zh: "读", irregular: true, note: "过去式、过去分词拼写仍是 read，读音变成 /red/。" },
  { id: "write", base: "write", past: "wrote", pp: "written", ing: "writing", zh: "写", irregular: true, note: "-ing 先去掉 e：writing。" },
  { id: "eat", base: "eat", past: "ate", pp: "eaten", ing: "eating", zh: "吃", irregular: true },
  { id: "drink", base: "drink", past: "drank", pp: "drunk", ing: "drinking", zh: "喝", irregular: true },
  { id: "sleep", base: "sleep", past: "slept", pp: "slept", ing: "sleeping", zh: "睡觉", irregular: true },
  { id: "meet", base: "meet", past: "met", pp: "met", ing: "meeting", zh: "见面", irregular: true },
  { id: "say", base: "say", past: "said", pp: "said", ing: "saying", zh: "说", irregular: true },
  { id: "tell", base: "tell", past: "told", pp: "told", ing: "telling", zh: "告诉", irregular: true },
  { id: "speak", base: "speak", past: "spoke", pp: "spoken", ing: "speaking", zh: "说话", irregular: true },
  { id: "know", base: "know", past: "knew", pp: "known", ing: "knowing", zh: "知道", irregular: true },
  { id: "think", base: "think", past: "thought", pp: "thought", ing: "thinking", zh: "想", irregular: true },
  { id: "find", base: "find", past: "found", pp: "found", ing: "finding", zh: "找到", irregular: true },
  { id: "buy", base: "buy", past: "bought", pp: "bought", ing: "buying", zh: "买", irregular: true },
  { id: "bring", base: "bring", past: "brought", pp: "brought", ing: "bringing", zh: "带来", irregular: true },
  { id: "catch", base: "catch", past: "caught", pp: "caught", ing: "catching", zh: "抓住", irregular: true },
  { id: "teach", base: "teach", past: "taught", pp: "taught", ing: "teaching", zh: "教", irregular: true },
  { id: "feel", base: "feel", past: "felt", pp: "felt", ing: "feeling", zh: "感觉", irregular: true },
  { id: "leave", base: "leave", past: "left", pp: "left", ing: "leaving", zh: "离开", irregular: true },
  { id: "keep", base: "keep", past: "kept", pp: "kept", ing: "keeping", zh: "保持", irregular: true },
  { id: "hear", base: "hear", past: "heard", pp: "heard", ing: "hearing", zh: "听见", irregular: true },
  { id: "hold", base: "hold", past: "held", pp: "held", ing: "holding", zh: "握住、举行", irregular: true },
  { id: "begin", base: "begin", past: "began", pp: "begun", ing: "beginning", zh: "开始", irregular: true, note: "-ing 双写 n：beginning。" },
  { id: "sing", base: "sing", past: "sang", pp: "sung", ing: "singing", zh: "唱", irregular: true },
  { id: "fly", base: "fly", past: "flew", pp: "flown", ing: "flying", zh: "飞", irregular: true },
  { id: "wear", base: "wear", past: "wore", pp: "worn", ing: "wearing", zh: "穿", irregular: true },
  { id: "break", base: "break", past: "broke", pp: "broken", ing: "breaking", zh: "打破", irregular: true },
  { id: "choose", base: "choose", past: "chose", pp: "chosen", ing: "choosing", zh: "选择", irregular: true },
  { id: "forget", base: "forget", past: "forgot", pp: "forgotten", ing: "forgetting", zh: "忘记", irregular: true, note: "-ing 双写 t：forgetting。" },
  { id: "send", base: "send", past: "sent", pp: "sent", ing: "sending", zh: "送、寄", irregular: true },
  { id: "spend", base: "spend", past: "spent", pp: "spent", ing: "spending", zh: "花费、度过", irregular: true },
  { id: "build", base: "build", past: "built", pp: "built", ing: "building", zh: "建造", irregular: true },
  { id: "pay", base: "pay", past: "paid", pp: "paid", ing: "paying", zh: "付钱", irregular: true },
  { id: "sell", base: "sell", past: "sold", pp: "sold", ing: "selling", zh: "卖", irregular: true },
  { id: "cut", base: "cut", past: "cut", pp: "cut", ing: "cutting", zh: "切", irregular: true, note: "三个主要形式拼写都是 cut。-ing 双写 t。" },
  { id: "shut", base: "shut", past: "shut", pp: "shut", ing: "shutting", zh: "关", irregular: true, note: "过去式和过去分词不变。-ing 双写 t：shutting。" },
  { id: "sweep", base: "sweep", past: "swept", pp: "swept", ing: "sweeping", zh: "扫", irregular: true },
  { id: "win", base: "win", past: "won", pp: "won", ing: "winning", zh: "赢", irregular: true, note: "-ing 双写 n：winning。" },
  { id: "lose", base: "lose", past: "lost", pp: "lost", ing: "losing", zh: "丢失、输", irregular: true },
  { id: "draw", base: "draw", past: "drew", pp: "drawn", ing: "drawing", zh: "画", irregular: true },
  { id: "drive", base: "drive", past: "drove", pp: "driven", ing: "driving", zh: "开车", irregular: true },
  { id: "ride", base: "ride", past: "rode", pp: "ridden", ing: "riding", zh: "骑", irregular: true },
  { id: "fall", base: "fall", past: "fell", pp: "fallen", ing: "falling", zh: "落下", irregular: true },
  { id: "throw", base: "throw", past: "threw", pp: "thrown", ing: "throwing", zh: "扔", irregular: true },
  { id: "grow", base: "grow", past: "grew", pp: "grown", ing: "growing", zh: "生长", irregular: true },
  { id: "become", base: "become", past: "became", pp: "become", ing: "becoming", zh: "成为", irregular: true },
  { id: "show", base: "show", past: "showed", pp: ["shown", "showed"], ing: "showing", zh: "给……看", irregular: true, note: "过去分词英式常用 shown，showed 也可以。" },
  { id: "learn", base: "learn", past: ["learnt", "learned"], pp: ["learnt", "learned"], ing: "learning", zh: "学习", irregular: true, note: "英式 learnt，美式 learned，两种都对。" },
  { id: "burn", base: "burn", past: ["burnt", "burned"], pp: ["burnt", "burned"], ing: "burning", zh: "燃烧", irregular: true, note: "英式 burnt，美式 burned，两种都对。" },
  { id: "dream", base: "dream", past: ["dreamt", "dreamed"], pp: ["dreamt", "dreamed"], ing: "dreaming", zh: "做梦", irregular: true, note: "英式 dreamt，美式 dreamed，两种都对。" },
  { id: "spell", base: "spell", past: ["spelt", "spelled"], pp: ["spelt", "spelled"], ing: "spelling", zh: "拼写", irregular: true, note: "英式 spelt，美式 spelled，两种都对。" },
  { id: "smell", base: "smell", past: ["smelt", "smelled"], pp: ["smelt", "smelled"], ing: "smelling", zh: "闻", irregular: true, note: "英式 smelt，美式 smelled，两种都对。" },
  { id: "light", base: "light", past: ["lit", "lighted"], pp: ["lit", "lighted"], ing: "lighting", zh: "点亮", irregular: true, note: "lit 和 lighted 都可以。" },
  { id: "mean", base: "mean", past: "meant", pp: "meant", ing: "meaning", zh: "意思是", irregular: true },
  { id: "lie-down", base: "lie", past: "lay", pp: "lain", ing: "lying", zh: "躺", irregular: true, note: "躺：lie → lay → lain → lying。说谎是另一条，规则变化 lied / lied。" },
  { id: "lie-say", base: "lie", past: "lied", pp: "lied", ing: "lying", zh: "说谎", irregular: false, note: "说谎是规则动词。躺才是 lie → lay → lain。-ing 都是 lying。" },

  { id: "look", base: "look", past: "looked", pp: "looked", ing: "looking", zh: "看", irregular: false },
  { id: "open", base: "open", past: "opened", pp: "opened", ing: "opening", zh: "打开", irregular: false },
  { id: "clean", base: "clean", past: "cleaned", pp: "cleaned", ing: "cleaning", zh: "打扫、弄干净", irregular: false },
  { id: "wash", base: "wash", past: "washed", pp: "washed", ing: "washing", zh: "洗", irregular: false },
  { id: "type", base: "type", past: "typed", pp: "typed", ing: "typing", zh: "打字", irregular: false, note: "去 e 再加 -ing：typing。过去式只加 -d：typed。" },
  { id: "sharpen", base: "sharpen", past: "sharpened", pp: "sharpened", ing: "sharpening", zh: "削尖", irregular: false },
  { id: "empty", base: "empty", past: "emptied", pp: "emptied", ing: "emptying", zh: "倒空", irregular: false, note: "辅音 + y：过去式 y 改 i 加 -ed（emptied）。-ing 保留 y（emptying）。" },
  { id: "dust", base: "dust", past: "dusted", pp: "dusted", ing: "dusting", zh: "掸掉灰尘", irregular: false },
  { id: "air", base: "air", past: "aired", pp: "aired", ing: "airing", zh: "使通风", irregular: false },
  { id: "wait", base: "wait", past: "waited", pp: "waited", ing: "waiting", zh: "等", irregular: false },
  { id: "jump", base: "jump", past: "jumped", pp: "jumped", ing: "jumping", zh: "跳", irregular: false },
  { id: "walk", base: "walk", past: "walked", pp: "walked", ing: "walking", zh: "走", irregular: false },
  { id: "cook", base: "cook", past: "cooked", pp: "cooked", ing: "cooking", zh: "做饭", irregular: false },
  { id: "climb", base: "climb", past: "climbed", pp: "climbed", ing: "climbing", zh: "爬", irregular: false },
  { id: "work", base: "work", past: "worked", pp: "worked", ing: "working", zh: "工作", irregular: false },
  { id: "live", base: "live", past: "lived", pp: "lived", ing: "living", zh: "住、生活", irregular: false, note: "去 e：living。过去式 lived。" },
  { id: "like", base: "like", past: "liked", pp: "liked", ing: "liking", zh: "喜欢", irregular: false },
  { id: "want", base: "want", past: "wanted", pp: "wanted", ing: "wanting", zh: "想要", irregular: false },
  { id: "need", base: "need", past: "needed", pp: "needed", ing: "needing", zh: "需要", irregular: false },
  { id: "play", base: "play", past: "played", pp: "played", ing: "playing", zh: "玩", irregular: false, note: "y 前面是元音字母，所以不改 i：played / playing。" },
  { id: "stay", base: "stay", past: "stayed", pp: "stayed", ing: "staying", zh: "停留", irregular: false },
  { id: "study", base: "study", past: "studied", pp: "studied", ing: "studying", zh: "学习", irregular: false, note: "辅音 + y：studied。-ing 仍是 studying。" },
  { id: "carry", base: "carry", past: "carried", pp: "carried", ing: "carrying", zh: "搬、携带", irregular: false, note: "辅音 + y：carried。-ing 仍是 carrying。" },
  { id: "stop", base: "stop", past: "stopped", pp: "stopped", ing: "stopping", zh: "停止", irregular: false, note: "重读闭音节，双写 p：stopped / stopping。" },
  { id: "drop", base: "drop", past: "dropped", pp: "dropped", ing: "dropping", zh: "掉下", irregular: false, note: "双写 p：dropped / dropping。" },
  { id: "plan", base: "plan", past: "planned", pp: "planned", ing: "planning", zh: "计划", irregular: false, note: "双写 n：planned / planning。" },
  { id: "visit", base: "visit", past: "visited", pp: "visited", ing: "visiting", zh: "拜访", irregular: false },
  { id: "listen", base: "listen", past: "listened", pp: "listened", ing: "listening", zh: "听", irregular: false },
  { id: "watch", base: "watch", past: "watched", pp: "watched", ing: "watching", zh: "观看", irregular: false },
  { id: "start", base: "start", past: "started", pp: "started", ing: "starting", zh: "开始", irregular: false },
  { id: "ask", base: "ask", past: "asked", pp: "asked", ing: "asking", zh: "问", irregular: false },
  { id: "answer", base: "answer", past: "answered", pp: "answered", ing: "answering", zh: "回答", irregular: false },
  { id: "call", base: "call", past: "called", pp: "called", ing: "calling", zh: "打电话、叫", irregular: false },
  { id: "turn", base: "turn", past: "turned", pp: "turned", ing: "turning", zh: "转", irregular: false },
  { id: "close", base: "close", past: "closed", pp: "closed", ing: "closing", zh: "关闭", irregular: false },
  { id: "use", base: "use", past: "used", pp: "used", ing: "using", zh: "使用", irregular: false },
  { id: "love", base: "love", past: "loved", pp: "loved", ing: "loving", zh: "爱", irregular: false },
  { id: "hope", base: "hope", past: "hoped", pp: "hoped", ing: "hoping", zh: "希望", irregular: false },
  { id: "arrive", base: "arrive", past: "arrived", pp: "arrived", ing: "arriving", zh: "到达", irregular: false },
  { id: "tidy", base: "tidy", past: "tidied", pp: "tidied", ing: "tidying", zh: "整理", irregular: false, note: "辅音 + y：tidied。" },
  { id: "die", base: "die", past: "died", pp: "died", ing: "dying", zh: "死", irregular: false, note: "ie 结尾加 -ing：把 ie 换成 y，dying。" },
  { id: "travel", base: "travel", past: ["travelled", "traveled"], pp: ["travelled", "traveled"], ing: ["travelling", "traveling"], zh: "旅行", irregular: false, note: "英式双写 l：travelled / travelling。美式一个 l：traveled / traveling。" },
  { id: "paint", base: "paint", past: "painted", pp: "painted", ing: "painting", zh: "上漆，涂", irregular: false }
];

window.NCE_VERB_RULES = [
  {
    title: "一般情况：直接加 -ed / -ing",
    points: [
      ["-ed", "look → looked，open → opened，wait → waited"],
      ["-ing", "look → looking，open → opening，wait → waiting"],
      ["清辅音后", "-ed 读轻音 /t/，例如 looked、walked。浊辅音或元音后读 /d/，例如 opened、played"]
    ],
    mistakes: ["不要漏掉 e：✗ lookd → ✓ looked"]
  },
  {
    title: "去掉不发音的 e",
    points: [
      ["加 -ing", "先去掉 e：make → making，write → writing，come → coming，type → typing"],
      ["加 -ed", "通常只加 -d：live → lived，type → typed，hope → hoped"]
    ],
    mistakes: ["✗ makeing / writeing → ✓ making / writing"]
  },
  {
    title: "双写末尾辅音",
    points: [
      ["什么时候双写", "重读闭音节，词尾是「一个元音字母 + 一个辅音字母」"],
      ["-ing", "run → running，sit → sitting，swim → swimming，put → putting"],
      ["-ed", "stop → stopped，drop → dropped，plan → planned"]
    ],
    mistakes: ["✗ runing / stoped → ✓ running / stopped", "词尾已经是两个辅音时不双写：✗ startted → ✓ started"]
  },
  {
    title: "辅音 + y，改成 i",
    points: [
      ["加 -ed", "y 改成 i 再加 -ed：carry → carried，study → studied，empty → emptied"],
      ["加 -ing", "y 保留：carry → carrying，study → studying，empty → emptying"],
      ["元音 + y", "y 不变：play → played / playing，stay → stayed"]
    ],
    mistakes: ["✗ carryed → ✓ carried", "✗ empied（少了 t）→ ✓ emptied"]
  },
  {
    title: "ie 变成 ying",
    points: [
      ["规则", "以 ie 结尾，加 -ing 时把 ie 换成 y"],
      ["例子", "lie → lying，die → dying"]
    ],
    mistakes: ["✗ lieing → ✓ lying", "躺和说谎的 -ing 都是 lying，但过去式不同：躺 lay，说谎 lied"]
  }
];
