// Browser side of the API. All Claude calls go through the Netlify Functions under /api;
// the API key never reaches the browser.

const PASSWORD_KEY = "experts.appPassword";
export const getPassword = () => localStorage.getItem(PASSWORD_KEY) || "";
export const setPassword = (p) => (p ? localStorage.setItem(PASSWORD_KEY, p) : localStorage.removeItem(PASSWORD_KEY));

function headers() {
  const h = { "content-type": "application/json" };
  const p = getPassword();
  if (p) h["x-app-password"] = p;
  return h;
}

async function errorFrom(res) {
  let message = `${res.status} ${res.statusText}`;
  try {
    const data = await res.json();
    if (data.error) message = data.error;
  } catch {
    if (res.status === 404) message = "The API functions aren't running. Locally, use `netlify dev` instead of `npm run dev`.";
  }
  const err = new Error(message);
  err.status = res.status;
  return err;
}

export async function getStatus() {
  const res = await fetch("/api/status");
  if (!res.ok) throw await errorFrom(res);
  return res.json();
}

export async function postJson(url, body, signal) {
  const res = await fetch(url, { method: "POST", headers: headers(), body: JSON.stringify(body), signal });
  if (!res.ok) throw await errorFrom(res);
  return res.json();
}

// Reads the NDJSON stream from /api/chat or /api/team/answer. Calls onText with the text so far.
export async function streamChat(url, body, onText, signal) {
  const res = await fetch(url, { method: "POST", headers: headers(), body: JSON.stringify(body), signal });
  if (!res.ok) throw await errorFrom(res);
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let text = "";
  let done = null;
  const handleLine = (line) => {
    if (!line.trim()) return;
    const msg = JSON.parse(line);
    if (msg.type === "text") {
      text += msg.text;
      onText(text);
    } else if (msg.type === "done") {
      done = msg;
    } else if (msg.type === "error") {
      const err = new Error(msg.message);
      err.partial = text;
      throw err;
    }
  };
  for (;;) {
    const { value, done: finished } = await reader.read();
    if (finished) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop();
    lines.forEach(handleLine);
  }
  handleLine(buffer);
  if (!done) {
    const err = new Error("The connection ended before the answer finished (the 60-second function limit may have been hit). Try a narrower question.");
    err.partial = text;
    throw err;
  }
  return { text, notice: done.notice, model: done.model };
}
