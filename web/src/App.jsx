import { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import data from "./generated/agents.json";
import { getStatus, postJson, streamChat, getPassword, setPassword } from "./api.js";

const TEAM = "orchestrator";
const STORE_KEY = "experts.conversations.v1";
const agents = data.agents;
const byName = Object.fromEntries(agents.map((a) => [a.name, a]));

const loadConversations = () => {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; }
};

// Completed turns only, as plain text, for the API.
const historyOf = (messages) => messages
  .filter((m) => !m.error && !m.streaming && m.content?.trim())
  .map((m) => ({ role: m.role, content: m.content }));

function Markdown({ children }) {
  return <div className="md"><ReactMarkdown remarkPlugins={[remarkGfm]}>{children || ""}</ReactMarkdown></div>;
}

function ModelBadge({ agent }) {
  return <span className={`badge badge-${agent.model}`} title={agent.modelId}>{agent.modelLabel}</span>;
}

function Sidebar({ selected, onSelect, open, onClose }) {
  const [filter, setFilter] = useState("");
  const team = byName[TEAM];
  const groups = useMemo(() => {
    const f = filter.toLowerCase();
    const list = agents.filter((a) => a.name !== TEAM && (!f || [a.persona, a.title, a.name, a.useFor, a.voice].join(" ").toLowerCase().includes(f)));
    const out = [];
    for (const a of list) {
      const g = out.find((x) => x.area === a.area) || (out.push({ area: a.area, items: [] }), out.at(-1));
      g.items.push(a);
    }
    return out;
  }, [filter]);

  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <div className="brand">
        <img src="/favicon.svg" alt="" />
        <div>
          <strong>Miami Coffee Shop</strong>
          <span>Expert team · {agents.length} agents</span>
        </div>
        <button className="close-sidebar" onClick={onClose} aria-label="Close list">×</button>
      </div>

      <button className={`team-card ${selected === TEAM ? "active" : ""}`} onClick={() => onSelect(TEAM)}>
        <span className="team-title">Ask the whole team</span>
        <span className="team-sub">{team.persona} routes your question to the right experts and combines their answers.</span>
        <span className="row"><ModelBadge agent={team} /><span className="muted small">orchestrator</span></span>
      </button>

      <input className="filter" placeholder="Find an expert…" value={filter} onChange={(e) => setFilter(e.target.value)} />

      <nav className="agent-list">
        {groups.map((g) => (
          <section key={g.area}>
            <h3>{g.area}</h3>
            {g.items.map((a) => (
              <button key={a.name} className={`agent-card ${selected === a.name ? "active" : ""}`} onClick={() => onSelect(a.name)} title={a.description}>
                <span className="row space">
                  <span><strong>{a.persona}</strong> <span className="muted">· {a.title}</span></span>
                  <ModelBadge agent={a} />
                </span>
                <span className="voice">{a.voice}</span>
              </button>
            ))}
          </section>
        ))}
        {!groups.length && <p className="muted small pad">No expert matches “{filter}”.</p>}
      </nav>
      <p className="built muted small">Agents built from the repo on {new Date(data.builtAt).toLocaleDateString()}.</p>
    </aside>
  );
}

function AgentHeader({ agent, onNewChat, onMenu, canReset }) {
  const isTeam = agent.name === TEAM;
  return (
    <header className="chat-header">
      <button className="menu" onClick={onMenu} aria-label="Show experts">☰</button>
      <div className="who">
        <div className="row">
          <h1>{isTeam ? "Ask the whole team" : agent.persona}</h1>
          <span className="muted">{isTeam ? `${agent.persona}, Orchestrator` : agent.title}</span>
          <ModelBadge agent={agent} />
        </div>
        <p className="personality"><b>Voice:</b> {agent.voice} <b>Working style:</b> {agent.style}</p>
        {!isTeam && agent.useFor && <p className="muted small"><b>Ask about:</b> {agent.useFor}</p>}
      </div>
      <button className="ghost" onClick={onNewChat} disabled={!canReset}>New chat</button>
    </header>
  );
}

function TeamProgress({ team }) {
  if (!team) return null;
  return (
    <div className="team-progress">
      {team.approach && <p className="small"><b>Plan:</b> {team.approach}</p>}
      {team.experts?.map((e) => {
        const a = byName[e.agent];
        return (
          <details key={e.agent} className={`expert ${e.status}`}>
            <summary>
              <span className={`dot ${e.status}`} />
              <strong>{a?.persona}</strong> <span className="muted">· {a?.title}</span>
              <span className="muted small status">{{ waiting: "waiting", answering: "answering…", done: "done", failed: "failed" }[e.status]}</span>
            </summary>
            <div className="expert-body">
              <p className="small muted"><b>Brief:</b> {e.brief}</p>
              {e.error && <p className="error small">{e.error}</p>}
              {e.answer && <Markdown>{e.answer}</Markdown>}
            </div>
          </details>
        );
      })}
    </div>
  );
}

function Message({ m, agent }) {
  if (m.role === "user") return <div className="msg user"><div className="bubble">{m.content}</div></div>;
  return (
    <div className="msg assistant">
      <div className="avatar" title={agent.title}>{agent.persona[0]}</div>
      <div className="bubble">
        <TeamProgress team={m.team} />
        {m.stage && <p className="muted small stage">{m.stage}</p>}
        {m.content ? <Markdown>{m.content}</Markdown> : (m.streaming && !m.stage && <p className="typing"><span /><span /><span /></p>)}
        {m.notice && <p className="notice small">{m.notice}</p>}
        {m.error && <p className="error small">{m.error}</p>}
      </div>
    </div>
  );
}

const TEAM_EXAMPLES = [
  "Should we open in Brickell or Coconut Grove on a $350k budget?",
  "If rent is $85/sf all-in on 1,200 sf in Brickell, can a café with food break even?",
  "We have 120 days until rent starts on a former café. What's the critical path to opening day?",
];

export default function App() {
  const [selected, setSelected] = useState(TEAM);
  const [conversations, setConversations] = useState(loadConversations);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState({});
  const [status, setStatus] = useState(null);
  const [password, setPasswordInput] = useState(getPassword());
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const controllers = useRef({});
  const endRef = useRef(null);

  const agent = byName[selected];
  const messages = conversations[selected] || [];

  useEffect(() => { getStatus().then(setStatus).catch((e) => setStatus({ error: e.message })); }, []);
  useEffect(() => {
    const done = Object.fromEntries(Object.entries(conversations).map(([k, v]) => [k, v.filter((m) => !m.streaming)]));
    localStorage.setItem(STORE_KEY, JSON.stringify(done));
  }, [conversations]);
  useEffect(() => { endRef.current?.scrollIntoView({ block: "end" }); }, [messages]);

  // Update the last (assistant) message of one conversation.
  const patchLast = (name, patch) => setConversations((c) => {
    const list = [...(c[name] || [])];
    const last = list.length - 1;
    list[last] = { ...list[last], ...(typeof patch === "function" ? patch(list[last]) : patch) };
    return { ...c, [name]: list };
  });

  async function askExpert(name, history, signal) {
    patchLast(name, { streaming: true });
    try {
      const r = await streamChat("/api/chat", { agent: name, messages: history }, (text) => patchLast(name, { content: text }), signal);
      patchLast(name, { content: r.text, notice: r.notice, streaming: false });
    } catch (err) {
      patchLast(name, { streaming: false, content: err.partial || "", error: signal.aborted ? "Stopped." : err.message });
    }
  }

  async function askTeam(question, history, signal) {
    const setTeam = (fn) => patchLast(TEAM, (m) => ({ team: fn(m.team) }));
    try {
      patchLast(TEAM, { stage: `${byName[TEAM].persona} is choosing the experts…` });
      const plan = await postJson("/api/team/plan", { question, history }, signal);
      patchLast(TEAM, {
        stage: `Asking ${plan.experts.length} experts in parallel…`,
        team: { approach: plan.approach, experts: plan.experts.map((e) => ({ ...e, status: "answering", answer: "" })) },
      });
      const answers = await Promise.all(plan.experts.map(async (e, i) => {
        const update = (p) => setTeam((t) => ({ ...t, experts: t.experts.map((x, j) => (j === i ? { ...x, ...p } : x)) }));
        try {
          const r = await streamChat("/api/chat", { agent: e.agent, messages: [{ role: "user", content: e.brief }] }, (text) => update({ answer: text }), signal);
          update({ answer: r.text, status: "done" });
          return { agent: e.agent, brief: e.brief, answer: r.text };
        } catch (err) {
          if (signal.aborted) throw err;
          update({ status: "failed", error: err.message, answer: err.partial || "" });
          return { agent: e.agent, brief: e.brief, answer: err.partial || "" };
        }
      }));
      if (!answers.some((a) => a.answer)) throw new Error("No expert could answer. Check the errors above and try again.");
      patchLast(TEAM, { stage: `${byName[TEAM].persona} is cross-checking and writing the combined answer…` });
      const r = await streamChat("/api/team/answer", { question, plan: plan.approach, answers, history },
        (text) => patchLast(TEAM, { content: text, stage: null }), signal);
      patchLast(TEAM, { content: r.text, notice: r.notice, streaming: false, stage: null });
    } catch (err) {
      patchLast(TEAM, { streaming: false, stage: null, content: err.partial || "", error: signal.aborted ? "Stopped." : err.message });
    }
  }

  async function send(text) {
    const question = (text ?? input).trim();
    const name = selected;
    if (!question || busy[name]) return;
    setInput("");
    const prior = conversations[name] || [];
    const history = historyOf(prior);
    setConversations((c) => ({ ...c, [name]: [...prior, { role: "user", content: question }, { role: "assistant", content: "", streaming: true }] }));
    const controller = new AbortController();
    controllers.current[name] = controller;
    setBusy((b) => ({ ...b, [name]: true }));
    if (name === TEAM) await askTeam(question, history, controller.signal);
    else await askExpert(name, [...history, { role: "user", content: question }], controller.signal);
    setBusy((b) => ({ ...b, [name]: false }));
  }

  const stop = () => controllers.current[selected]?.abort();
  const newChat = () => setConversations((c) => ({ ...c, [selected]: [] }));
  const select = (name) => { setSelected(name); setSidebarOpen(false); };
  const savePassword = (e) => { e.preventDefault(); setPassword(password); getStatus().then(setStatus).catch(() => {}); };

  return (
    <div className="app">
      <Sidebar selected={selected} onSelect={select} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {sidebarOpen && <div className="scrim" onClick={() => setSidebarOpen(false)} />}
      <main className="chat">
        <AgentHeader agent={agent} onNewChat={newChat} onMenu={() => setSidebarOpen(true)} canReset={messages.length > 0 && !busy[selected]} />

        {status?.error && <div className="banner warn">Can't reach the API: {status.error}</div>}
        {status && !status.error && !status.apiKeyConfigured && (
          <div className="banner warn">ANTHROPIC_API_KEY isn't set on the server. Add it in Netlify (Site configuration → Environment variables) and redeploy.</div>
        )}
        {status?.passwordRequired && (
          <form className="banner" onSubmit={savePassword}>
            <span>This app is password-protected.</span>
            <input type="password" value={password} onChange={(e) => setPasswordInput(e.target.value)} placeholder="App password" />
            <button type="submit">Save</button>
          </form>
        )}

        <div className="messages">
          {messages.length === 0 && (
            <div className="empty">
              <h2>{selected === TEAM ? "Ask one question, get the whole team's answer" : `Ask ${agent.persona} anything about ${agent.useFor ? agent.useFor.replace(/\.$/, "").toLowerCase() : "the project"}`}</h2>
              <p className="muted">{selected === TEAM
                ? `${agent.persona} picks the experts, briefs them, has them answer in parallel, then cross-checks and combines their answers. This takes about a minute.`
                : agent.description}</p>
              {selected === TEAM && (
                <div className="examples">
                  {TEAM_EXAMPLES.map((q) => <button key={q} onClick={() => send(q)}>{q}</button>)}
                </div>
              )}
            </div>
          )}
          {messages.map((m, i) => <Message key={i} m={m} agent={agent} />)}
          <div ref={endRef} />
        </div>

        <form className="composer" onSubmit={(e) => { e.preventDefault(); send(); }}>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
            placeholder={selected === TEAM ? "Ask the whole team…" : `Message ${agent.persona}… (you can paste a lease or quote)`}
            rows={2}
          />
          {busy[selected]
            ? <button type="button" className="stop" onClick={stop}>Stop</button>
            : <button type="submit" disabled={!input.trim()}>Send</button>}
        </form>
        <p className="disclaimer muted small">Decision support, not legal, tax, insurance or financial advice. Check figures marked [Verify].</p>
      </main>
    </div>
  );
}
