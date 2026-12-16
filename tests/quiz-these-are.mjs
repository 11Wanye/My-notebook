/* 回归：第 4 题「这些是什么？」交卷时不能把上一题的 what is this? 写回输入框。
 * 用法：先在仓库根目录开 python3 -m http.server 8765，再 node tests/quiz-these-are.mjs
 */
const PORT = process.env.CDP_PORT || "9566";
const SITE = process.env.SITE || "http://127.0.0.1:8765/";
import { spawn } from "node:child_process";

const chrome = spawn("google-chrome", [
  "--headless=new", "--disable-gpu", "--no-sandbox", "--disable-dev-shm-usage",
  "--remote-debugging-port=" + PORT, "--user-data-dir=/tmp/chrome-quiz-regression", "about:blank"
], { stdio: "ignore" });
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function wait() {
  for (let i = 0; i < 40; i++) {
    try { if ((await fetch("http://127.0.0.1:" + PORT + "/json/version")).ok) return; } catch (e) {}
    await sleep(120);
  }
  throw new Error("Chrome 没有起来");
}
await wait();
const tab = await (await fetch("http://127.0.0.1:" + PORT + "/json/new?" + SITE, { method: "PUT" })).json();
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener("open", r));
let id = 0;
const pending = new Map();
ws.addEventListener("message", ev => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const p = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? p.reject(new Error(JSON.stringify(msg.error))) : p.resolve(msg.result);
  }
});
const send = (method, params = {}) => {
  const i = ++id;
  ws.send(JSON.stringify({ id: i, method, params }));
  return new Promise((res, rej) => pending.set(i, { resolve: res, reject: rej }));
};
async function ev(expression) {
  const r = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
}
await send("Runtime.enable");
await sleep(400);
const result = await ev(`(() => {
  const input = document.getElementById("answerInput");
  const these = toQuizItem(NCE_QUIZ.find(it => it.q === "这些是什么？"));
  const fails = [];
  const check = (name, cond) => { if (!cond) fails.push(name); };
  check("accept What are these?", itemMatches("What are these?", these));
  check("accept what are these", itemMatches("what are these", these));
  check("reject what is this?", !itemMatches("what is this?", these));
  quiz = { mode: "mixed", items: [these], index: 0, phase: "feedback", attempts: { "0": { ok: false, input: "what is this?" } }, scored: { "0": true } };
  renderQuiz(false);
  retryQuiz();
  input.value = "What are these?";
  checkQuiz();
  check("retry stores the new text", quiz.attempts["0"].input === "What are these?" && quiz.attempts["0"].ok);
  check("retry does not write the old answer back", input.value === "What are these?");
  return fails;
})()`);
ws.close();
chrome.kill("SIGKILL");
if (result.length) {
  console.error("FAIL", result);
  process.exit(1);
}
console.log("ok");
