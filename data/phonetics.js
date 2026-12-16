/**
 * 音标 · 中国课堂常用的英式 48 音
 *
 * 20 个元音 = 12 个单元音（5 个长元音 + 7 个短元音）+ 8 个双元音
 * 28 个辅音 = 10 对清浊辅音 + 8 个其他辅音
 * /tr/ /dr/ /ts/ /dz/ 在国际音标里有时只算辅音连缀，国内教材把它们单列，这里跟教材走。
 *
 * 每一项：
 *   ipa        音标，不带斜线
 *   group      长元音 / 短元音 / 双元音 / 清浊成对 / 其他辅音
 *   voice      仅清浊成对使用："清" 或 "浊"
 *   partner    成对的另一个音，例如 p 的 partner 是 b
 *   tip        口型、舌位，给学生看的中文说明
 *   spellings  这个音常见的拼写
 *   contrast   可选。和另一个音对比，附最小对立体
 *   examples   3–4 个例词。例词旁的喇叭读单词。
 *              音素本身的录音在 audio/ipa/。没有录音的音，点击后改播第一个例词。
 *
 * 追加例词：往 examples 里加 { word, ipa, spelling }。
 * NCE_MIN_PAIRS 是听音选词用的最小对立体，words 必须是两个英语单词。
 */

window.NCE_IPA = [
  {
    ipa: "iː", group: "长元音", spellings: "ee, ea, e, ie, ey",
    tip: "嘴角向两边拉开，像轻轻微笑。舌前部抬高，靠近上齿龈，声音拉长。比汉语「衣」更紧、更长。",
    contrast: { ipa: "ɪ", note: "/iː/ 长而紧，/ɪ/ 短而松。嘴角不要一样大。", pairs: [["sheep", "ship"], ["leave", "live"]] },
    examples: [
      { word: "sheep", ipa: "/ʃiːp/", spelling: "ee" },
      { word: "tree", ipa: "/triː/", spelling: "ee" },
      { word: "these", ipa: "/ðiːz/", spelling: "e" },
      { word: "read", ipa: "/riːd/", spelling: "ea" }
    ]
  },
  {
    ipa: "ɜː", group: "长元音", spellings: "ir, er, ur, or",
    tip: "嘴微张，嘴唇不要圆，也不要往两边拉。舌身放平，舌中部略抬，声音拉长。英式里这个音很稳，美式常卷舌。",
    contrast: { ipa: "ə", note: "/ɜː/ 出现在重读音节，又长又清楚；/ə/ 又短又轻，只在非重读音节。", pairs: [["bird", "about"], ["work", "teacher"]] },
    examples: [
      { word: "bird", ipa: "/bɜːd/", spelling: "ir" },
      { word: "girl", ipa: "/gɜːl/", spelling: "ir" },
      { word: "work", ipa: "/wɜːk/", spelling: "or" },
      { word: "nurse", ipa: "/nɜːs/", spelling: "ur" }
    ]
  },
  {
    ipa: "ɑː", group: "长元音", spellings: "ar, a, ear, al",
    tip: "嘴巴张大，下巴放松往下。舌身放低并后缩，像医生让你发「啊」并且拉长。英式 class、ask、bath 常读这个音。",
    contrast: { ipa: "ʌ", note: "/ɑː/ 更靠后、更长；/ʌ/ 又短又靠前，嘴张得没那么大。", pairs: [["cart", "cut"], ["heart", "hut"]] },
    examples: [
      { word: "car", ipa: "/kɑː/", spelling: "ar" },
      { word: "father", ipa: "/ˈfɑːðə/", spelling: "a" },
      { word: "class", ipa: "/klɑːs/", spelling: "a" },
      { word: "heart", ipa: "/hɑːt/", spelling: "ear" }
    ]
  },
  {
    ipa: "ɔː", group: "长元音", spellings: "or, al, aw, au, oor",
    tip: "嘴唇收圆，略向前突。舌后部抬起，声音拉长。先把嘴做成小圆，再发声。",
    contrast: { ipa: "ɒ", note: "/ɔː/ 嘴唇更圆、声音更长；/ɒ/ 又短又开，是英式里常见的短 o。", pairs: [["port", "pot"], ["short", "shot"]] },
    examples: [
      { word: "door", ipa: "/dɔː/", spelling: "oor" },
      { word: "horse", ipa: "/hɔːs/", spelling: "or" },
      { word: "short", ipa: "/ʃɔːt/", spelling: "or" },
      { word: "ball", ipa: "/bɔːl/", spelling: "al" }
    ]
  },
  {
    ipa: "uː", group: "长元音", spellings: "oo, u, ue, ew, o",
    tip: "嘴唇收成很小的圆，用力向前突出。舌后部抬高，声音拉长。比汉语「乌」更圆、更长。",
    contrast: { ipa: "ʊ", note: "/uː/ 又圆又长；/ʊ/ 又短又松，book、good 里的 oo 就是短音。", pairs: [["pool", "pull"], ["fool", "full"]] },
    examples: [
      { word: "food", ipa: "/fuːd/", spelling: "oo" },
      { word: "school", ipa: "/skuːl/", spelling: "oo" },
      { word: "blue", ipa: "/bluː/", spelling: "ue" },
      { word: "two", ipa: "/tuː/", spelling: "wo" }
    ]
  },

  {
    ipa: "ɪ", group: "短元音", spellings: "i, y, e, ui",
    tip: "嘴角稍向两边，但比 /iː/ 松。舌前部抬起，高度更低，声音短促。不要发成汉语「衣」。",
    contrast: { ipa: "iː", note: "短、松是 /ɪ/，长、紧是 /iː/。this 对 these，ship 对 sheep。", pairs: [["ship", "sheep"], ["sit", "seat"]] },
    examples: [
      { word: "ship", ipa: "/ʃɪp/", spelling: "i" },
      { word: "sit", ipa: "/sɪt/", spelling: "i" },
      { word: "this", ipa: "/ðɪs/", spelling: "i" },
      { word: "English", ipa: "/ˈɪŋɡlɪʃ/", spelling: "E" }
    ]
  },
  {
    ipa: "e", group: "短元音", spellings: "e, ea, a",
    tip: "嘴半开，比 /ɪ/ 更开，比 /æ/ 更闭。舌前部抬到中等高度，嘴角放松，声音短。",
    contrast: { ipa: "æ", note: "/e/ 嘴张得较小；/æ/ 嘴张得更大，舌更低。bed 对 bad。", pairs: [["bed", "bad"], ["pen", "pan"]] },
    examples: [
      { word: "bed", ipa: "/bed/", spelling: "e" },
      { word: "pen", ipa: "/pen/", spelling: "e" },
      { word: "head", ipa: "/hed/", spelling: "ea" },
      { word: "many", ipa: "/ˈmeni/", spelling: "a" }
    ]
  },
  {
    ipa: "æ", group: "短元音", spellings: "a",
    tip: "嘴巴张大，嘴角向两边。舌前部放低，声音短而亮。英式 cat、bag 的 a 就是这个音。",
    contrast: { ipa: "e", note: "嘴张得比 /e/ 大。把 pen 的嘴再张开一点就是 pan。", pairs: [["bad", "bed"], ["pan", "pen"]] },
    examples: [
      { word: "cat", ipa: "/kæt/", spelling: "a" },
      { word: "bag", ipa: "/bæɡ/", spelling: "a" },
      { word: "hand", ipa: "/hænd/", spelling: "a" },
      { word: "apple", ipa: "/ˈæpl/", spelling: "a" }
    ]
  },
  {
    ipa: "ɒ", group: "短元音", spellings: "o, a",
    tip: "英式特有的短圆唇音。嘴巴张开并收圆，舌后部放低，声音短促。美式常把 hot、dog 读成 /ɑː/。",
    contrast: { ipa: "ɔː", note: "/ɒ/ 短、嘴更开；/ɔː/ 长、嘴唇更圆更突。pot 对 port。", pairs: [["pot", "port"], ["shot", "short"]] },
    examples: [
      { word: "hot", ipa: "/hɒt/", spelling: "o" },
      { word: "dog", ipa: "/dɒɡ/", spelling: "o" },
      { word: "box", ipa: "/bɒks/", spelling: "o" },
      { word: "watch", ipa: "/wɒtʃ/", spelling: "a" }
    ]
  },
  {
    ipa: "ʌ", group: "短元音", spellings: "u, o, ou",
    tip: "嘴巴半开，嘴唇不圆。舌中部放低，声音短、有力。不要发成很靠后的「啊」。",
    contrast: { ipa: "ɑː", note: "/ʌ/ 又短又靠前；/ɑː/ 又长又靠后。cut 对 cart。", pairs: [["cut", "cart"], ["hut", "heart"]] },
    examples: [
      { word: "cup", ipa: "/kʌp/", spelling: "u" },
      { word: "bus", ipa: "/bʌs/", spelling: "u" },
      { word: "son", ipa: "/sʌn/", spelling: "o" },
      { word: "come", ipa: "/kʌm/", spelling: "o" }
    ]
  },
  {
    ipa: "ʊ", group: "短元音", spellings: "oo, u, oul",
    tip: "嘴唇略圆，比 /uː/ 松、不那么往前突。舌后部抬起，声音短。book 不要读成「布克」那么长。",
    contrast: { ipa: "uː", note: "短而松是 /ʊ/，长而圆是 /uː/。pull 对 pool，full 对 fool。", pairs: [["pull", "pool"], ["full", "fool"]] },
    examples: [
      { word: "book", ipa: "/bʊk/", spelling: "oo" },
      { word: "good", ipa: "/ɡʊd/", spelling: "oo" },
      { word: "put", ipa: "/pʊt/", spelling: "u" },
      { word: "look", ipa: "/lʊk/", spelling: "oo" }
    ]
  },
  {
    ipa: "ə", group: "短元音", spellings: "a, e, o, er, or, u",
    tip: "弱读里最常见的音，又短又轻，嘴巴几乎不用力。只出现在非重读音节，about 的第一个音、teacher 的词尾都是它。",
    contrast: { ipa: "ɜː", note: "/ə/ 轻轻带过；同一个口型如果又长又重，就是 /ɜː/。", pairs: [["about", "bird"], ["teacher", "work"]] },
    examples: [
      { word: "about", ipa: "/əˈbaʊt/", spelling: "a" },
      { word: "teacher", ipa: "/ˈtiːtʃə/", spelling: "er" },
      { word: "police", ipa: "/pəˈliːs/", spelling: "o" },
      { word: "banana", ipa: "/bəˈnɑːnə/", spelling: "a" }
    ]
  },

  {
    ipa: "eɪ", group: "双元音", spellings: "a, ay, ai, ey, ea",
    tip: "从 /e/ 滑向 /ɪ/。嘴由半开收到略闭，一个音里要有滑动，不要分成两个音节。",
    examples: [
      { word: "day", ipa: "/deɪ/", spelling: "ay" },
      { word: "face", ipa: "/feɪs/", spelling: "a-e" },
      { word: "rain", ipa: "/reɪn/", spelling: "ai" },
      { word: "they", ipa: "/ðeɪ/", spelling: "ey" }
    ]
  },
  {
    ipa: "aɪ", group: "双元音", spellings: "i, y, igh, ie",
    tip: "从张大的 /a/ 滑向 /ɪ/。下颌先放低，再轻轻抬起。my、time、like 都是这个音。",
    examples: [
      { word: "my", ipa: "/maɪ/", spelling: "y" },
      { word: "time", ipa: "/taɪm/", spelling: "i-e" },
      { word: "like", ipa: "/laɪk/", spelling: "i-e" },
      { word: "sky", ipa: "/skaɪ/", spelling: "y" }
    ]
  },
  {
    ipa: "ɔɪ", group: "双元音", spellings: "oy, oi",
    tip: "从圆唇的 /ɔ/ 滑向 /ɪ/。嘴唇先圆，再向两边松开。boy、coin 就是这样滑过去。",
    examples: [
      { word: "boy", ipa: "/bɔɪ/", spelling: "oy" },
      { word: "toy", ipa: "/tɔɪ/", spelling: "oy" },
      { word: "coin", ipa: "/kɔɪn/", spelling: "oi" },
      { word: "voice", ipa: "/vɔɪs/", spelling: "oi" }
    ]
  },
  {
    ipa: "əʊ", group: "双元音", spellings: "o, oa, ow, oe",
    tip: "英式从 /ə/ 滑向 /ʊ/，嘴唇渐渐收圆。美式常写成 /oʊ/，起点更圆。go、home、boat 用这个音。",
    examples: [
      { word: "go", ipa: "/ɡəʊ/", spelling: "o" },
      { word: "home", ipa: "/həʊm/", spelling: "o-e" },
      { word: "boat", ipa: "/bəʊt/", spelling: "oa" },
      { word: "show", ipa: "/ʃəʊ/", spelling: "ow" }
    ]
  },
  {
    ipa: "aʊ", group: "双元音", spellings: "ow, ou",
    tip: "从张大的 /a/ 滑向 /ʊ/。嘴巴由大变圆。now、house、down 不要读成一个平平的「奥」。",
    examples: [
      { word: "now", ipa: "/naʊ/", spelling: "ow" },
      { word: "house", ipa: "/haʊs/", spelling: "ou" },
      { word: "down", ipa: "/daʊn/", spelling: "ow" },
      { word: "out", ipa: "/aʊt/", spelling: "ou" }
    ]
  },
  {
    ipa: "ɪə", group: "双元音", spellings: "ere, ear, eer, ea",
    tip: "从 /ɪ/ 滑向 /ə/。先发短 i，再轻轻放松。here、ear、beer 是这一组。",
    contrast: { ipa: "eə", note: "起点不同：/ɪə/ 从短 i 开始（here），/eə/ 从 /e/ 开始（hair）。", pairs: [["here", "hair"], ["beer", "bear"]] },
    examples: [
      { word: "here", ipa: "/hɪə/", spelling: "ere" },
      { word: "ear", ipa: "/ɪə/", spelling: "ear" },
      { word: "idea", ipa: "/aɪˈdɪə/", spelling: "ea" },
      { word: "beer", ipa: "/bɪə/", spelling: "eer" }
    ]
  },
  {
    ipa: "eə", group: "双元音", spellings: "air, are, ere, ear",
    tip: "从 /e/ 滑向 /ə/。嘴先半开，再放松。hair、care、there 是这一组。有的词典现在把这个音并成 /eə/ 或更开的音，初学按滑动来记。",
    contrast: { ipa: "ɪə", note: "hair 对 here，bear 对 beer。先张嘴的是 /eə/。", pairs: [["hair", "here"], ["bear", "beer"]] },
    examples: [
      { word: "hair", ipa: "/heə/", spelling: "air" },
      { word: "there", ipa: "/ðeə/", spelling: "ere" },
      { word: "care", ipa: "/keə/", spelling: "are" },
      { word: "bear", ipa: "/beə/", spelling: "ear" }
    ]
  },
  {
    ipa: "ʊə", group: "双元音", spellings: "ure, our, oor",
    tip: "从 /ʊ/ 滑向 /ə/。先轻轻圆唇，再放松。tour、pure 按这个音读。当代英式里 poor、sure 也常读成 /ɔː/，两种都听得懂。",
    examples: [
      { word: "tour", ipa: "/tʊə/", spelling: "our" },
      { word: "pure", ipa: "/pjʊə/", spelling: "ure" },
      { word: "sure", ipa: "/ʃʊə/", spelling: "ure" },
      { word: "poor", ipa: "/pʊə/", spelling: "oor" }
    ]
  },

  {
    ipa: "p", group: "清浊成对", voice: "清", partner: "b", spellings: "p, pp",
    tip: "双唇闭紧，气流憋住，再突然张开。声带不振动。词首送气较强，可以在嘴前放一张纸，纸会动。",
    examples: [
      { word: "pen", ipa: "/pen/", spelling: "p" },
      { word: "map", ipa: "/mæp/", spelling: "p" },
      { word: "apple", ipa: "/ˈæpl/", spelling: "pp" },
      { word: "put", ipa: "/pʊt/", spelling: "p" }
    ]
  },
  {
    ipa: "b", group: "清浊成对", voice: "浊", partner: "p", spellings: "b, bb",
    tip: "口型和 /p/ 一样，双唇闭住再张开。声带要振动，送气很弱。用手摸喉咙，能感到震动。",
    examples: [
      { word: "book", ipa: "/bʊk/", spelling: "b" },
      { word: "job", ipa: "/dʒɒb/", spelling: "b" },
      { word: "table", ipa: "/ˈteɪbl/", spelling: "b" },
      { word: "boy", ipa: "/bɔɪ/", spelling: "b" }
    ]
  },
  {
    ipa: "t", group: "清浊成对", voice: "清", partner: "d", spellings: "t, tt",
    tip: "舌尖抵住上齿龈，气流突然冲开。声带不振动，词首送气。不要读成汉语「特」那么重的摩擦。",
    examples: [
      { word: "tea", ipa: "/tiː/", spelling: "t" },
      { word: "sit", ipa: "/sɪt/", spelling: "t" },
      { word: "water", ipa: "/ˈwɔːtə/", spelling: "t" },
      { word: "letter", ipa: "/ˈletə/", spelling: "tt" }
    ]
  },
  {
    ipa: "d", group: "清浊成对", voice: "浊", partner: "t", spellings: "d, dd",
    tip: "舌尖同样抵上齿龈，再放开。声带振动，送气弱。dog 的开头要响，不要发成清音 t。",
    examples: [
      { word: "dog", ipa: "/dɒɡ/", spelling: "d" },
      { word: "bed", ipa: "/bed/", spelling: "d" },
      { word: "door", ipa: "/dɔː/", spelling: "d" },
      { word: "ladder", ipa: "/ˈlædə/", spelling: "dd" }
    ]
  },
  {
    ipa: "k", group: "清浊成对", voice: "清", partner: "g", spellings: "k, c, ck, ch",
    tip: "舌后部抵住软腭，突然放开。声带不振动，送气。cat 的 c、book 的 k、school 的 ch 都是这个音。",
    examples: [
      { word: "cat", ipa: "/kæt/", spelling: "c" },
      { word: "book", ipa: "/bʊk/", spelling: "k" },
      { word: "school", ipa: "/skuːl/", spelling: "ch" },
      { word: "back", ipa: "/bæk/", spelling: "ck" }
    ]
  },
  {
    ipa: "g", group: "清浊成对", voice: "浊", partner: "k", spellings: "g, gg, gu",
    tip: "口型和 /k/ 相同，舌后部抵软腭再放开。声带振动。go、bag 的 g 不要读成清音。",
    examples: [
      { word: "go", ipa: "/ɡəʊ/", spelling: "g" },
      { word: "bag", ipa: "/bæɡ/", spelling: "g" },
      { word: "girl", ipa: "/gɜːl/", spelling: "g" },
      { word: "egg", ipa: "/eɡ/", spelling: "gg" }
    ]
  },
  {
    ipa: "f", group: "清浊成对", voice: "清", partner: "v", spellings: "f, ff, ph, gh",
    tip: "上齿轻轻咬住下唇内侧，气流从唇齿间挤出去。声带不振动。photo 的 ph 也读这个音。",
    examples: [
      { word: "five", ipa: "/faɪv/", spelling: "f" },
      { word: "off", ipa: "/ɒf/", spelling: "ff" },
      { word: "photo", ipa: "/ˈfəʊtəʊ/", spelling: "ph" },
      { word: "laugh", ipa: "/lɑːf/", spelling: "gh" }
    ]
  },
  {
    ipa: "v", group: "清浊成对", voice: "浊", partner: "f", spellings: "v, ve",
    tip: "口型和 /f/ 一样，上齿轻咬下唇。声带要振动。very 不要读成 very 的「w」或者清音 f。",
    examples: [
      { word: "very", ipa: "/ˈveri/", spelling: "v" },
      { word: "love", ipa: "/lʌv/", spelling: "ve" },
      { word: "of", ipa: "/ɒv/", spelling: "f" },
      { word: "village", ipa: "/ˈvɪlɪdʒ/", spelling: "v" }
    ]
  },
  {
    ipa: "s", group: "清浊成对", voice: "清", partner: "z", spellings: "s, ss, c, ce",
    tip: "舌尖靠近上齿龈，留一条小缝，气流摩擦而出。声带不振动。像「丝」，但舌不要伸到齿外。",
    examples: [
      { word: "see", ipa: "/siː/", spelling: "s" },
      { word: "bus", ipa: "/bʌs/", spelling: "s" },
      { word: "city", ipa: "/ˈsɪti/", spelling: "c" },
      { word: "class", ipa: "/klɑːs/", spelling: "ss" }
    ]
  },
  {
    ipa: "z", group: "清浊成对", voice: "浊", partner: "s", spellings: "z, zz, s, se",
    tip: "口型和 /s/ 相同，声带振动。zoo 是浊音；is、please 词尾的 s 也常常读 /z/。",
    examples: [
      { word: "zoo", ipa: "/zuː/", spelling: "z" },
      { word: "is", ipa: "/ɪz/", spelling: "s" },
      { word: "please", ipa: "/pliːz/", spelling: "se" },
      { word: "buzz", ipa: "/bʌz/", spelling: "zz" }
    ]
  },
  {
    ipa: "θ", group: "清浊成对", voice: "清", partner: "ð", spellings: "th",
    tip: "舌尖轻伸到上下齿之间，气流从舌齿间送出。声带不振动。不要用 /s/ 代替。think、three、bath 都是这个清音。",
    examples: [
      { word: "think", ipa: "/θɪŋk/", spelling: "th" },
      { word: "three", ipa: "/θriː/", spelling: "th" },
      { word: "bath", ipa: "/bɑːθ/", spelling: "th" },
      { word: "mouth", ipa: "/maʊθ/", spelling: "th" }
    ]
  },
  {
    ipa: "ð", group: "清浊成对", voice: "浊", partner: "θ", spellings: "th",
    tip: "舌尖同样轻放在上下齿之间，声带振动。this、they、mother 是浊音。同一个 th，清浊要分开记。",
    examples: [
      { word: "this", ipa: "/ðɪs/", spelling: "th" },
      { word: "they", ipa: "/ðeɪ/", spelling: "th" },
      { word: "mother", ipa: "/ˈmʌðə/", spelling: "th" },
      { word: "there", ipa: "/ðeə/", spelling: "th" }
    ]
  },
  {
    ipa: "ʃ", group: "清浊成对", voice: "清", partner: "ʒ", spellings: "sh, ti, ci, s",
    tip: "双唇略向前突，舌面前部抬向硬腭，气流摩擦。像让人安静时的「嘘」。声带不振动。",
    examples: [
      { word: "she", ipa: "/ʃiː/", spelling: "sh" },
      { word: "ship", ipa: "/ʃɪp/", spelling: "sh" },
      { word: "English", ipa: "/ˈɪŋɡlɪʃ/", spelling: "sh" },
      { word: "station", ipa: "/ˈsteɪʃn/", spelling: "ti" }
    ]
  },
  {
    ipa: "ʒ", group: "清浊成对", voice: "浊", partner: "ʃ", spellings: "s, ge, si",
    tip: "口型和 /ʃ/ 一样，声带振动。英语里这个音不多，常出现在词中：usually、pleasure、vision。",
    examples: [
      { word: "usually", ipa: "/ˈjuːʒuəli/", spelling: "s" },
      { word: "pleasure", ipa: "/ˈpleʒə/", spelling: "s" },
      { word: "vision", ipa: "/ˈvɪʒn/", spelling: "si" },
      { word: "measure", ipa: "/ˈmeʒə/", spelling: "s" }
    ]
  },
  {
    ipa: "tʃ", group: "清浊成对", voice: "清", partner: "dʒ", spellings: "ch, tch, t",
    tip: "先用舌尖堵住气流，再放开摩擦，是 /t/ 和 /ʃ/ 连在一起。声带不振动。类似汉语「吃」的声母，但嘴唇更圆一点。",
    examples: [
      { word: "chair", ipa: "/tʃeə/", spelling: "ch" },
      { word: "watch", ipa: "/wɒtʃ/", spelling: "tch" },
      { word: "teacher", ipa: "/ˈtiːtʃə/", spelling: "ch" },
      { word: "picture", ipa: "/ˈpɪktʃə/", spelling: "t" }
    ]
  },
  {
    ipa: "dʒ", group: "清浊成对", voice: "浊", partner: "tʃ", spellings: "j, g, ge, dge",
    tip: "口型和 /tʃ/ 相同，声带振动。job、orange、page 的开头或词尾常是这个音。",
    examples: [
      { word: "job", ipa: "/dʒɒb/", spelling: "j" },
      { word: "orange", ipa: "/ˈɒrɪndʒ/", spelling: "ge" },
      { word: "page", ipa: "/peɪdʒ/", spelling: "ge" },
      { word: "bridge", ipa: "/brɪdʒ/", spelling: "dge" }
    ]
  },
  {
    ipa: "tr", group: "清浊成对", voice: "清", partner: "dr", spellings: "tr",
    tip: "舌尖抵上齿龈后部，双唇略圆，气流冲出。声带不振动。中国教材把 tree、train 开头的 tr 单列成一个音。",
    examples: [
      { word: "tree", ipa: "/triː/", spelling: "tr" },
      { word: "train", ipa: "/treɪn/", spelling: "tr" },
      { word: "try", ipa: "/traɪ/", spelling: "tr" },
      { word: "travel", ipa: "/ˈtrævl/", spelling: "tr" }
    ]
  },
  {
    ipa: "dr", group: "清浊成对", voice: "浊", partner: "tr", spellings: "dr",
    tip: "口型和 /tr/ 一样，声带振动。drink、dress、drive 的开头就是这个音。",
    examples: [
      { word: "drink", ipa: "/drɪŋk/", spelling: "dr" },
      { word: "dress", ipa: "/dres/", spelling: "dr" },
      { word: "drive", ipa: "/draɪv/", spelling: "dr" },
      { word: "children", ipa: "/ˈtʃɪldrən/", spelling: "dr" }
    ]
  },
  {
    ipa: "ts", group: "清浊成对", voice: "清", partner: "dz", spellings: "ts, tes",
    tip: "先发 /t/，紧接着挤出 /s/，又短又轻。声带不振动。多在词尾：cats、sits、boots。",
    examples: [
      { word: "cats", ipa: "/kæts/", spelling: "ts" },
      { word: "sits", ipa: "/sɪts/", spelling: "ts" },
      { word: "boots", ipa: "/buːts/", spelling: "ts" },
      { word: "its", ipa: "/ɪts/", spelling: "ts" }
    ]
  },
  {
    ipa: "dz", group: "清浊成对", voice: "浊", partner: "ts", spellings: "ds, des",
    tip: "先发 /d/，再接浊音 /z/。声带振动。beds、cards、friends 的词尾就是这个音。",
    examples: [
      { word: "beds", ipa: "/bedz/", spelling: "ds" },
      { word: "cards", ipa: "/kɑːdz/", spelling: "ds" },
      { word: "friends", ipa: "/frendz/", spelling: "ds" },
      { word: "words", ipa: "/wɜːdz/", spelling: "ds" }
    ]
  },

  {
    ipa: "h", group: "其他辅音", spellings: "h, wh",
    tip: "嘴型跟着后面的元音走，气流轻轻从喉咙送出。声带不振动。不要发成汉语「喝」那么响。who 的 wh 也读 /h/。",
    examples: [
      { word: "he", ipa: "/hiː/", spelling: "h" },
      { word: "hat", ipa: "/hæt/", spelling: "h" },
      { word: "who", ipa: "/huː/", spelling: "wh" },
      { word: "house", ipa: "/haʊs/", spelling: "h" }
    ]
  },
  {
    ipa: "m", group: "其他辅音", spellings: "m, mm, mb",
    tip: "双唇闭住，气流从鼻子出来。声带振动。me、am、summer 都是这个音。",
    examples: [
      { word: "me", ipa: "/miː/", spelling: "m" },
      { word: "am", ipa: "/æm/", spelling: "m" },
      { word: "summer", ipa: "/ˈsʌmə/", spelling: "mm" },
      { word: "come", ipa: "/kʌm/", spelling: "m" }
    ]
  },
  {
    ipa: "n", group: "其他辅音", spellings: "n, nn, kn",
    tip: "舌尖抵住上齿龈，双唇张开，气流从鼻子出来。声带振动。know 的 k 不发音，开头就是 /n/。",
    examples: [
      { word: "no", ipa: "/nəʊ/", spelling: "n" },
      { word: "pen", ipa: "/pen/", spelling: "n" },
      { word: "sun", ipa: "/sʌn/", spelling: "n" },
      { word: "know", ipa: "/nəʊ/", spelling: "kn" }
    ]
  },
  {
    ipa: "ŋ", group: "其他辅音", spellings: "ng, n",
    tip: "舌后部抵住软腭，气流从鼻子出来。声带振动。sing 收到 /ŋ/ 就停，不要再加一个 /g/ 把它读成 sin-gə。think 里的 n 在 /k/ 前也读这个音。",
    examples: [
      { word: "sing", ipa: "/sɪŋ/", spelling: "ng" },
      { word: "song", ipa: "/sɒŋ/", spelling: "ng" },
      { word: "king", ipa: "/kɪŋ/", spelling: "ng" },
      { word: "think", ipa: "/θɪŋk/", spelling: "n" }
    ]
  },
  {
    ipa: "l", group: "其他辅音", spellings: "l, ll",
    tip: "舌尖抵住上齿龈。词首的 /l/ 比较清晰（look、light）；词尾的 /l/ 舌后部也抬起，含糊一点（ball、table）。",
    examples: [
      { word: "look", ipa: "/lʊk/", spelling: "l" },
      { word: "light", ipa: "/laɪt/", spelling: "l" },
      { word: "ball", ipa: "/bɔːl/", spelling: "ll" },
      { word: "table", ipa: "/ˈteɪbl/", spelling: "l" }
    ]
  },
  {
    ipa: "r", group: "其他辅音", spellings: "r, rr, wr",
    tip: "英式：舌尖向后卷，靠近上齿龈后部，但不碰上。双唇略圆。不要发成汉语「日」那样的摩擦。write 的 w 不发音。",
    examples: [
      { word: "red", ipa: "/red/", spelling: "r" },
      { word: "run", ipa: "/rʌn/", spelling: "r" },
      { word: "write", ipa: "/raɪt/", spelling: "wr" },
      { word: "right", ipa: "/raɪt/", spelling: "r" }
    ]
  },
  {
    ipa: "w", group: "其他辅音", spellings: "w, wh, u, o",
    tip: "双唇收圆并向前突，舌后部抬起，然后马上滑进后面的元音。what 的 wh 在英式里读 /w/。one 的开头也是 /w/。",
    examples: [
      { word: "we", ipa: "/wiː/", spelling: "w" },
      { word: "what", ipa: "/wɒt/", spelling: "wh" },
      { word: "one", ipa: "/wʌn/", spelling: "o" },
      { word: "quick", ipa: "/kwɪk/", spelling: "u" }
    ]
  },
  {
    ipa: "j", group: "其他辅音", spellings: "y, u, ew",
    tip: "舌前部抬向硬腭，像很快地滑过一个短 /i/，然后进入后面的元音。yes、you 的开头就是它。英式 new 常读 /njuː/，中间有这个音。",
    examples: [
      { word: "yes", ipa: "/jes/", spelling: "y" },
      { word: "you", ipa: "/juː/", spelling: "y" },
      { word: "new", ipa: "/njuː/", spelling: "ew" },
      { word: "tune", ipa: "/tjuːn/", spelling: "u" }
    ]
  }
];

/* 听音选词：播放其中一个单词，让学生选出听到的那个。只朗读单词。 */
window.NCE_MIN_PAIRS = [
  { words: ["sheep", "ship"], focus: "/iː/ 和 /ɪ/" },
  { words: ["leave", "live"], focus: "/iː/ 和 /ɪ/" },
  { words: ["pool", "pull"], focus: "/uː/ 和 /ʊ/" },
  { words: ["fool", "full"], focus: "/uː/ 和 /ʊ/" },
  { words: ["port", "pot"], focus: "/ɔː/ 和 /ɒ/" },
  { words: ["short", "shot"], focus: "/ɔː/ 和 /ɒ/" },
  { words: ["cart", "cut"], focus: "/ɑː/ 和 /ʌ/" },
  { words: ["heart", "hut"], focus: "/ɑː/ 和 /ʌ/" },
  { words: ["bed", "bad"], focus: "/e/ 和 /æ/" },
  { words: ["pen", "pan"], focus: "/e/ 和 /æ/" },
  { words: ["here", "hair"], focus: "/ɪə/ 和 /eə/" },
  { words: ["beer", "bear"], focus: "/ɪə/ 和 /eə/" },
  { words: ["think", "sink"], focus: "/θ/ 和 /s/" },
  { words: ["they", "day"], focus: "/ð/ 和 /d/" },
  { words: ["vine", "wine"], focus: "/v/ 和 /w/" },
  { words: ["fan", "van"], focus: "/f/ 和 /v/" },
  { words: ["pig", "big"], focus: "/p/ 和 /b/" },
  { words: ["coat", "goat"], focus: "/k/ 和 /g/" },
  { words: ["sue", "zoo"], focus: "/s/ 和 /z/" },
  { words: ["cheap", "jeep"], focus: "/tʃ/ 和 /dʒ/" },
  { words: ["light", "right"], focus: "/l/ 和 /r/" },
  { words: ["glass", "grass"], focus: "/l/ 和 /r/" }
];
