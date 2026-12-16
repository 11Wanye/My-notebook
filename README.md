# 新概念英语第一册 · 复习练习

给正在学新概念第一册（目前到第 35 课）的中文学习者用的复习站。界面是中文，练习内容是英文。

打开 `index.html` 就能用，不需要安装、也不需要构建。进度记在这台浏览器的 localStorage 里，换浏览器或清除网站数据会重新开始。

## 页面

- **今日练习**：题库在 `data/quiz.js`，每次 10 题。先出没做过的，再出到了复习日的错题（1、2、4、7 天）。可以按 a·an、-ing、单复数、问句筛选。大小写、标点、What's / What is、colour / color、句尾 please 都算对。
- **错题本**：做错的题自动进来。点「只练错题」，连续做对 3 次就移出。
- **问句框架**：7 个框架，随机换词，自己打出整句。答错时会提示 is / are、this / these。
- **单词卡**：178 个词，可按主题筛选、打乱、翻面。点「不认识」后，按 1 天、2 天、4 天、7 天再出现；走完记为「认识」。同一轮里不认识的词会再排到后面出现一次。
- **语法**、**句型表**：点开查看。句型表收到第 35–36 课（36 课是 35 课的配套练习）。
- **看图说话**：4 幅图，检查单复数、冠词和时态。
- **生词本**：☆ 收藏单词、句子和正确答案，也可以自己加。标签有「发音难 / 老忘记 / 好用句子」。可以连续播放，语速 0.8x 或 1x，每条 1–3 遍。
- **动词变形**：参考表和 10 题测验（过去式、过去分词、-ing，或三个一起写）。learnt / learned 这类英美拼写都算对。错题进错题本。
- **音标**：英式 48 音。点音标播放真人录音（来源见 `audio/ipa/CREDITS.md`）。双元音和 tr、dr 没有单独录音，点一下改播例词。下面有听音选词。

手机宽度小于 640 像素时，顶部标签变成底部导航，可以横向滑动。

学习记录（连续天数、今天做了几题、最近 7 天正确率、本周统计、待复习错题）都是真实记录，没有示例数字。

## 放到 GitHub Pages

合并到 `main` 之后，Actions 会把仓库根目录发布出去。仓库设置里还要选一次来源：

1. 打开仓库的 **Settings → Pages**
2. **Build and deployment → Source** 选 **GitHub Actions**

发布地址：<https://11wanye.github.io/My-notebook/>

## 以后加课（第 37 课起）

数据都在 `data/` 里，用普通编辑器打开，加在对应数组的**末尾**，保存后再刷新页面。不要改已经写过的 `id` 和单词卡的 `en`，否则这台浏览器里的旧进度会对不上。

| 文件 | 加什么 |
| --- | --- |
| `data/lessons.js` | `NCE_PAIRS` 加一组，例如 37–38。新的语法点加到 `NCE_GRAMMAR` |
| `data/vocab.js` | `NCE_CARDS` 加单词。新主题要先写进 `NCE_THEMES` |
| `data/quiz.js` | `NCE_QUIZ` 加今日练习。每题要有新的 `id`、`topic`（a·an / -ing / 单复数 / 问句 / 其他）、`a` 答案数组和 `hint`。`a` 的第一句是页面上显示的标准答案，后面的也算对。只写第 1–35 课里出现过的词和语法，先看 `data/lessons.js` |
| `data/exercises.js` | 问句框架 `NCE_FRAMES` 的 `drills`；`NCE_GROUPS` 是早期题，每日练习以 `data/quiz.js` 为准 |
| `data/pictures.js` | `NCE_PICTURES` 加一幅，图片放到 `img/`，路径写 `img/文件名.jpg` |
| `data/verbs.js` | `NCE_VERBS` 加动词。有两种拼写时写成数组，例如 `past: ["learnt", "learned"]` |
| `data/phonetics.js` | 一般不用改。要加例词，写进对应音标的 `examples` |

句型建议写成「框架 — 例句」，横线后面的英文会带朗读按钮。例如：

```js
{ lessons: "37–38", titles: "English title 中文标题\nAnother title 另一课", patterns: ["框架 — This is an example."], grammar: "这一组的语法点" }
```

看图的 `checks` 是两个函数，`test` 做对了返回 true，`bad` 是需要标红的写法。两个函数收到的都是已经变成小写、缩写也展开的句子。

改完推送到 `main`，Pages 会自动更新。本地只要刷新浏览器。
