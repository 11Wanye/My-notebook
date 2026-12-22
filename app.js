/* 新概念英语第一册 · 复习练习
 * 纯静态页面。进度都在 localStorage，换浏览器或清站点数据会重新开始。
 *
 * nce1.notebook   生词本
 * nce1.wrongbook  错题。只在「只练错题」里连续做对 3 次才移出
 * nce1.srs        单词卡。不认识：1 天后复习；之后做对依次隔 2、4、7 天，走完记为认识
 * nce1.stats      连续天数、每天对错、单词卡次数
 * nce1.quiz       进行中的今日练习 / 错题练习
 * nce1.verbQuiz   进行中的动词测验
 */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const KEY = {
  nb: "nce1.notebook",
  wrong: "nce1.wrongbook",
  srs: "nce1.srs",
  stats: "nce1.stats",
  quiz: "nce1.quiz",
  vq: "nce1.verbQuiz"
};
const GOAL_QUIZ = 10;
const GOAL_CARDS = 20;
const QUIZ_SIZE = 10;
const SRS_STEPS = [1, 2, 4, 7];
const KICK = {
  "中译英": "把这句翻译成英语：",
  "填空": "填入合适的词：",
  "改写": "按要求改写：",
  "问句": "把这句写成英语问句：",
  "动词": "写出动词变形：",
  "看图": "再写一遍这句："
};
const VERB_FORMS = [
  { id: "past", label: "过去式" },
  { id: "pp", label: "过去分词" },
  { id: "ing", label: "现在分词" },
  { id: "all", label: "三个都写" }
];
const CHECK = '<span class="mark ok"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>';
const CROSS = '<span class="mark no">✕</span>';
const SPEAKER_SVG = '<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path d="M3 9.5v5h3.5L11 18.5v-13L6.5 9.5H3z" fill="#1f9a8a"/><path d="M14.5 8.5a5 5 0 0 1 0 7M17 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="#1f9a8a" stroke-width="1.8" stroke-linecap="round"/></svg>';

const store = {
  get(k, d) {
    try {
      const v = localStorage.getItem(k);
      return v == null ? d : JSON.parse(v);
    } catch (e) { return d; }
  },
  set(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
};

function pad(n) { return String(n).padStart(2, "0"); }
function dateKey(offset) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + (offset || 0));
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}
function addDays(key, n) {
  const parts = key.split("-").map(Number);
  const dt = new Date(parts[0], parts[1] - 1, parts[2], 12);
  dt.setDate(dt.getDate() + n);
  return dt.getFullYear() + "-" + pad(dt.getMonth() + 1) + "-" + pad(dt.getDate());
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
function formsOf(v) { return Array.isArray(v) ? v.slice() : [String(v)]; }
function guessType(en) {
  const n = String(en || "").trim().split(/\s+/).filter(Boolean).length;
  if (n > 3) return "sentence";
  if (n > 1) return "phrase";
  return "word";
}

/* 判分：大小写、标点、What's/What is、It's/It is、colour/color 都算同一个答案。 */
function norm(s) {
  let t = String(s || "").toLowerCase().replace(/[’‘]/g, "'").trim();
  t = t.replace(/colour/g, "color");
  const rules = [
    [/\bwhat's\b/g, "what is"], [/\bwhats\b/g, "what is"],
    [/\bwhere's\b/g, "where is"], [/\bwheres\b/g, "where is"],
    [/\bwho's\b/g, "who is"], [/\bwhos\b/g, "who is"],
    [/\bhow's\b/g, "how is"], [/\bhows\b/g, "how is"],
    [/\bthat's\b/g, "that is"], [/\bthats\b/g, "that is"],
    [/\bthere's\b/g, "there is"], [/\btheres\b/g, "there is"],
    [/\bhere's\b/g, "here is"], [/\bheres\b/g, "here is"],
    [/\bhe's\b/g, "he is"], [/\bhes\b/g, "he is"],
    [/\bshe's\b/g, "she is"], [/\bshes\b/g, "she is"],
    [/\bit's\b/g, "it is"], [/\bits\b/g, "it is"],
    [/\bi'm\b/g, "i am"], [/\bim\b/g, "i am"],
    [/\byou're\b/g, "you are"], [/\byoure\b/g, "you are"],
    [/\bthey're\b/g, "they are"], [/\btheyre\b/g, "they are"],
    [/\bwe're\b/g, "we are"],
    [/\bisn't\b/g, "is not"], [/\bisnt\b/g, "is not"],
    [/\baren't\b/g, "are not"], [/\barent\b/g, "are not"],
    [/\bdon't\b/g, "do not"], [/\bdont\b/g, "do not"],
    [/\bcan't\b/g, "cannot"], [/\bcant\b/g, "cannot"],
    [/\bwon't\b/g, "will not"], [/\bwont\b/g, "will not"],
    [/\bwhat're\b/g, "what are"], [/\bwhatre\b/g, "what are"],
    [/\bwho're\b/g, "who are"],
    [/\bwhere're\b/g, "where are"],
    [/\bcolor's\b/g, "color is"]
  ];
  rules.forEach(([re, rep]) => { t = t.replace(re, rep); });
  /* Sally's sitting、Tim's shirt's white：'s 后面是 -ing 或颜色时是 is，不是所有格。 */
  t = t.replace(/\b([a-z]+)'s ([a-z]+ing)\b/g, "$1 is $2");
  t = t.replace(/'s(?=\s+(?:white|blue|green|red|black|brown|grey|gray|yellow|orange|clean|dirty|empty|full|new|old|nice)\b)/g, " is");
  t = t.replace(/[^a-z0-9' ]+/g, " ");
  t = t.replace(/\bplease\b/g, " ");
  return t.replace(/\s+/g, " ").trim();
}
function itemMatches(input, item) {
  const raw = String(input || "");
  if (!raw.trim()) return false;
  if (item.slots && item.slots.length) {
    const parts = norm(raw).split(" ").filter(Boolean);
    if (parts.length !== item.slots.length) return false;
    return item.slots.every((opts, i) => formsOf(opts).some(o => norm(o) === parts[i]));
  }
  const n = norm(raw);
  return (item.a || []).some(a => norm(a) === n);
}
function displayAnswer(item) {
  if (item.slots && item.slots.length) return item.slots.map(opts => formsOf(opts).join(" / ")).join(" · ");
  const list = item.a || [];
  if (list.length <= 1) return list[0] || "";
  return list[0] + "　也可以：" + list.slice(1, 3).join(" / ");
}
function speakText(item) {
  if (item.speak) return item.speak;
  if (item.slots && item.slots.length) return item.slots.map(o => formsOf(o)[0]).join(", ");
  return (item.a && item.a[0]) || "";
}
function starTarget(item) {
  const en = item.starEn || String(displayAnswer(item).split(" / ")[0] || "");
  return {
    en,
    zh: item.starZh || "",
    type: item.starType || guessType(en),
    src: item.src || item.kind || "练习"
  };
}
function qItem(f) {
  return {
    id: f.id,
    kind: f.kind,
    q: f.q,
    a: f.a || [],
    slots: f.slots || null,
    hint: f.hint || "",
    topic: f.topic || "",
    kicker: f.kicker || KICK[f.kind] || "写出英语：",
    speak: f.speak || "",
    starEn: f.starEn || "",
    starZh: f.starZh || "",
    starType: f.starType || "",
    src: f.src || f.kind || "练习",
    promptBase: f.promptBase || "",
    promptZh: f.promptZh || "",
    formLabel: f.formLabel || ""
  };
}
function agreementHint(input, answers) {
  const correct = answers && answers[0] ? answers[0] : "";
  const a = norm(input).split(" ").filter(Boolean);
  const b = norm(correct).split(" ").filter(Boolean);
  const has = (arr, w) => arr.includes(w);
  const notes = [];
  if ((has(b, "is") && has(a, "are")) || (has(b, "are") && has(a, "is"))) notes.push("注意 <b>is / are</b>：单数用 is，复数用 are。");
  if ((has(b, "this") && has(a, "these")) || (has(b, "these") && has(a, "this"))) notes.push("注意 <b>this / these</b>：this 接单数，these 接复数。");
  if ((has(b, "that") && has(a, "those")) || (has(b, "those") && has(a, "that"))) notes.push("注意 <b>that / those</b>：that 接单数，those 接复数。");
  if ((has(b, "this") && has(a, "that")) || (has(b, "that") && has(a, "this"))) notes.push("注意 <b>this / that</b>：这是 this，那是 that。");
  return notes.join(" ");
}
function closestAnswer(input, answers) {
  const user = norm(input).split(" ").filter(Boolean);
  let best = answers && answers[0] ? answers[0] : "";
  let bestScore = -1;
  (answers || []).forEach(ans => {
    const toks = norm(ans).split(" ").filter(Boolean);
    const score = toks.filter(t => user.includes(t)).length - Math.abs(toks.length - user.length) * 0.01;
    if (score > bestScore) { bestScore = score; best = ans; }
  });
  return best;
}
function diffHint(input, answers) {
  const target = closestAnswer(input, answers);
  const user = norm(input).split(" ").filter(Boolean);
  const ans = norm(target).split(" ").filter(Boolean);
  if (!user.length || !ans.length) return "";
  if (user.join(" ") === ans.join(" ")) return "";
  const diffs = [];
  let i = 0, j = 0;
  while (i < user.length || j < ans.length) {
    if (i < user.length && j < ans.length && user[i] === ans[j]) { i++; j++; continue; }
    if (i < user.length && j < ans.length && user.slice(i + 1, i + 4).includes(ans[j])) {
      diffs.push({ you: user[i] }); i++; continue;
    }
    if (i < user.length && j < ans.length && ans.slice(j + 1, j + 4).includes(user[i])) {
      diffs.push({ key: ans[j] }); j++; continue;
    }
    if (i < user.length && j < ans.length) {
      diffs.push({ you: user[i], key: ans[j] });
      i++; j++; continue;
    }
    if (i < user.length) diffs.push({ you: user[i++] });
    else diffs.push({ key: ans[j++] });
  }
  const sameBag = !user.some(w => !ans.includes(w)) && !ans.some(w => !user.includes(w));
  if (sameBag) return "词都有了，但顺序不一样。";
  const bits = diffs.filter(d => d.you || d.key).slice(0, 6).map(d => {
    if (d.you && d.key) return "<mark>" + esc(d.you) + "</mark> → <b>" + esc(d.key) + "</b>";
    if (d.you) return "多了 <mark>" + esc(d.you) + "</mark>";
    return "还缺 <b>" + esc(d.key) + "</b>";
  });
  return bits.join("，");
}
function speakableFromLine(line) {
  const parts = String(line).split(" — ").map(s => s.replace(/…/g, "").trim()).filter(s => /[A-Za-z]/.test(s));
  if (!parts.length) return "";
  return parts[parts.length - 1];
}
function pullEnglish(text) {
  const matches = String(text).match(/[A-Za-z][A-Za-z'.,?! ]*[A-Za-z.?!]/g) || [];
  const good = matches.map(s => s.trim()).filter(s => s.split(/\s+/).length >= 3 && /[aeiou]/i.test(s));
  if (!good.length) return "";
  good.sort((a, b) => b.length - a.length);
  return good[0];
}
function setHead(el, ok, text) {
  el.textContent = "";
  const wrap = document.createElement("span");
  wrap.innerHTML = ok ? CHECK : CROSS;
  if (wrap.firstChild) el.append(wrap.firstChild);
  el.append(document.createTextNode(text));
}
function setDot(id, n) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = String(n);
  el.hidden = !n;
}

/* ---------- 朗读 ---------- */
let voices = [];
function loadVoices() { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; }
if (window.speechSynthesis) {
  loadVoices();
  speechSynthesis.onvoiceschanged = loadVoices;
}
function enVoice() {
  loadVoices();
  return voices.find(v => /en-GB/i.test(v.lang))
    || voices.find(v => /en-US/i.test(v.lang))
    || voices.find(v => /^en/i.test(v.lang))
    || null;
}
function canSpeak() { return !!(window.speechSynthesis && window.SpeechSynthesisUtterance); }
function speak(text, rate, btn) {
  return new Promise(resolve => {
    if (!canSpeak()) return resolve();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-GB";
    u.rate = rate || 1;
    const v = enVoice();
    if (v) { u.voice = v; u.lang = v.lang || "en-GB"; }
    if (btn) btn.classList.add("playing");
    u.onend = u.onerror = () => { if (btn) btn.classList.remove("playing"); resolve(); };
    speechSynthesis.speak(u);
  });
}
function speakBtn(text) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "speak";
  b.innerHTML = SPEAKER_SVG;
  b.setAttribute("aria-label", "朗读");
  b.onclick = e => {
    e.stopPropagation();
    if (window.speechSynthesis) speechSynthesis.cancel();
    speak(text, 1, b);
  };
  return b;
}

/* ---------- 学习记录 ---------- */
function loadStats() {
  const s = store.get(KEY.stats, null);
  if (!s || typeof s !== "object") return { days: {}, streak: 0, lastActive: "" };
  s.days = s.days || {};
  return s;
}
function todayRec(s) {
  const key = dateKey(0);
  if (!s.days[key]) s.days[key] = { correct: 0, wrong: 0, cards: 0 };
  return s.days[key];
}
function touchStreak(s) {
  const today = dateKey(0);
  if (s.lastActive === today) return;
  s.streak = s.lastActive === dateKey(-1) ? (s.streak || 0) + 1 : 1;
  s.lastActive = today;
}
function effectiveStreak(s) {
  if (!s.lastActive) return 0;
  if (s.lastActive === dateKey(0) || s.lastActive === dateKey(-1)) return s.streak || 0;
  return 0;
}
function bumpQuestion(ok) {
  const s = loadStats();
  touchStreak(s);
  const rec = todayRec(s);
  if (ok) rec.correct++; else rec.wrong++;
  store.set(KEY.stats, s);
  renderStats();
}
function bumpCard() {
  const s = loadStats();
  touchStreak(s);
  todayRec(s).cards++;
  store.set(KEY.stats, s);
  renderStats();
}
function renderStats() {
  const s = loadStats();
  $("#streakNum").textContent = String(effectiveStreak(s));
  const rec = (s.days && s.days[dateKey(0)]) || { correct: 0, wrong: 0, cards: 0 };
  const questions = (rec.correct || 0) + (rec.wrong || 0);
  $("#todayCount").textContent = String(questions);
  const chart = $("#chart");
  chart.textContent = "";
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() - i);
    const key = d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
    const day = (s.days && s.days[key]) || { correct: 0, wrong: 0 };
    const total = (day.correct || 0) + (day.wrong || 0);
    const pct = total ? Math.round(day.correct / total * 100) : 0;
    const col = document.createElement("div");
    col.className = "bar-col";
    const val = document.createElement("span");
    val.className = "bar-val";
    val.textContent = total ? pct + "%" : "–";
    const bar = document.createElement("div");
    bar.className = "bar" + (i === 0 ? " hi" : "");
    bar.style.height = (total ? Math.max(pct, 6) : 8) + "%";
    const lab = document.createElement("span");
    lab.className = "bar-day";
    lab.textContent = "周" + "日一二三四五六"[d.getDay()];
    col.append(val, bar, lab);
    chart.append(col);
  }
  const now = new Date();
  now.setHours(12, 0, 0, 0);
  const dow = now.getDay();
  const mondayOffset = dow === 0 ? 6 : dow - 1;
  let wc = 0, ww = 0;
  for (let i = 0; i < 7; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() - mondayOffset + i);
    const key = d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
    const day = s.days && s.days[key];
    if (day) { wc += day.correct || 0; ww += day.wrong || 0; }
  }
  const wt = wc + ww;
  $("#weekAccuracy").textContent = (wt ? Math.round(wc / wt * 100) : 0) + "%";
  $("#weekTotal").textContent = wt + " 题";
  $("#pendingWrong").textContent = loadWrong().length + " 题";
  $("#goalQuiz").textContent = questions + " / " + GOAL_QUIZ;
  $("#goalQuizBar").style.width = Math.min(100, Math.round(questions / GOAL_QUIZ * 100)) + "%";
  $("#goalCards").textContent = (rec.cards || 0) + " / " + GOAL_CARDS;
  $("#goalCardsBar").style.width = Math.min(100, Math.round((rec.cards || 0) / GOAL_CARDS * 100)) + "%";
}

/* ---------- 错题本 ---------- */
function loadWrong() {
  const list = store.get(KEY.wrong, []);
  return Array.isArray(list) ? list : [];
}
function addWrong(item) {
  const list = loadWrong();
  const rec = qItem(item);
  rec.streak = 0;
  const i = list.findIndex(x => x.id === rec.id);
  if (i >= 0) list[i] = rec; else list.unshift(rec);
  store.set(KEY.wrong, list);
  renderWrong();
  renderStats();
}
function markWrongCorrect(id) {
  const list = loadWrong();
  const i = list.findIndex(x => x.id === id);
  if (i < 0) return;
  list[i].streak = (list[i].streak || 0) + 1;
  if (list[i].streak >= 3) list.splice(i, 1);
  store.set(KEY.wrong, list);
  renderWrong();
  renderStats();
}
function renderWrong() {
  const list = loadWrong();
  setDot("wrongDot", list.length);
  const ul = $("#wrongList");
  ul.textContent = "";
  if (!list.length) {
    const li = document.createElement("li");
    li.className = "empty-line";
    li.textContent = "还没有错题。去做今日练习、问句框架或动词变形，做错的会自动出现在这里。";
    ul.append(li);
    return;
  }
  list.forEach(w => {
    const li = document.createElement("li");
    const left = document.createElement("div");
    const kind = document.createElement("div");
    kind.className = "muted small-txt";
    kind.textContent = w.kind || "";
    const q = document.createElement("div");
    q.className = "q";
    q.textContent = w.q;
    left.append(kind, q);
    const right = document.createElement("div");
    right.style.cssText = "display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:flex-end";
    const n = document.createElement("span");
    n.className = "n";
    n.textContent = "连对 " + (w.streak || 0) + "/3";
    const a = document.createElement("span");
    a.className = "a";
    a.textContent = displayAnswer(w);
    const star = starTarget(w);
    right.append(n, a, speakBtn(speakText(w)), starBtn(star.en, star.zh, "错题本", star.type));
    li.append(left, right);
    ul.append(li);
  });
}

/* ---------- 生词本 ---------- */
let notebook = [];
let nbFilter = "全部";
let addTagsSel = new Set();
let speed = 1;
let repeatN = 2;
let playToken = 0;
const TYPE_LABEL = { word: "单词", phrase: "短语", sentence: "句子" };

function loadNB() {
  const list = store.get(KEY.nb, []);
  notebook = Array.isArray(list) ? list : [];
}
function saveNB() {
  store.set(KEY.nb, notebook);
  setDot("nbDot", notebook.length);
  const total = $("#nbTotal");
  if (total) total.textContent = String(notebook.length);
  syncStars();
}
function hasItem(en) { return notebook.some(i => String(i.en).toLowerCase() === String(en).toLowerCase()); }
function syncStars() { $$(".star").forEach(s => { if (typeof s._sync === "function") s._sync(); }); }
function starBtn(en, zh, src, type) {
  const b = document.createElement("button");
  b.type = "button";
  const sync = () => {
    const on = hasItem(en);
    b.classList.toggle("on", on);
    b.innerHTML = (on ? "★" : "☆") + "<span>" + (on ? " 已收藏" : " 收藏") + "</span>";
    b.title = on ? "从生词本移除" : "收藏到生词本";
  };
  b.className = "star";
  sync();
  b.onclick = e => {
    e.stopPropagation();
    if (hasItem(en)) notebook = notebook.filter(i => String(i.en).toLowerCase() !== String(en).toLowerCase());
    else notebook.unshift({ en, zh: zh || "", note: "", tags: [], src: src || "", type: type || guessType(en) });
    saveNB();
    renderNB();
  };
  b._sync = sync;
  return b;
}
function filteredNB() {
  if (nbFilter === "全部") return notebook;
  if (nbFilter === "单词" || nbFilter === "短语" || nbFilter === "句子") return notebook.filter(i => TYPE_LABEL[i.type] === nbFilter);
  return notebook.filter(i => (i.tags || []).includes(nbFilter));
}
function renderNB() {
  const fb = $("#nbFilter");
  fb.textContent = "";
  ["全部", "单词", "短语", "句子", "发音难", "老忘记", "好用句子"].forEach(f => {
    const c = document.createElement("button");
    c.type = "button";
    c.className = "chip" + (f === nbFilter ? " active" : "");
    c.textContent = f;
    c.onclick = () => { nbFilter = f; stopPlaylist(); renderNB(); };
    fb.append(c);
  });
  const list = filteredNB();
  const ul = $("#nbList");
  ul.textContent = "";
  const countEl = $("#playCount");
  if (countEl) countEl.textContent = String(list.length);
  if (!list.length) {
    const li = document.createElement("li");
    li.className = "nb-empty muted";
    li.textContent = "这里还没有内容。在单词卡、句子或正确答案旁点 ☆ 收藏，或在上面自己添加。";
    ul.append(li);
  }
  list.forEach((it, idx) => {
    const li = document.createElement("li");
    li.className = "nb-item";
    li.dataset.en = it.en;
    const num = document.createElement("span");
    num.className = "nb-num";
    num.textContent = String(idx + 1);
    const body = document.createElement("div");
    body.className = "nb-body";
    const line = document.createElement("div");
    line.className = "nb-line";
    const en = document.createElement("span");
    en.className = "nb-en";
    en.textContent = it.en;
    const ty = document.createElement("span");
    ty.className = "nb-type";
    ty.textContent = TYPE_LABEL[it.type] || "单词";
    line.append(en, ty);
    body.append(line);
    if (it.zh) {
      const z = document.createElement("div");
      z.className = "nb-zh";
      z.textContent = it.zh;
      body.append(z);
    }
    if (it.note || (it.tags && it.tags.length)) {
      const m = document.createElement("div");
      m.className = "nb-meta";
      (it.tags || []).forEach(t => {
        const s = document.createElement("span");
        s.className = "nb-tag t-" + t;
        s.textContent = t;
        m.append(s);
      });
      if (it.note) {
        const n = document.createElement("span");
        n.className = "nb-note";
        n.textContent = "📝 " + it.note;
        m.append(n);
      }
      body.append(m);
    }
    const acts = document.createElement("div");
    acts.className = "nb-acts";
    acts.append(speakBtn(it.en));
    const del = document.createElement("button");
    del.type = "button";
    del.className = "nb-del";
    del.textContent = "移除";
    del.onclick = () => {
      notebook = notebook.filter(x => x !== it);
      saveNB();
      renderNB();
    };
    acts.append(del);
    li.append(num, body, acts);
    ul.append(li);
  });
  saveNB();
}
function stopPlaylist() {
  playToken++;
  if (window.speechSynthesis) speechSynthesis.cancel();
  $$(".nb-item").forEach(li => li.classList.remove("playing-now"));
  const b = $("#playAllBtn");
  if (!b) return;
  b.textContent = "▶ 连续播放";
  b.classList.remove("stop");
  const status = $("#playStatus");
  if (status) status.innerHTML = '按顺序朗读下面的 <b id="playCount">' + filteredNB().length + "</b> 条";
}
const wait = ms => new Promise(r => setTimeout(r, ms));
async function playAll() {
  const token = ++playToken;
  if (window.speechSynthesis) speechSynthesis.cancel();
  const list = filteredNB();
  if (!list.length) return;
  const b = $("#playAllBtn");
  b.textContent = "■ 停止";
  b.classList.add("stop");
  for (let i = 0; i < list.length; i++) {
    if (token !== playToken) return;
    const li = $$(".nb-item").find(x => x.dataset.en === list[i].en);
    $$(".nb-item").forEach(x => x.classList.remove("playing-now"));
    if (li) { li.classList.add("playing-now"); li.scrollIntoView({ block: "nearest" }); }
    for (let r = 0; r < repeatN; r++) {
      if (token !== playToken) return;
      $("#playStatus").textContent = "正在播放 第 " + (i + 1) + "/" + list.length + " 条 · 第 " + (r + 1) + "/" + repeatN + " 遍 · " + speed + "x";
      await speak(String(list[i].en).replace(/\.\.\.$/, ""), speed);
      if (token !== playToken) return;
      await wait(500);
    }
    await wait(400);
  }
  if (token === playToken) { stopPlaylist(); $("#playStatus").textContent = "播放完毕"; }
}

/* ---------- 标签 ---------- */
function showTab(name) {
  const known = ["today", "wrong", "frames", "cards", "grammar", "patterns", "picture", "notebook", "verbs", "phonetics"];
  if (!known.includes(name)) name = "today";
  $$(".tab").forEach(t => t.classList.toggle("active", t.dataset.tab === name));
  $$(".panel").forEach(p => p.classList.toggle("active", p.id === "panel-" + name));
  document.body.classList.toggle("wide", name === "notebook");
  stopPlaylist();
  const tab = document.querySelector('.tab[data-tab="' + name + '"]');
  if (tab && tab.scrollIntoView) tab.scrollIntoView({ inline: "center", block: "nearest" });
  try { localStorage.setItem("nce1.tab", name); } catch (e) {}
}

/* ---------- 今日练习 ---------- */
let quiz = null;
let quizTopic = "全部";
const QUIZ_TOPICS = ["全部", "a·an", "-ing", "单复数", "问句", "其他"];
const QUIZ_SRS_KEY = "nce1.quizSrs";

function loadQuizSrs() {
  const s = store.get(QUIZ_SRS_KEY, {});
  return s && typeof s === "object" ? s : {};
}
function saveQuizSrs(s) { store.set(QUIZ_SRS_KEY, s); }
function recordQuizItem(item, ok) {
  if (!item || !item.id) return;
  const srs = loadQuizSrs();
  const st = srs[item.id] || { level: -1, due: null, last: "", lastResult: "" };
  const today = dateKey(0);
  if (!ok) {
    st.level = 0;
    st.due = addDays(today, SRS_STEPS[0]);
    st.last = today;
    st.lastResult = "no";
  } else if (st.last === today && st.lastResult === "no") {
    /* 今天已经错过，仍按明天复习。 */
  } else if (st.level < 0 || st.level >= 4) {
    st.level = 4;
    st.due = null;
    st.last = today;
    st.lastResult = "yes";
  } else {
    st.level += 1;
    if (st.level >= 4) { st.level = 4; st.due = null; }
    else st.due = addDays(today, SRS_STEPS[st.level]);
    st.last = today;
    st.lastResult = "yes";
  }
  srs[item.id] = st;
  saveQuizSrs(srs);
  renderBankLine();
}
function bankItems() {
  const all = window.NCE_QUIZ || [];
  if (!quizTopic || quizTopic === "全部") return all.slice();
  return all.filter(it => it.topic === quizTopic);
}
function toQuizItem(it) {
  const answers = Array.isArray(it.a) ? it.a.slice() : [it.a];
  return qItem({
    id: it.id,
    kind: it.kind,
    topic: it.topic,
    q: it.q,
    a: answers,
    hint: it.hint || "",
    starEn: answers[0],
    starZh: it.kind === "中译英" || it.kind === "问句" ? it.q : "",
    starType: it.kind === "填空" ? guessType(answers[0]) : "sentence",
    src: "今日练习"
  });
}
function pickRound() {
  const items = bankItems();
  const srs = loadQuizSrs();
  const today = dateKey(0);
  const unseen = [], due = [], later = [], doneToday = [];
  items.forEach(it => {
    const st = srs[it.id];
    if (!st) unseen.push(it);
    else if (st.last === today) doneToday.push(it);
    else if (st.due && st.due <= today) due.push(it);
    else later.push(it);
  });
  let pool = shuffle(unseen).concat(shuffle(due));
  if (pool.length < QUIZ_SIZE) pool = pool.concat(shuffle(later));
  if (pool.length < QUIZ_SIZE) pool = pool.concat(shuffle(doneToday));
  const seen = new Set();
  const out = [];
  pool.forEach(it => {
    if (seen.has(it.id) || out.length >= QUIZ_SIZE) return;
    seen.add(it.id);
    out.push(toQuizItem(it));
  });
  return out;
}
function renderBankLine() {
  const el = $("#quizBankLine");
  if (!el || !window.NCE_QUIZ) return;
  const srs = loadQuizSrs();
  const done = NCE_QUIZ.filter(it => srs[it.id]).length;
  el.textContent = "题库 " + NCE_QUIZ.length + " 题 · 已做 " + done + " 题";
}
function renderQuizTopics() {
  const box = $("#quizTopics");
  if (!box) return;
  box.textContent = "";
  QUIZ_TOPICS.forEach(name => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (name === quizTopic ? " active" : "");
    b.textContent = name;
    b.onclick = () => {
      if (quizTopic === name) return;
      quizTopic = name;
      try { localStorage.setItem("nce1.quizTopic", name); } catch (e) {}
      newMixedQuiz();
    };
    box.append(b);
  });
}
function buildPool() {
  if (window.NCE_QUIZ && NCE_QUIZ.length) return pickRound();
  return [];
}
function saveQuiz() {
  if (!quiz) return;
  store.set(KEY.quiz, { mode: quiz.mode, items: quiz.items, index: quiz.index, phase: quiz.phase, attempts: quiz.attempts, scored: quiz.scored || {} });
}
function newMixedQuiz() {
  quiz = { mode: "mixed", items: shuffle(buildPool()).slice(0, QUIZ_SIZE), index: 0, phase: "ask", attempts: {}, scored: {} };
  saveQuiz();
  renderQuiz(false);
}
function startWrongPractice() {
  showTab("today");
  const list = loadWrong();
  if (!list.length) {
    quiz = { mode: "wrong", items: [], index: 0, phase: "ask", attempts: {}, scored: {} };
    saveQuiz();
    renderQuiz(false);
    return;
  }
  const items = shuffle(list).slice(0, QUIZ_SIZE).map(w => qItem(w));
  quiz = { mode: "wrong", items, index: 0, phase: "ask", attempts: {}, scored: {} };
  saveQuiz();
  renderQuiz(true);
}
function renderSummary(box, round, againLabel, againFn) {
  box.textContent = "";
  const rows = round.items.map((item, i) => ({ item, att: round.attempts[String(i)] }));
  const score = rows.filter(r => r.att && r.att.ok).length;
  const n = round.items.length;
  const h = document.createElement("div");
  h.className = "sum-score";
  h.textContent = "本组得分 " + score + " / " + n;
  const msg = document.createElement("div");
  msg.className = "sum-msg";
  msg.textContent = score === n
    ? "全对。可以换一个板块继续练。"
    : score >= Math.ceil(n * 0.7)
      ? "不错。错题已经收进错题本，连续做对 3 次就会移出。"
      : "没关系。错题就是今天最该复习的地方。";
  box.append(h, msg);
  const wrongs = rows.filter(r => !r.att || !r.att.ok);
  if (wrongs.length) {
    const title = document.createElement("div");
    title.style.fontWeight = "800";
    title.textContent = "本组错题";
    box.append(title);
    const ul = document.createElement("ul");
    ul.className = "sum-list";
    wrongs.forEach(({ item }) => {
      const li = document.createElement("li");
      const q = document.createElement("div");
      q.className = "q";
      q.textContent = item.q;
      const a = document.createElement("div");
      a.className = "a";
      const s = document.createElement("span");
      s.textContent = displayAnswer(item);
      const star = starTarget(item);
      a.append(s, speakBtn(speakText(item)), starBtn(star.en, star.zh, star.src, star.type));
      li.append(q, a);
      ul.append(li);
    });
    box.append(ul);
  }
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn primary";
  btn.textContent = againLabel;
  btn.onclick = againFn;
  box.append(btn);
}
function showFeedback(box, head, ans, hintEl, input, item, val) {
  const ok = itemMatches(val, item);
  box.hidden = false;
  box.className = "feedback " + (ok ? "good" : "bad");
  input.classList.remove("right", "wrong");
  input.classList.add(ok ? "right" : "wrong");
  setHead(head, ok, ok ? "答对了！" : "再看看，差一点点");
  ans.textContent = "";
  const lbl = document.createElement("span");
  lbl.className = "lbl";
  lbl.textContent = ok ? "答案：" : "正确答案：";
  const a = document.createElement("span");
  a.className = "ans";
  a.textContent = displayAnswer(item);
  const star = starTarget(item);
  ans.append(lbl, a, speakBtn(speakText(item)), starBtn(star.en, star.zh, star.src, star.type));
  let hint = "";
  if (!ok) {
    const bits = [];
    if (item.hint) bits.push(esc(item.hint));
    const extra = agreementHint(val, item.a);
    if (extra) bits.push(extra);
    const diff = diffHint(val, item.a);
    if (diff) bits.push(diff);
    if (!bits.length) bits.push("对照正确答案，看看是哪个词不一样。");
    hint = bits.join("<br>");
  } else if (item.hint) hint = esc(item.hint);
  hintEl.innerHTML = hint ? "💡 " + hint : "";
  hintEl.hidden = !hint;
}
function renderQuiz(focus) {
  renderQuizTopics();
  renderBankLine();
  const card = $("#quizCard");
  const sum = $("#roundSummary");
  if (!quiz || !quiz.items.length) {
    card.hidden = false;
    sum.hidden = true;
    const wrongMode = quiz && quiz.mode === "wrong";
    $("#progLabel").textContent = wrongMode ? "错题本" : "今日练习";
    $("#progType").textContent = "空的";
    $("#progBar").style.width = "0%";
    $("#promptKicker").textContent = wrongMode ? "错题本" : "今日练习";
    $("#promptText").textContent = wrongMode ? "还没有错题。先去做一组练习吧。" : "这个分类里暂时没有题。";
    $("#answerInput").value = "";
    $("#answerInput").disabled = true;
    $("#submitBtn").disabled = true;
    $("#feedback").hidden = true;
    return;
  }
  $("#answerInput").disabled = false;
  $("#submitBtn").disabled = false;
  if (quiz.phase === "done") {
    card.hidden = true;
    sum.hidden = false;
    renderSummary(sum, quiz, quiz.mode === "wrong" ? "再练一组错题" : "再来一组", () => {
      if (quiz.mode === "wrong") startWrongPractice(); else newMixedQuiz();
    });
    return;
  }
  card.hidden = false;
  sum.hidden = true;
  const item = quiz.items[quiz.index];
  const n = quiz.items.length;
  $("#progLabel").textContent = "第 " + (quiz.index + 1) + "/" + n + " 题";
  $("#progType").textContent = (quiz.mode === "wrong" ? "错题 · " : "") + (item.topic ? item.topic + " · " : "") + (item.kind || "练习");
  $("#progBar").style.width = ((quiz.index + 1) / n * 100) + "%";
  $("#promptKicker").textContent = item.kicker || KICK[item.kind] || "写出英语：";
  $("#promptText").textContent = item.q;
  const input = $("#answerInput");
  input.placeholder = item.kind === "填空" || item.slots ? "填入答案，多个空用空格或 / 隔开" : "在这里输入英文答案…";
  $("#nextBtn").textContent = quiz.index + 1 >= n ? "看结果" : "下一题 →";
  if (quiz.phase === "ask") {
    input.value = "";
    input.className = "input";
    $("#feedback").hidden = true;
    if (focus) input.focus();
  } else {
    const att = quiz.attempts[String(quiz.index)];
    input.value = att ? att.input : "";
    showFeedback($("#feedback"), $("#fbHead"), $("#fbAnswer"), $("#fbHint"), input, item, input.value);
  }
}
/* 同一题再交一次时，用输入框里现在的字判分，不要把上一次的答案写回去。
 * scored 只记第一次，避免「再试一次」把今日题数加两次。 */
function dropFreshWrong(id) {
  const list = loadWrong();
  const next = list.filter(w => !(w.id === id && !(w.streak || 0)));
  if (next.length === list.length) return;
  store.set(KEY.wrong, next);
  renderWrong();
  renderStats();
}
function checkQuiz(typed) {
  if (!quiz || quiz.phase === "done" || !quiz.items.length) return;
  const input = document.getElementById("answerInput");
  const val = typed != null ? String(typed) : input.value;
  if (!val.trim()) return;
  const item = quiz.items[quiz.index];
  const key = String(quiz.index);
  const ok = itemMatches(val, item);
  if (!quiz.scored) quiz.scored = {};
  const first = !quiz.scored[key];
  quiz.attempts[key] = { ok: ok, input: val };
  if (first) {
    quiz.scored[key] = true;
    if (quiz.mode === "wrong") {
      if (ok) markWrongCorrect(item.id); else addWrong(item);
    } else if (!ok) addWrong(item);
    bumpQuestion(ok);
    if (quiz.mode !== "wrong") recordQuizItem(item, ok);
  } else if (ok && quiz.mode !== "wrong") dropFreshWrong(item.id);
  quiz.phase = "feedback";
  input.value = val;
  saveQuiz();
  renderQuiz(false);
}
function nextQuiz() {
  if (!quiz || quiz.phase !== "feedback") return;
  if (quiz.index + 1 >= quiz.items.length) quiz.phase = "done";
  else { quiz.index++; quiz.phase = "ask"; }
  saveQuiz();
  renderQuiz(true);
}
function retryQuiz() {
  if (!quiz || quiz.phase === "done") return;
  quiz.phase = "ask";
  saveQuiz();
  renderQuiz(true);
}
function bindEnter(input, act) {
  let held = false;
  input.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" || e.repeat || e.isComposing || e.keyCode === 229) return;
    e.preventDefault();
    if (held) return;
    held = true;
    act(input.value);
  });
  input.addEventListener("keyup", function (e) {
    if (e.key === "Enter") held = false;
  });
}

/* ---------- 问句框架 ---------- */
let fi = 0;
let wi = 0;
const frameDone = new Set();

function frameTipHtml(drill) {
  const words = norm(drill.a[0]).split(" ").filter(Boolean);
  const has = w => words.includes(w);
  const bits = [];
  if (has("are") && !has("is")) bits.push("动词用 <b>are</b>");
  else if (has("is") && !has("are")) bits.push("动词用 <b>is</b>");
  else if (has("is") && has("are")) bits.push("看主语，单数 <b>is</b>，复数 <b>are</b>");
  if (has("these")) bits.push("复数配 <b>these</b>");
  if (has("this")) bits.push("单数配 <b>this</b>");
  if (!bits.length) bits.push("把框架当成一整句来背，再把词放进去");
  return "💡 提示：<b>" + esc(drill.cue) + "</b>，" + bits.join("，") + "。";
}
function renderFrames() {
  const chips = $("#frameChips");
  chips.textContent = "";
  NCE_FRAMES.forEach((f, i) => {
    const c = document.createElement("button");
    c.type = "button";
    c.className = "chip" + (i === fi ? " active" : "");
    c.textContent = f.forms.join(" / ");
    c.onclick = () => { fi = i; wi = 0; renderFrames(); };
    chips.append(c);
  });
  const f = NCE_FRAMES[fi];
  const drills = f.drills || [];
  if (!drills.length) return;
  if (wi >= drills.length) wi = 0;
  const ff = $("#frameForms");
  ff.textContent = "";
  f.forms.forEach((form, i) => {
    const d = document.createElement("div");
    d.className = "form-pill " + (i % 2 ? "pl" : "sg");
    const sm = document.createElement("small");
    sm.textContent = f.forms.length > 2 ? "形式 " + (i + 1) : (i ? "复数" : "单数");
    d.append(sm, document.createTextNode(form));
    ff.append(d);
  });
  const ex = $("#frameExamples");
  ex.textContent = "";
  f.examples.forEach(line => {
    const row = document.createElement("div");
    row.className = "pat";
    const sp = document.createElement("span");
    sp.textContent = "例句：" + line;
    row.append(sp);
    const say = speakableFromLine(line);
    if (say) row.append(speakBtn(say), starBtn(say, "", "问句框架", "sentence"));
    ex.append(row);
  });
  const ans = document.createElement("div");
  ans.className = "muted";
  ans.textContent = "简短回答：" + f.answers.join("　·　");
  ex.append(ans);
  if (f.note) {
    const n = document.createElement("div");
    n.className = "frame-note muted";
    n.textContent = f.note;
    ex.append(n);
  }
  const drill = drills[wi];
  const sw = $("#subWord");
  sw.textContent = "";
  sw.append(document.createTextNode(drill.cue + " "));
  const sm = document.createElement("small");
  sm.textContent = "（" + drill.zh + "）";
  sw.append(sm);
  $("#frameInput").value = "";
  $("#frameInput").className = "input";
  $("#frameFeedback").hidden = true;
  $("#frameTip").innerHTML = frameTipHtml(drill);
  const wc = $("#wordChips");
  wc.textContent = "";
  drills.forEach((d, i) => {
    const c = document.createElement("button");
    c.type = "button";
    c.className = "chip" + (i === wi ? " active" : "");
    c.textContent = d.cue;
    c.onclick = () => { wi = i; renderFrames(); };
    wc.append(c);
  });
}
function frameItem() {
  const f = NCE_FRAMES[fi];
  const drill = f.drills[wi];
  return qItem({
    id: "frame:" + f.no + ":" + drill.cue,
    kind: "问句",
    q: "用「" + f.forms.join(" / ") + "」造句：" + drill.cue + "（" + drill.zh + "）",
    a: drill.a.slice(),
    starEn: drill.a[0],
    starZh: drill.zh,
    starType: "sentence",
    src: "问句框架"
  });
}
function checkFrame() {
  const val = $("#frameInput").value;
  if (!val.trim()) return;
  const item = frameItem();
  const ok = itemMatches(val, item);
  showFeedback($("#frameFeedback"), $("#frFbHead"), $("#frFbAnswer"), $("#frFbHint"), $("#frameInput"), item, val);
  if (!frameDone.has(item.id)) {
    frameDone.add(item.id);
    if (!ok) addWrong(item);
    bumpQuestion(ok);
  }
}
function nextFrameWord() {
  const drills = NCE_FRAMES[fi].drills;
  if (!drills || drills.length < 2) return;
  let j = wi, guard = 0;
  while (j === wi && guard++ < 12) j = Math.floor(Math.random() * drills.length);
  wi = j;
  renderFrames();
}

/* ---------- 单词卡 ---------- */
let deck = [];
let deckIndex = 0;
let cardTheme = "全部";
let deckMode = "due";
let requeued = new Set();

function loadSrs() {
  const s = store.get(KEY.srs, {});
  return s && typeof s === "object" ? s : {};
}
function rateCard(en, know) {
  const srs = loadSrs();
  const st = srs[en] || { level: -1, due: null, last: "", lastResult: "" };
  const today = dateKey(0);
  if (!know) {
    st.level = 0;
    st.due = addDays(today, SRS_STEPS[0]);
    st.last = today;
    st.lastResult = "no";
  } else if (st.last === today && st.lastResult === "no") {
    /* 今天已经记过不认识，到期日保持在明天。 */
  } else if (st.level < 0 || st.level >= 4) {
    st.level = 4;
    st.due = null;
    st.last = today;
    st.lastResult = "yes";
  } else {
    st.level += 1;
    if (st.level >= 4) { st.level = 4; st.due = null; }
    else st.due = addDays(today, SRS_STEPS[st.level]);
    st.last = today;
    st.lastResult = "yes";
  }
  srs[en] = st;
  store.set(KEY.srs, srs);
  bumpCard();
}
function cardCounts() {
  const srs = loadSrs();
  const today = dateKey(0);
  let known = 0, learning = 0, due = 0;
  NCE_CARDS.forEach(c => {
    const st = srs[c.en];
    if (!st || st.level < 0) { due++; return; }
    if (st.level >= 4) known++;
    else {
      learning++;
      if (st.due && st.due <= today) due++;
    }
  });
  return { known, learning, due, total: NCE_CARDS.length };
}
function rebuildDeck(doShuffle) {
  const list = cardTheme === "全部" ? NCE_CARDS.slice() : NCE_CARDS.filter(c => c.theme === cardTheme);
  const srs = loadSrs();
  const today = dateKey(0);
  const due = [], fresh = [], later = [];
  list.forEach(c => {
    const st = srs[c.en];
    if (!st || st.level < 0) fresh.push(c);
    else if (st.level < 4 && st.due && st.due <= today) due.push(c);
    else later.push(c);
  });
  if (due.length || fresh.length) { deck = due.concat(fresh); deckMode = "due"; }
  else { deck = later.slice(); deckMode = later.length ? "browse" : "done"; }
  if (doShuffle) deck = shuffle(deck);
  deckIndex = 0;
  requeued = new Set();
  renderCard();
}
function renderThemes() {
  const box = $("#themeChips");
  box.textContent = "";
  ["全部"].concat(NCE_THEMES).forEach(t => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (t === cardTheme ? " active" : "");
    b.textContent = t;
    b.onclick = () => { cardTheme = t; rebuildDeck(false); };
    box.append(b);
  });
}
function renderCard() {
  renderThemes();
  const counts = cardCounts();
  $("#cKnown").textContent = String(counts.known);
  $("#cUnknown").textContent = String(counts.learning);
  $("#cLeft").textContent = String(counts.due);
  $("#cTotal").textContent = String(counts.total);
  const note = $("#cardNote");
  if (deckMode === "browse") {
    note.hidden = false;
    note.textContent = "今天没有到期的生词。下面这些还没到复习日，也可以翻着看。";
  } else note.hidden = true;
  const done = !deck.length;
  $("#flash").hidden = done;
  $("#cardDone").hidden = !done;
  $("#knowRow").style.visibility = done ? "hidden" : "visible";
  if (done) {
    $("#flashCount").textContent = deckMode === "done" ? "这一轮看完了" : "这个主题里还没有单词";
    return;
  }
  const c = deck[deckIndex];
  $("#cardTheme").textContent = c.theme;
  $("#cardTheme2").textContent = c.theme;
  $("#cardEn").textContent = c.en;
  $("#cardEn2").textContent = c.en;
  $("#cardZh").textContent = c.zh;
  $("#cardEx").textContent = c.ex;
  const holder = $("#cardEn2").parentElement;
  holder.querySelectorAll(".speak").forEach(n => n.remove());
  holder.append(speakBtn(c.en + ". " + c.ex));
  $(".back").querySelectorAll(".card-star").forEach(n => n.remove());
  const st = starBtn(c.en, c.zh, "单词卡", "word");
  st.classList.add("card-star");
  $(".back").append(st);
  $("#flashCount").textContent = "第 " + (deckIndex + 1) + " / " + deck.length + " 张";
  $("#flash").classList.remove("flipped");
}
function flipCard() {
  if ($("#flash").hidden) return;
  $("#flash").classList.toggle("flipped");
}
function onCard(know) {
  if (!deck.length) return;
  const card = deck[deckIndex];
  rateCard(card.en, know);
  const again = !know && !requeued.has(card.en);
  if (again) requeued.add(card.en);
  if (again) {
    const cur = deck.splice(deckIndex, 1)[0];
    deck.push(cur);
    if (deckIndex >= deck.length) deckIndex = 0;
  } else {
    deck.splice(deckIndex, 1);
    if (deckIndex >= deck.length) deckIndex = 0;
  }
  if (!deck.length) deckMode = "done";
  renderCard();
}

/* ---------- 语法 / 句型表 ---------- */
function renderGrammar() {
  const box = $("#grammarList");
  box.textContent = "";
  NCE_GRAMMAR.forEach((g, i) => {
    const d = document.createElement("details");
    if (i === 0) d.open = true;
    const sum = document.createElement("summary");
    sum.textContent = g.topic;
    const body = document.createElement("div");
    body.className = "acc-body";
    const table = document.createElement("table");
    g.points.forEach(pt => {
      const tr = document.createElement("tr");
      const td1 = document.createElement("td");
      td1.textContent = pt[0];
      const td2 = document.createElement("td");
      td2.append(document.createTextNode(pt[1]));
      const say = pullEnglish(pt[1]);
      if (say) td2.append(" ", speakBtn(say));
      tr.append(td1, td2);
      table.append(tr);
    });
    body.append(table);
    (g.mistakes || []).forEach(m => {
      const div = document.createElement("div");
      div.className = "mist";
      div.append(document.createTextNode("常见错误：" + m));
      const say = pullEnglish(m);
      if (say) div.append(" ", speakBtn(say));
      body.append(div);
    });
    d.append(sum, body);
    box.append(d);
  });
}
function renderPatterns() {
  const box = $("#patternList");
  box.textContent = "";
  NCE_PAIRS.forEach((p, i) => {
    const d = document.createElement("details");
    if (i === 0) d.open = true;
    const sum = document.createElement("summary");
    sum.textContent = "第 " + p.lessons + " 课 · " + p.titles.split("\n")[0];
    const body = document.createElement("div");
    body.className = "acc-body";
    const titles = document.createElement("div");
    titles.className = "muted";
    titles.textContent = p.titles.replace(/\n/g, "　/　");
    body.append(titles);
    p.patterns.forEach(line => {
      const row = document.createElement("div");
      row.className = "pat";
      const sp = document.createElement("span");
      sp.textContent = line;
      row.append(sp);
      const say = speakableFromLine(line);
      if (say) row.append(speakBtn(say), starBtn(say, "", "句型表 · L" + p.lessons, "sentence"));
      body.append(row);
    });
    const g = document.createElement("div");
    g.style.marginTop = "8px";
    const b = document.createElement("b");
    b.textContent = "语法点：";
    g.append(b, document.createTextNode(p.grammar));
    body.append(g);
    d.append(sum, body);
    box.append(d);
  });
  const foot = document.createElement("p");
  foot.className = "muted";
  foot.textContent = "学到第 41 课以后，在 data/lessons.js 的 NCE_PAIRS 末尾接着加 41–42、43–44。";
  box.append(foot);
}

/* ---------- 看图说话 ---------- */
let pi = 0;
let picJudged = false;
const picDone = new Set();
let picSet = [];
let picPos = 0;
let picBatch = 0;
const PIC_STATS = "nce1.picStats";
const PIC_DAY = "nce1.picDay";

function loadPicStats() {
  const s = store.get(PIC_STATS, {});
  return s && typeof s === "object" ? s : {};
}
function recordPic(p, ok) {
  if (!p) return;
  const stats = loadPicStats();
  stats[p.img] = { seen: true, wrong: !ok, last: dateKey(0) };
  store.set(PIC_STATS, stats);
  renderPicBank();
}
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function seededOrder(list, seed) {
  const a = list.slice();
  let s = seed >>> 0 || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    const tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
  }
  return a;
}
function picOrder() {
  const stats = loadPicStats();
  const unseen = [], wrong = [], done = [];
  NCE_PICTURES.forEach((p, i) => {
    const st = stats[p.img];
    const row = { p, i };
    if (!st || !st.seen) unseen.push(row);
    else if (st.wrong) wrong.push(row);
    else done.push(row);
  });
  const seed = hashStr(dateKey(0));
  return seededOrder(unseen, seed).concat(seededOrder(wrong, seed + 1), seededOrder(done, seed + 2));
}
function takePics(skip) {
  const fresh = picOrder().filter(x => !skip.has(x.p.img));
  const pool = fresh.length ? fresh : seededOrder(picOrder(), hashStr(dateKey(0) + ":batch:" + picBatch));
  return pool.slice(0, Math.min(5, pool.length)).map(x => x.i);
}
function savePicDay() {
  const today = dateKey(0);
  const prev = store.get(PIC_DAY, {});
  const history = (prev && prev.date === today && Array.isArray(prev.history)) ? prev.history.slice() : [];
  picSet.forEach(i => {
    const img = NCE_PICTURES[i].img;
    if (history.indexOf(img) < 0) history.push(img);
  });
  store.set(PIC_DAY, {
    date: today,
    batch: picBatch,
    pos: picPos,
    imgs: picSet.map(i => NCE_PICTURES[i].img),
    history: history
  });
}
function ensurePicSet() {
  const today = dateKey(0);
  const saved = store.get(PIC_DAY, null);
  if (saved && saved.date === today && Array.isArray(saved.imgs) && saved.imgs.length) {
    const idxs = saved.imgs.map(img => NCE_PICTURES.findIndex(p => p.img === img)).filter(i => i >= 0);
    if (idxs.length) {
      picSet = idxs;
      picBatch = saved.batch || 0;
      picPos = Math.min(saved.pos || 0, idxs.length - 1);
      pi = picSet[picPos];
      return;
    }
  }
  picBatch = 0;
  picPos = 0;
  picSet = takePics(new Set());
  pi = picSet[0] || 0;
  savePicDay();
}
function morePics() {
  const saved = store.get(PIC_DAY, {});
  const history = new Set((saved.history || []).concat(picSet.map(i => NCE_PICTURES[i].img)));
  picBatch += 1;
  picPos = 0;
  picSet = takePics(history);
  pi = picSet[0] || 0;
  savePicDay();
  renderPic();
}
function renderPicBank() {
  const el = $("#picBankLine");
  if (!el) return;
  const stats = loadPicStats();
  let done = 0;
  NCE_PICTURES.forEach(p => { if (stats[p.img] && stats[p.img].seen) done++; });
  el.textContent = "图库 " + NCE_PICTURES.length + " 张 · 已练 " + done + " 张";
}
function picBadWords(p, raw, t) {
  const bad = new Set();
  const refs = new Set();
  p.refs.forEach(r => norm(r).split(" ").forEach(w => { if (w) refs.add(w); }));
  const student = norm(raw).split(" ").filter(Boolean);
  student.forEach(w => { if (!refs.has(w)) bad.add(w); });
  const pluralOf = { man: "men", woman: "women", child: "children", foot: "feet", tooth: "teeth", mouse: "mice", person: "people", knife: "knives" };
  p.checks.forEach(c => {
    if (!c.bad(t)) return;
    if (/复数|-s/.test(c.label)) {
      student.forEach(w => {
        const plural = pluralOf[w] || w + "s";
        if (refs.has(plural) || refs.has(w + "es")) bad.add(w);
      });
    }
    /* 检查点要求 the + 名词时，标出 a/an，或标出前面没有 the 的那个名词。 */
    const phrase = ((c.label || "") + " " + (c.tip || "")).toLowerCase();
    const nouns = phrase.match(/\bthe ([a-z]+)\b/g) || [];
    nouns.forEach(pair => {
      const noun = pair.split(" ")[1];
      student.forEach((w, i) => {
        if (w !== noun) return;
        const prev = student[i - 1];
        if (prev === "a" || prev === "an") bad.add(prev);
        else if (prev !== "the") bad.add(w);
      });
    });
    if (/\bare\b/.test(phrase) && student.indexOf("is") >= 0 && student.indexOf("are") < 0) bad.add("is");
    if (/\bis\b/.test(phrase) && !/\bare\b/.test(phrase) && student.indexOf("are") >= 0 && student.indexOf("is") < 0) bad.add("are");
  });
  return bad;
}

function renderPic() {
  if (!picSet.length) ensurePicSet();
  pi = picSet[picPos] || 0;
  const p = NCE_PICTURES[pi];
  const img = $("#picImg");
  img.src = p.img;
  img.alt = p.alt || "看图说话插图";
  $("#picCount").textContent = "第 " + (picPos + 1) + "/" + picSet.length + " 张";
  renderPicBank();
  const last = picPos >= picSet.length - 1;
  $("#picPrev").disabled = picPos === 0;
  $("#picNext").hidden = last;
  if ($("#picMore")) $("#picMore").hidden = !last;
  const t = $("#picTargets");
  t.textContent = "";
  p.targets.forEach(x => {
    const s = document.createElement("span");
    s.className = "chip mini";
    s.textContent = x;
    t.append(s);
  });
  $("#picInput").value = "";
  $("#picInput").className = "input";
  $("#picFeedback").hidden = true;
  picJudged = false;
}
function checkPic() {
  const val = $("#picInput").value;
  if (!val.trim()) return;
  const p = NCE_PICTURES[pi];
  const t = norm(val);
  const ok = p.refs.some(r => norm(r) === t);
  const fb = $("#picFeedback");
  fb.hidden = false;
  fb.className = "feedback " + (ok ? "good" : "bad");
  const input = $("#picInput");
  input.classList.remove("right", "wrong");
  input.classList.add(ok ? "right" : "wrong");
  setHead($("#picFbHead"), ok, ok ? "很好！和参考答案一致" : "意思可能对，但有几个检查点要看看");
  const y = $("#picYours");
  y.textContent = "";
  const lbl = document.createElement("span");
  lbl.className = "lbl";
  lbl.textContent = "你写的：";
  const span = document.createElement("span");
  span.className = "yours-text";
  const badWords = ok ? new Set() : picBadWords(p, val, t);
  val.trim().split(/(\s+)/).forEach(tok => {
    const w = tok.toLowerCase().replace(/[^a-z']/g, "");
    if (w && badWords.has(w)) {
      const m = document.createElement("mark");
      m.textContent = tok;
      span.append(m);
    } else span.append(tok);
  });
  y.append(lbl, span);
  const cl = $("#picChecks");
  cl.textContent = "";
  p.checks.forEach(c => {
    const good = c.test(t) && !c.bad(t);
    const d = document.createElement("div");
    d.className = "cp " + (good ? "ok" : "bad");
    const ic = document.createElement("span");
    ic.className = "cp-ic";
    ic.textContent = good ? "✓" : "✗";
    const b = document.createElement("b");
    b.textContent = c.label;
    const tip = document.createElement("span");
    tip.className = "cp-tip";
    tip.textContent = good ? "" : c.tip;
    d.append(ic, b, tip);
    cl.append(d);
  });
  const rl = $("#picRefs");
  rl.textContent = "";
  p.refs.forEach(r => {
    const li = document.createElement("li");
    const s = document.createElement("span");
    s.textContent = r;
    li.append(s, speakBtn(r), starBtn(r, "", "看图说话", "sentence"));
    rl.append(li);
  });
  const self = $("#picSelf");
  if (ok) {
    self.hidden = true;
    if (!picDone.has(p.img)) { picDone.add(p.img); picJudged = true; bumpQuestion(true); }
    else picJudged = true;
    recordPic(p, true);
  } else {
    self.hidden = false;
    if (!picDone.has(p.img)) {
      picJudged = false;
      $("#selfYes").hidden = false;
      $("#selfNo").hidden = false;
      $("#selfDone").hidden = true;
    }
  }
}
function selfEval(good) {
  const p = NCE_PICTURES[pi];
  if (picDone.has(p.img)) return;
  picDone.add(p.img);
  picJudged = true;
  $("#selfYes").hidden = true;
  $("#selfNo").hidden = true;
  const d = $("#selfDone");
  d.hidden = false;
  d.textContent = good ? "已记录：意思对。下次注意上面的检查点。" : "已记入错题本。对照参考答案再读两遍。";
  bumpQuestion(good);
  recordPic(p, good);
  if (!good) {
    addWrong(qItem({
      id: "pic:" + p.img,
      kind: "看图",
      q: "看图说话：" + (p.alt || "描述这幅图"),
      a: p.refs.slice(),
      starEn: p.refs[0],
      starZh: p.alt || "",
      starType: "sentence",
      src: "看图说话"
    }));
  }
}

/* ---------- 动词变形 ---------- */
let verbView = "study";
let verbKindFilter = "全部";
let verbForm = "past";
let verbScope = "today";
let verbBatch = 0;
let verbDayIds = [];
let vq = null;
const VERB_LEARNED = "nce1.verbLearned";
const VERB_DAY = "nce1.verbDay";

function loadVerbLearned() {
  const s = store.get(VERB_LEARNED, {});
  return s && typeof s === "object" ? s : {};
}
function verbIsLearned(id) {
  const s = loadVerbLearned()[id];
  return !!(s && s.learned);
}
function renderVerbProgress() {
  const el = $("#verbProgress");
  if (!el) return;
  let n = 0;
  NCE_VERBS.forEach(v => { if (verbIsLearned(v.id)) n++; });
  el.textContent = "已学 " + n + " / " + NCE_VERBS.length + " 个动词";
}
function interleaveVerbs(a, b) {
  const out = [];
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) {
    if (a[i]) out.push(a[i]);
    if (b[i]) out.push(b[i]);
  }
  return out;
}
function verbStudyPool() {
  const unI = [], unR = [], doneI = [], doneR = [];
  NCE_VERBS.forEach(v => {
    if (!verbIsLearned(v.id)) (v.irregular ? unI : unR).push(v);
    else (v.irregular ? doneI : doneR).push(v);
  });
  return interleaveVerbs(unI, unR).concat(interleaveVerbs(doneI, doneR));
}
function pickVerbSlice(pool, salt) {
  if (!pool.length) return [];
  if (pool.length <= 5) return pool.slice();
  /* 只在最前面几个里换起点，所以每天不同，但仍是最常见的那一批。 */
  const starts = [0, 2, 4].filter(n => n + 5 <= pool.length);
  const start = starts[hashStr(dateKey(0) + ":verbs:" + salt) % starts.length];
  return pool.slice(start, start + 5);
}
function saveVerbDay() {
  const today = dateKey(0);
  const prev = store.get(VERB_DAY, {});
  const history = (prev && prev.date === today && Array.isArray(prev.history)) ? prev.history.slice() : [];
  verbDayIds.forEach(id => { if (history.indexOf(id) < 0) history.push(id); });
  store.set(VERB_DAY, { date: today, batch: verbBatch, ids: verbDayIds.slice(), history: history });
}
function ensureVerbDay() {
  const today = dateKey(0);
  const saved = store.get(VERB_DAY, null);
  if (saved && saved.date === today && Array.isArray(saved.ids) && saved.ids.length) {
    const ids = saved.ids.filter(id => NCE_VERBS.some(v => v.id === id));
    if (ids.length) {
      verbBatch = saved.batch || 0;
      verbDayIds = ids;
      return;
    }
  }
  verbBatch = 0;
  verbDayIds = pickVerbSlice(verbStudyPool(), 0).map(v => v.id);
  saveVerbDay();
}
function todayVerbSet() {
  ensureVerbDay();
  return verbDayIds.map(id => NCE_VERBS.find(v => v.id === id)).filter(Boolean);
}
function moreVerbs() {
  const saved = store.get(VERB_DAY, {});
  const history = new Set((saved.history || []).concat(verbDayIds));
  verbBatch += 1;
  const fresh = verbStudyPool().filter(v => !history.has(v.id));
  const next = pickVerbSlice(fresh.length ? fresh : verbStudyPool(), verbBatch);
  verbDayIds = next.map(v => v.id);
  saveVerbDay();
  renderVerbStudy();
}
function markVerbsLearned() {
  const stats = loadVerbLearned();
  const today = dateKey(0);
  verbDayIds.forEach(id => { stats[id] = { learned: true, date: today }; });
  store.set(VERB_LEARNED, stats);
  renderVerbStudy();
}
function verbsForScope() {
  if (verbScope === "learned") return NCE_VERBS.filter(v => verbIsLearned(v.id));
  if (verbScope === "all") return NCE_VERBS.slice();
  return todayVerbSet();
}
function renderVerbStudy() {
  ensureVerbDay();
  renderVerbProgress();
  const verbs = todayVerbSet();
  const done = verbs.length > 0 && verbs.every(v => verbIsLearned(v.id));
  const learn = $("#verbLearn");
  if (learn) {
    learn.disabled = done;
    learn.textContent = done ? "这组已学完" : "我学完了";
  }
  const label = $("#verbStudyLabel");
  if (label) label.textContent = "第 " + (verbBatch + 1) + " 组 · 今天的 " + verbs.length + " 个";
  const box = $("#verbStudyCards");
  if (!box) return;
  box.textContent = "";
  verbs.forEach(v => {
    const card = document.createElement("article");
    card.className = "verb-card";
    const head = document.createElement("div");
    head.className = "verb-card-head";
    const title = document.createElement("div");
    const strong = document.createElement("b");
    strong.className = "verb-base";
    strong.textContent = v.base;
    const zh = document.createElement("span");
    zh.className = "muted";
    zh.textContent = "　" + v.zh;
    const flag = document.createElement("span");
    flag.className = "verb-flag " + (v.irregular ? "irr" : "reg");
    flag.textContent = v.irregular ? "不规则" : "规则";
    title.append(strong, zh, flag);
    if (verbIsLearned(v.id)) {
      const tag = document.createElement("span");
      tag.className = "verb-flag reg";
      tag.textContent = "已学";
      title.append(tag);
    }
    const sayAll = [v.base, formsOf(v.past)[0], formsOf(v.pp)[0], formsOf(v.ing)[0]].join(", ");
    const actions = document.createElement("div");
    actions.append(speakBtn(sayAll), starBtn(verbLine(v), v.zh, "动词变形", "phrase"));
    head.append(title, actions);
    const forms = document.createElement("div");
    forms.className = "verb-forms";
    [
      ["原形", [v.base]],
      ["过去式", formsOf(v.past)],
      ["过去分词", formsOf(v.pp)],
      ["-ing", formsOf(v.ing)]
    ].forEach(([lab, list]) => {
      const cell = document.createElement("div");
      cell.className = "verb-form";
      const l = document.createElement("span");
      l.className = "lbl";
      l.textContent = lab;
      const row = document.createElement("div");
      row.className = "verb-form-row";
      const b = document.createElement("b");
      b.textContent = list.join(" / ");
      row.append(b, speakBtn(list[0]));
      cell.append(l, row);
      forms.append(cell);
    });
    card.append(head, forms);
    if (v.note) {
      const note = document.createElement("p");
      note.className = "muted small-txt";
      note.textContent = v.note;
      card.append(note);
    }
    box.append(card);
  });
}

function verbLine(v) {
  return v.base + " — " + formsOf(v.past)[0] + " — " + formsOf(v.pp)[0] + " — " + formsOf(v.ing)[0];
}
function makeVerbQuestion(v, form) {
  const past = formsOf(v.past), pp = formsOf(v.pp), ing = formsOf(v.ing);
  const label = v.base + "（" + v.zh + "）";
  const common = {
    kind: "动词",
    hint: v.note || "",
    starEn: verbLine(v),
    starZh: v.zh,
    starType: "phrase",
    src: "动词变形",
    promptBase: v.base,
    promptZh: v.zh
  };
  if (form === "all") {
    return qItem(Object.assign({}, common, {
      id: "verb:" + v.id + ":all",
      q: "写出 " + label + " 的过去式、过去分词和 -ing",
      kicker: "三个都写，用空格或 / 隔开：",
      a: [past[0] + " / " + pp[0] + " / " + ing[0]],
      slots: [past, pp, ing],
      speak: [past[0], pp[0], ing[0]].join(", "),
      formLabel: "三个都写"
    }));
  }
  const spec = {
    past: ["过去式", past, "写出过去式："],
    pp: ["过去分词", pp, "写出过去分词："],
    ing: ["现在分词 -ing", ing, "写出现在分词："]
  }[form];
  return qItem(Object.assign({}, common, {
    id: "verb:" + v.id + ":" + form,
    q: label + " 的" + spec[0],
    kicker: spec[2],
    a: spec[1].slice(),
    speak: spec[1][0],
    formLabel: spec[0]
  }));
}
function saveVq() {
  if (!vq) return;
  store.set(KEY.vq, { items: vq.items, index: vq.index, phase: vq.phase, attempts: vq.attempts, scored: vq.scored || {}, form: verbForm, scope: verbScope });
}
function newVerbQuiz() {
  const pool = verbsForScope();
  const picked = shuffle(pool).slice(0, Math.min(QUIZ_SIZE, pool.length));
  vq = {
    items: picked.map(v => makeVerbQuestion(v, verbForm)),
    index: 0, phase: picked.length ? "ask" : "empty", attempts: {}, scored: {},
    scope: verbScope, form: verbForm
  };
  saveVq();
  renderVerbQuiz();
}
function renderVerbTable() {
  const chips = $("#verbFilter");
  chips.textContent = "";
  ["全部", "规则", "不规则"].forEach(name => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (name === verbKindFilter ? " active" : "");
    b.textContent = name;
    b.onclick = () => { verbKindFilter = name; renderVerbTable(); };
    chips.append(b);
  });
  const q = $("#verbSearch").value.trim().toLowerCase();
  const rows = NCE_VERBS.filter(v => {
    if (verbKindFilter === "规则" && v.irregular) return false;
    if (verbKindFilter === "不规则" && !v.irregular) return false;
    if (!q) return true;
    const blob = (v.base + " " + v.zh + " " + formsOf(v.past).join(" ") + " " + formsOf(v.pp).join(" ") + " " + formsOf(v.ing).join(" ")).toLowerCase();
    return blob.includes(q);
  });
  const table = $("#verbTable");
  table.textContent = "";
  const thead = document.createElement("thead");
  const hr = document.createElement("tr");
  ["原形", "过去式", "过去分词", "-ing", "意思", ""].forEach(h => {
    const th = document.createElement("th");
    th.textContent = h;
    hr.append(th);
  });
  thead.append(hr);
  const tb = document.createElement("tbody");
  if (!rows.length) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 6;
    td.className = "empty-line";
    td.textContent = "没有找到这个动词。";
    tr.append(td);
    tb.append(tr);
  }
  rows.forEach(v => {
    const tr = document.createElement("tr");
    const td0 = document.createElement("td");
    const strong = document.createElement("span");
    strong.className = "verb-base";
    strong.textContent = v.base;
    const flag = document.createElement("span");
    flag.className = "verb-flag " + (v.irregular ? "irr" : "reg");
    flag.textContent = v.irregular ? "不规则" : "规则";
    td0.append(strong, flag);
    const cell = text => { const td = document.createElement("td"); td.textContent = text; return td; };
    const act = document.createElement("td");
    const say = [v.base, formsOf(v.past)[0], formsOf(v.pp)[0], formsOf(v.ing)[0]].join(", ");
    act.append(speakBtn(say), starBtn(verbLine(v), v.zh, "动词变形", "phrase"));
    tr.append(td0, cell(formsOf(v.past).join(" / ")), cell(formsOf(v.pp).join(" / ")), cell(formsOf(v.ing).join(" / ")), cell(v.zh), act);
    tb.append(tr);
  });
  table.append(thead, tb);
}
function renderVerbRules() {
  const box = $("#verbRules");
  box.textContent = "";
  NCE_VERB_RULES.forEach((g, i) => {
    const d = document.createElement("details");
    if (i === 2) d.open = true;
    const sum = document.createElement("summary");
    sum.textContent = g.title;
    const body = document.createElement("div");
    body.className = "acc-body";
    const table = document.createElement("table");
    g.points.forEach(pt => {
      const tr = document.createElement("tr");
      const td1 = document.createElement("td");
      td1.textContent = pt[0];
      const td2 = document.createElement("td");
      td2.textContent = pt[1];
      const say = pullEnglish(pt[1]);
      if (say) td2.append(" ", speakBtn(say));
      tr.append(td1, td2);
      table.append(tr);
    });
    body.append(table);
    (g.mistakes || []).forEach(m => {
      const div = document.createElement("div");
      div.className = "mist";
      div.textContent = "常见错误：" + m;
      body.append(div);
    });
    d.append(sum, body);
    box.append(d);
  });
}
function renderVerbQuiz() {
  const chips = $("#verbFormChips");
  chips.hidden = verbView !== "quiz";
  chips.textContent = "";
  VERB_FORMS.forEach(f => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (f.id === verbForm ? " active" : "");
    b.textContent = f.label;
    b.onclick = () => { verbForm = f.id; newVerbQuiz(); };
    chips.append(b);
  });
  $$("#verbScope .chip").forEach(b => b.classList.toggle("active", b.dataset.scope === verbScope));
  if (!vq) return;
  const view = $("#verbQuizView");
  const sum = $("#verbSummary");
  const input = $("#verbInput");
  if (!vq.items.length || vq.phase === "empty") {
    view.hidden = verbView !== "quiz";
    sum.hidden = true;
    $("#verbProg").textContent = "没有题目";
    $("#verbKind").textContent = "";
    $("#verbBar").style.width = "0%";
    $("#verbKicker").textContent = "变形测验";
    $("#verbPrompt").textContent = verbScope === "learned" ? "还没有已学的动词。先在今日学习里点「我学完了」。" : "这个范围里暂时没有动词。";
    $("#verbZh").textContent = "";
    $("#verbFeedback").hidden = true;
    input.value = "";
    input.disabled = true;
    $("#verbSubmit").disabled = true;
    return;
  }
  input.disabled = false;
  $("#verbSubmit").disabled = false;
  if (vq.phase === "done") {
    view.hidden = true;
    sum.hidden = false;
    renderSummary(sum, vq, "再来一组", newVerbQuiz);
    return;
  }
  view.hidden = verbView !== "quiz";
  sum.hidden = true;
  const item = vq.items[vq.index];
  const n = vq.items.length;
  $("#verbProg").textContent = "第 " + (vq.index + 1) + "/" + n + " 题";
  $("#verbKind").textContent = item.formLabel || "动词";
  $("#verbBar").style.width = ((vq.index + 1) / n * 100) + "%";
  $("#verbKicker").textContent = item.kicker;
  $("#verbPrompt").textContent = item.promptBase || item.q;
  $("#verbZh").textContent = item.promptZh || "";
  input.placeholder = item.slots ? "三个形式用空格或 / 隔开" : "在这里输入变形…";
  $("#verbNext").textContent = vq.index + 1 >= n ? "看结果" : "下一题 →";
  if (vq.phase === "ask") {
    input.value = "";
    input.className = "input";
    $("#verbFeedback").hidden = true;
  } else {
    const att = vq.attempts[String(vq.index)];
    input.value = att ? att.input : "";
    showFeedback($("#verbFeedback"), $("#verbFbHead"), $("#verbFbAnswer"), $("#verbFbHint"), input, item, input.value);
  }
}
function setVerbView(mode) {
  verbView = mode;
  $$("#verbMode .chip").forEach(c => c.classList.toggle("active", c.dataset.mode === mode));
  const quizOn = mode === "quiz";
  $("#verbStudyView").hidden = mode !== "study";
  $("#verbTableView").hidden = mode !== "table";
  $("#verbScope").hidden = !quizOn;
  $("#verbFormChips").hidden = !quizOn;
  if (mode !== "quiz") {
    $("#verbQuizView").hidden = true;
    $("#verbSummary").hidden = true;
  }
  if (mode === "study") { renderVerbStudy(); return; }
  if (mode === "table") { renderVerbTable(); return; }
  if (!vq || vq.scope !== verbScope) newVerbQuiz();
  else renderVerbQuiz();
}
function checkVerb(typed) {
  if (!vq || vq.phase === "done") return;
  const input = document.getElementById("verbInput");
  const val = typed != null ? String(typed) : input.value;
  if (!val.trim()) return;
  const item = vq.items[vq.index];
  const key = String(vq.index);
  const ok = itemMatches(val, item);
  if (!vq.scored) vq.scored = {};
  const first = !vq.scored[key];
  vq.attempts[key] = { ok: ok, input: val };
  if (first) {
    vq.scored[key] = true;
    if (!ok) addWrong(item);
    bumpQuestion(ok);
  } else if (ok) dropFreshWrong(item.id);
  vq.phase = "feedback";
  input.value = val;
  saveVq();
  renderVerbQuiz();
}
function nextVerb() {
  if (!vq || vq.phase !== "feedback") return;
  if (vq.index + 1 >= vq.items.length) vq.phase = "done";
  else { vq.index++; vq.phase = "ask"; }
  saveVq();
  renderVerbQuiz();
  if (vq.phase === "ask") $("#verbInput").focus();
}
function retryVerb() {
  if (!vq) return;
  vq.phase = "ask";
  saveVq();
  renderVerbQuiz();
  $("#verbInput").focus();
}

/* ---------- 音标 ---------- */
let ipaSelected = (window.NCE_IPA && NCE_IPA[0] && NCE_IPA[0].ipa) || "iː";
let ear = null;
let ipaAudio = null;

function ipaRecording(symbol) {
  const map = window.NCE_IPA_AUDIO || {};
  return map[symbol] || "";
}
function playIpa(symbol, btn) {
  const s = NCE_IPA.find(x => x.ipa === symbol);
  if (!s) return;
  if (window.speechSynthesis) speechSynthesis.cancel();
  if (ipaAudio) { ipaAudio.pause(); ipaAudio = null; }
  const file = ipaRecording(symbol);
  if (file) {
    const audio = new Audio(file);
    ipaAudio = audio;
    if (btn) btn.classList.add("playing");
    const done = () => {
      if (btn) btn.classList.remove("playing");
      if (ipaAudio === audio) ipaAudio = null;
    };
    audio.onended = done;
    audio.onerror = () => {
      done();
      const word = s.examples && s.examples[0] && s.examples[0].word;
      if (word) speak(word, 0.9, btn);
    };
    const started = audio.play();
    if (started && typeof started.catch === "function") started.catch(done);
    return;
  }
  const word = s.examples && s.examples[0] && s.examples[0].word;
  if (word) speak(word, 0.9, btn);
}
function ipaTile(s) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "ipa-tile" + (s.ipa === ipaSelected ? " active" : "");
  b.append(document.createTextNode(s.ipa));
  if (s.voice) {
    const sm = document.createElement("small");
    sm.textContent = s.voice;
    b.append(sm);
  }
  if (!ipaRecording(s.ipa)) {
    const note = document.createElement("small");
    note.className = "ipa-fallback";
    note.textContent = "播放例词";
    b.append(note);
  }
  b.onclick = () => {
    ipaSelected = s.ipa;
    renderIpa();
    playIpa(s.ipa);
  };
  return b;
}
function renderIpa() {
  const box = $("#ipaGroups");
  box.textContent = "";
  ["长元音", "短元音", "双元音", "清浊成对", "其他辅音"].forEach(name => {
    const items = NCE_IPA.filter(s => s.group === name);
    if (!items.length) return;
    const sec = document.createElement("div");
    sec.className = "ipa-sec";
    const h = document.createElement("h3");
    h.textContent = name === "清浊成对" ? "清辅音 / 浊辅音" : name;
    sec.append(h);
    const grid = document.createElement("div");
    grid.className = "ipa-grid";
    if (name === "清浊成对") {
      const seen = new Set();
      items.forEach(s => {
        if (seen.has(s.ipa) || s.voice !== "清") return;
        const partner = NCE_IPA.find(x => x.ipa === s.partner);
        seen.add(s.ipa);
        if (partner) seen.add(partner.ipa);
        const pair = document.createElement("div");
        pair.className = "ipa-pair";
        pair.append(ipaTile(s));
        if (partner) pair.append(ipaTile(partner));
        grid.append(pair);
      });
    } else items.forEach(s => grid.append(ipaTile(s)));
    sec.append(grid);
    box.append(sec);
  });
  renderIpaDetail();
}
function renderIpaDetail() {
  const s = NCE_IPA.find(x => x.ipa === ipaSelected) || NCE_IPA[0];
  const box = $("#ipaDetail");
  box.textContent = "";
  const head = document.createElement("div");
  head.className = "ipa-head";
  const sym = document.createElement("div");
  sym.className = "ipa-symbol";
  sym.textContent = "/" + s.ipa + "/";
  const replay = document.createElement("button");
  replay.type = "button";
  replay.className = "speak";
  replay.innerHTML = SPEAKER_SVG;
  replay.setAttribute("aria-label", ipaRecording(s.ipa) ? "再听这个音" : "播放例词");
  replay.onclick = e => { e.stopPropagation(); playIpa(s.ipa, replay); };
  head.append(sym, replay);
  const meta = document.createElement("div");
  meta.className = "muted";
  meta.textContent = s.group + (s.voice ? " · " + s.voice + "辅音" : "") + " · 常见拼写：" + s.spellings;
  box.append(head);
  if (!ipaRecording(s.ipa) && s.examples && s.examples[0]) {
    const note = document.createElement("div");
    note.className = "muted small-txt";
    note.textContent = "播放例词 " + s.examples[0].word + "（没有单独的音素录音）";
    box.append(note);
  }
  const tip = document.createElement("div");
  tip.className = "ipa-tip";
  tip.textContent = s.tip;
  box.append(meta, tip);
  if (s.contrast) {
    const c = document.createElement("div");
    c.className = "frame-tip";
    c.append(document.createTextNode("和 /" + s.contrast.ipa + "/ 对比： " + s.contrast.note));
    if (s.contrast.pairs) {
      const line = document.createElement("div");
      line.className = "ipa-ex";
      s.contrast.pairs.forEach(pair => {
        pair.forEach(w => {
          const ex = document.createElement("span");
          ex.className = "ex";
          ex.append(document.createTextNode(w), speakBtn(w), starBtn(w, "", "音标", "word"));
          line.append(ex);
        });
      });
      c.append(line);
    }
    box.append(c);
  }
  const exs = document.createElement("div");
  exs.className = "ipa-ex";
  s.examples.forEach(ex => {
    const span = document.createElement("span");
    span.className = "ex";
    const w = document.createElement("span");
    w.textContent = ex.word;
    const ip = document.createElement("span");
    ip.className = "ipa";
    ip.textContent = ex.ipa;
    const sp = document.createElement("span");
    sp.className = "muted small-txt";
    sp.textContent = ex.spelling;
    span.append(w, ip, sp, speakBtn(ex.word), starBtn(ex.word, "", "音标", "word"));
    exs.append(span);
  });
  box.append(exs);
}
function newEar() {
  ear = {
    items: shuffle(NCE_MIN_PAIRS).slice(0, 8).map(p => ({
      words: p.words.slice(),
      answer: Math.random() < 0.5 ? p.words[0] : p.words[1],
      focus: p.focus
    })),
    index: 0,
    phase: "ask",
    attempts: {},
    score: 0
  };
  renderEar(true);
}
function renderEar(autoplay) {
  const box = $("#earBox");
  box.textContent = "";
  if (!canSpeak()) {
    const note = document.createElement("p");
    note.className = "muted";
    note.textContent = "这台浏览器没有英语朗读。例词和听音题会没声音；点音标仍会播放已经下载的录音。";
    box.append(note);
  }
  if (!ear) {
    const p = document.createElement("p");
    p.className = "muted";
    p.textContent = "点开始后会朗读一个单词。选出你听到的那个，不要看口型，先听。";
    const b = document.createElement("button");
    b.type = "button";
    b.className = "btn primary";
    b.textContent = "开始";
    b.onclick = newEar;
    box.append(p, b);
    return;
  }
  if (ear.phase === "done") {
    const h = document.createElement("div");
    h.className = "sum-score";
    h.textContent = "听对 " + ear.score + " / " + ear.items.length;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn primary";
    btn.textContent = "再来一组";
    btn.onclick = newEar;
    box.append(h, btn);
    return;
  }
  const item = ear.items[ear.index];
  const label = document.createElement("div");
  label.className = "prog-label";
  label.textContent = "第 " + (ear.index + 1) + "/" + ear.items.length + " 题 · " + item.focus;
  const play = document.createElement("button");
  play.type = "button";
  play.className = "btn ghost";
  play.style.marginTop = "10px";
  play.textContent = "🔊 再听一遍";
  play.onclick = () => { if (window.speechSynthesis) speechSynthesis.cancel(); speak(item.answer, 0.92, play); };
  const choices = document.createElement("div");
  choices.className = "ear-choices";
  const answered = ear.attempts[String(ear.index)];
  item.words.forEach(w => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "pick";
    b.textContent = w;
    if (answered) {
      b.disabled = true;
      if (w === item.answer) b.classList.add("right");
      else if (w === answered.pick) b.classList.add("wrong");
    }
    b.onclick = () => chooseEar(w);
    choices.append(b);
  });
  box.append(label, play, choices);
  if (answered) {
    const fb = document.createElement("div");
    fb.className = "feedback " + (answered.ok ? "good" : "bad");
    const head = document.createElement("div");
    head.className = "fb-head";
    setHead(head, answered.ok, answered.ok ? "听对了" : "刚才读的是 " + item.answer);
    fb.append(head);
    const next = document.createElement("button");
    next.type = "button";
    next.className = "btn primary";
    next.style.marginTop = "10px";
    next.textContent = ear.index + 1 >= ear.items.length ? "看结果" : "下一题";
    next.onclick = nextEar;
    fb.append(next);
    box.append(fb);
  }
  if (autoplay && !answered) {
    if (window.speechSynthesis) speechSynthesis.cancel();
    speak(item.answer, 0.92);
  }
}
function chooseEar(w) {
  if (!ear || ear.phase === "done" || ear.attempts[String(ear.index)]) return;
  const item = ear.items[ear.index];
  const ok = w === item.answer;
  ear.attempts[String(ear.index)] = { ok, pick: w };
  if (ok) ear.score++;
  bumpQuestion(ok);
  renderEar(false);
}
function nextEar() {
  if (!ear) return;
  if (ear.index + 1 >= ear.items.length) ear.phase = "done";
  else ear.index++;
  renderEar(ear.phase !== "done");
}

/* ---------- 启动 ---------- */
function init() {
  if (!window.NCE_CARDS || !window.NCE_VERBS || !window.NCE_IPA || !window.NCE_PICTURES) {
    console.error("数据文件没有加载。请从网站根目录打开 index.html。");
    return;
  }
  loadNB();
  renderStats();
  renderWrong();
  renderNB();
  rebuildDeck(false);
  renderFrames();
  renderGrammar();
  renderPatterns();
  renderPic();
  renderVerbRules();
  ensureVerbDay();
  renderVerbProgress();
  setVerbView("study");
  renderIpa();
  renderEar(false);

  try { quizTopic = localStorage.getItem("nce1.quizTopic") || "全部"; } catch (e) {}
  if (QUIZ_TOPICS.indexOf(quizTopic) < 0) quizTopic = "全部";
  const saved = store.get(KEY.quiz, null);
  if (saved && Array.isArray(saved.items)) {
    quiz = saved;
    quiz.attempts = quiz.attempts || {};
    quiz.scored = quiz.scored || {};
    if (!Object.keys(quiz.scored).length) Object.keys(quiz.attempts).forEach(k => { quiz.scored[k] = true; });
    if (quiz.phase === "feedback" && !quiz.attempts[String(quiz.index)]) quiz.phase = "ask";
    renderQuiz(false);
  } else newMixedQuiz();

  const savedV = store.get(KEY.vq, null);
  if (savedV && Array.isArray(savedV.items)) {
    vq = savedV;
    vq.attempts = vq.attempts || {};
    vq.scored = vq.scored || {};
    if (!Object.keys(vq.scored).length) Object.keys(vq.attempts).forEach(k => { vq.scored[k] = true; });
    if (savedV.form) verbForm = savedV.form;
    if (vq.phase === "feedback" && !vq.attempts[String(vq.index)]) vq.phase = "ask";
  }

  $$(".tab").forEach(t => t.onclick = () => showTab(t.dataset.tab));
  let quizSnap = null;
  $("#submitBtn").addEventListener("mousedown", () => { quizSnap = document.getElementById("answerInput").value; });
  $("#submitBtn").onclick = () => {
    const typed = quizSnap != null ? quizSnap : document.getElementById("answerInput").value;
    quizSnap = null;
    checkQuiz(typed);
  };
  $("#nextBtn").onclick = nextQuiz;
  $("#retryBtn").onclick = retryQuiz;
  bindEnter($("#answerInput"), typed => {
    if (!quiz || quiz.phase === "done") return;
    if (quiz.phase === "feedback") nextQuiz();
    else checkQuiz(typed);
  });
  $("#practiceWrong").onclick = startWrongPractice;

  $("#frameSubmit").onclick = checkFrame;
  $("#nextWord").onclick = nextFrameWord;
  bindEnter($("#frameInput"), () => checkFrame());

  $("#flash").onclick = flipCard;
  $("#flash").addEventListener("keydown", e => {
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); flipCard(); }
  });
  $("#flipBtn").onclick = flipCard;
  $("#yesBtn").onclick = () => onCard(true);
  $("#noBtn").onclick = () => onCard(false);
  $("#shuffleBtn").onclick = () => { deck = shuffle(deck); deckIndex = 0; renderCard(); };
  $("#cardAgain").onclick = () => rebuildDeck(true);

  $("#picSubmit").onclick = checkPic;
  bindEnter($("#picInput"), () => checkPic());
  $("#selfYes").onclick = () => selfEval(true);
  $("#selfNo").onclick = () => selfEval(false);
  $("#picPrev").onclick = () => {
    if (picPos <= 0) return;
    picPos--;
    savePicDay();
    renderPic();
  };
  $("#picNext").onclick = () => {
    if (picPos >= picSet.length - 1) return;
    picPos++;
    savePicDay();
    renderPic();
  };
  $("#picMore").onclick = () => morePics();

  $$("#addTags .tag").forEach(b => b.onclick = () => {
    const t = b.dataset.tag;
    if (addTagsSel.has(t)) addTagsSel.delete(t); else addTagsSel.add(t);
    b.classList.toggle("active", addTagsSel.has(t));
  });
  $("#addBtn").onclick = () => {
    const en = $("#addWord").value.trim();
    if (!en) { $("#addWord").focus(); return; }
    if (!hasItem(en)) {
      const words = en.split(/\s+/).length;
      notebook.unshift({
        en,
        zh: $("#addZh").value.trim(),
        note: $("#addNote").value.trim(),
        tags: [...addTagsSel],
        src: "自己添加",
        type: words > 2 ? "sentence" : words > 1 ? "phrase" : "word"
      });
    }
    $("#addWord").value = "";
    $("#addZh").value = "";
    $("#addNote").value = "";
    addTagsSel.clear();
    $$("#addTags .tag").forEach(b => b.classList.remove("active"));
    saveNB();
    renderNB();
  };
  $("#addWord").addEventListener("keydown", e => { if (e.key === "Enter") $("#addBtn").click(); });
  $$("#speedSeg button").forEach(b => b.onclick = () => {
    speed = +b.dataset.speed;
    $$("#speedSeg button").forEach(x => x.classList.toggle("on", x === b));
  });
  $$("#repeatSeg button").forEach(b => b.onclick = () => {
    repeatN = +b.dataset.rep;
    $$("#repeatSeg button").forEach(x => x.classList.toggle("on", x === b));
  });
  $("#playAllBtn").onclick = () => { $("#playAllBtn").classList.contains("stop") ? stopPlaylist() : playAll(); };

  $$("#verbMode .chip").forEach(c => c.onclick = () => setVerbView(c.dataset.mode));
  $$("#verbScope .chip").forEach(c => c.onclick = () => {
    if (verbScope === c.dataset.scope) return;
    verbScope = c.dataset.scope;
    newVerbQuiz();
  });
  $("#verbLearn").onclick = markVerbsLearned;
  $("#verbMore").onclick = moreVerbs;
  $("#verbSearch").addEventListener("input", renderVerbTable);
  let verbSnap = null;
  $("#verbSubmit").addEventListener("mousedown", () => { verbSnap = document.getElementById("verbInput").value; });
  $("#verbSubmit").onclick = () => {
    const typed = verbSnap != null ? verbSnap : document.getElementById("verbInput").value;
    verbSnap = null;
    checkVerb(typed);
  };
  $("#verbNext").onclick = nextVerb;
  $("#verbRetry").onclick = retryVerb;
  bindEnter($("#verbInput"), typed => {
    if (!vq || vq.phase === "done") return;
    if (vq.phase === "feedback") nextVerb();
    else checkVerb(typed);
  });

  let tab = "today";
  try { tab = localStorage.getItem("nce1.tab") || "today"; } catch (e) {}
  showTab(tab);
  $("#answerInput").blur();
}

init();
