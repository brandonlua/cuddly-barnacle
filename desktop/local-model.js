const { app } = require("electron");
const path = require("path");
const fs = require("fs");

const MODELS = {
  "asaplimo-coder-local": {
    file: "qwen2.5-coder-1.5b-instruct-q4_k_m.gguf",
    url: "https://huggingface.co/Qwen/Qwen2.5-Coder-1.5B-Instruct-GGUF/resolve/main/qwen2.5-coder-1.5b-instruct-q4_k_m.gguf",
    sizeLabel: "about 1.1 GB",
  },
};
const DEFAULT_ID = "asaplimo-coder-local";

const dir = () => path.join(app.getPath("userData"), "models");
const pathOf = (id) => path.join(dir(), MODELS[id].file);
const installed = (id) => !!MODELS[id] && fs.existsSync(pathOf(id));

async function download(id, onProgress) {
  const m = MODELS[id];
  fs.mkdirSync(dir(), { recursive: true });
  const dest = pathOf(id);
  const tmp = dest + ".part";
  const res = await fetch(m.url, { redirect: "follow" });
  if (!res.ok || !res.body) throw new Error("Download failed (HTTP " + res.status + ")");
  const total = Number(res.headers.get("content-length")) || 0;
  const out = fs.createWriteStream(tmp);
  const reader = res.body.getReader();
  let got = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!out.write(value)) await new Promise((r) => out.once("drain", r));
      got += value.length;
      if (onProgress) onProgress(total ? got / total : 0);
    }
    await new Promise((resolve, reject) => out.end((e) => (e ? reject(e) : resolve())));
    if (total && got !== total) throw new Error("Download was incomplete");
  } catch (e) {
    out.destroy();
    try { fs.unlinkSync(tmp); } catch (_) {}
    throw e;
  }
  fs.renameSync(tmp, dest);
}

let llamaP = null;
let loaded = null;

async function getModel(id) {
  if (loaded && loaded.id === id) return loaded;
  const { getLlama } = await import("node-llama-cpp");
  llamaP = llamaP || getLlama();
  const llama = await llamaP;
  const model = await llama.loadModel({ modelPath: pathOf(id) });
  const context = await model.createContext({ contextSize: { max: 8192 } });
  loaded = { id, llama, model, context };
  return loaded;
}

let queue = Promise.resolve();

function chat(id, system, messages, user) {
  const job = queue.then(async () => {
    const m = await getModel(id);
    const { LlamaChatSession } = await import("node-llama-cpp");
    const seq = m.context.getSequence();
    try {
      const session = new LlamaChatSession({ contextSequence: seq });
      const hist = [{ type: "system", text: String(system || "") }];
      for (const x of messages || []) {
        const text = String(x.content || "");
        if (x.role === "assistant") hist.push({ type: "model", response: [text] });
        else hist.push({ type: "user", text });
      }
      session.setChatHistory(hist);
      return await session.prompt(String(user || ""), { maxTokens: 2048, temperature: 0.3 });
    } finally {
      seq.dispose();
    }
  });
  queue = job.catch(() => {});
  return job;
}

module.exports = { MODELS, DEFAULT_ID, installed, download, chat };
