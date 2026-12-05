#!/usr/bin/env python3
"""Validate the coffee shop expert team: agents, skills and their wiring.

Run from the repository root:
    python3 .claude/skills/agent-skill-authoring/scripts/validate_team.py

Checks:
- every agent file has YAML frontmatter on line 1 with a valid, unique `name` and a `description`
- every skill listed in an agent's `skills:` exists in .claude/skills and is preloadable
- every skill has a SKILL.md with a description under 1,536 characters and no angle brackets
- skills with `context: fork` point at an existing agent
- every expert agent is in the orchestrator's Agent(...) allowlist, the routing table and the roster
- every agent sets a valid `model`, has a persona ("Who you are"), reads its knowledge folder,
  and knowledge/[agent-name]/README.md exists; docs/agent-brains.md lists every agent
- the team has between 10 and 50 agents
Exits 1 if any error is found.
"""
import json
import os
import re
import sys

ROOT = os.getcwd()
AGENTS_DIR = os.path.join(ROOT, ".claude", "agents")
SKILLS_DIR = os.path.join(ROOT, ".claude", "skills")
ROSTER = os.path.join(ROOT, "docs", "expert-roster.md")
INFRA = {"orchestrator", "agent-architect"}

errors, warnings = [], []


def parse_frontmatter(path):
    """Minimal parser for the simple YAML used here: scalars, quoted strings, block lists."""
    with open(path, encoding="utf-8") as f:
        text = f.read()
    lines = text.split("\n")
    if not lines or lines[0].strip() != "---":
        return None, text
    try:
        end = lines.index("---", 1)
    except ValueError:
        return None, text
    data, key = {}, None
    for line in lines[1:end]:
        if not line.strip():
            continue
        m = re.match(r"^\s+-\s+(.*)$", line)
        if m and key:
            if not isinstance(data.get(key), list):
                data[key] = []
            data[key].append(m.group(1).strip().strip("\"'"))
            continue
        m = re.match(r"^([A-Za-z_][\w-]*):\s*(.*)$", line)
        if not m:
            errors.append(f"{rel(path)}: cannot parse frontmatter line: {line!r}")
            continue
        key, val = m.group(1), m.group(2).strip()
        if val.startswith('"') and val.endswith('"'):
            try:
                val = json.loads(val)
            except ValueError:
                val = val[1:-1]
        elif val.startswith("'") and val.endswith("'"):
            val = val[1:-1]
        data[key] = val if val != "" else None
    return data, "\n".join(lines[end + 1:])


def rel(p):
    return os.path.relpath(p, ROOT)


# ---------------------------------------------------------------- skills
skills = {}
if not os.path.isdir(SKILLS_DIR):
    errors.append("missing .claude/skills directory")
else:
    for d in sorted(os.listdir(SKILLS_DIR)):
        sk = os.path.join(SKILLS_DIR, d, "SKILL.md")
        if not os.path.isdir(os.path.join(SKILLS_DIR, d)):
            continue
        if not os.path.isfile(sk):
            errors.append(f".claude/skills/{d}: missing SKILL.md")
            continue
        fm, body = parse_frontmatter(sk)
        if fm is None:
            errors.append(f"{rel(sk)}: frontmatter must start on line 1")
            continue
        desc = fm.get("description") or ""
        if not desc:
            errors.append(f"{rel(sk)}: missing description")
        if len(desc + (fm.get("when_to_use") or "")) > 1536:
            errors.append(f"{rel(sk)}: description + when_to_use over 1,536 chars")
        if "<" in desc or ">" in desc:
            warnings.append(f"{rel(sk)}: angle brackets in description display as &lt; &gt;")
        if fm.get("name") and fm["name"] != d:
            warnings.append(f"{rel(sk)}: name '{fm['name']}' differs from directory '{d}'")
        if len(body.split("\n")) > 500:
            warnings.append(f"{rel(sk)}: SKILL.md over 500 lines")
        skills[d] = fm

# ---------------------------------------------------------------- agents
agents = {}
if not os.path.isdir(AGENTS_DIR):
    errors.append("missing .claude/agents directory")
else:
    for fn in sorted(os.listdir(AGENTS_DIR)):
        if not fn.endswith(".md"):
            continue
        path = os.path.join(AGENTS_DIR, fn)
        fm, body = parse_frontmatter(path)
        if fm is None:
            errors.append(f"{rel(path)}: frontmatter must start on line 1")
            continue
        name = fm.get("name")
        if not name:
            errors.append(f"{rel(path)}: missing name")
            continue
        if not re.fullmatch(r"[a-z0-9][a-z0-9-]*", name) or len(name) > 256:
            errors.append(f"{rel(path)}: invalid name '{name}' (use lowercase letters, digits, hyphens)")
        if name in agents:
            errors.append(f"{rel(path)}: duplicate agent name '{name}'")
        if not fm.get("description"):
            errors.append(f"{rel(path)}: missing description")
        if not body.strip():
            errors.append(f"{rel(path)}: empty system prompt body")
        sk_list = fm.get("skills") or []
        if isinstance(sk_list, str):
            sk_list = [s.strip() for s in sk_list.split(",") if s.strip()]
        if len(sk_list) > 32:
            warnings.append(f"{rel(path)}: more than 32 skills; only the first 32 preload")
        for s in sk_list:
            if s not in skills:
                errors.append(f"{rel(path)}: skill '{s}' not found in .claude/skills")
            elif str(skills[s].get("disable-model-invocation", "")).lower() in ("true", "yes", "on", "1"):
                errors.append(f"{rel(path)}: skill '{s}' sets disable-model-invocation and cannot be preloaded")
        tools = fm.get("tools") or ""
        if name not in INFRA and "Agent" in tools:
            warnings.append(f"{rel(path)}: expert agent has the Agent tool; only the orchestrator should delegate")
        if name not in INFRA and "research-synthesis" not in sk_list:
            warnings.append(f"{rel(path)}: expert agent does not preload research-synthesis")
        model = fm.get("model")
        if not model:
            errors.append(f"{rel(path)}: missing model (use opus, sonnet or haiku)")
        elif model not in ("opus", "sonnet", "haiku", "fable", "inherit") and not model.startswith("claude-"):
            errors.append(f"{rel(path)}: unknown model '{model}'")
        if "## Who you are" not in body:
            errors.append(f"{rel(path)}: missing '## Who you are' persona section")
        if f"knowledge/{name}/" not in body:
            errors.append(f"{rel(path)}: system prompt does not tell the agent to read knowledge/{name}/")
        if not os.path.isfile(os.path.join(ROOT, "knowledge", name, "README.md")):
            errors.append(f"knowledge/{name}/README.md missing")
        agents[name] = dict(fm=fm, tools=tools)

experts = sorted(n for n in agents if n not in INFRA)

# ---------------------------------------------------------------- wiring
for d, fm in skills.items():
    if fm.get("context") == "fork":
        target = fm.get("agent")
        if target and target not in agents and target not in ("Explore", "Plan", "general-purpose"):
            errors.append(f".claude/skills/{d}: context fork agent '{target}' does not exist")

orch = agents.get("orchestrator")
if not orch:
    errors.append("orchestrator agent missing")
else:
    m = re.search(r"Agent\(([^)]*)\)", orch["tools"])
    allow = {x.strip() for x in m.group(1).split(",")} if m else set()
    for n in experts:
        if n not in allow:
            errors.append(f"orchestrator tools Agent(...) allowlist is missing '{n}'")
    for n in allow - set(agents):
        errors.append(f"orchestrator allowlist names unknown agent '{n}'")
if "agent-architect" not in agents:
    errors.append("agent-architect (meta) agent missing")

routing = os.path.join(SKILLS_DIR, "expert-routing", "SKILL.md")
if os.path.isfile(routing):
    rtext = open(routing, encoding="utf-8").read()
    for n in experts:
        if f"`{n}`" not in rtext:
            errors.append(f"expert-routing table is missing '{n}'")
else:
    errors.append("expert-routing skill missing")

if os.path.isfile(ROSTER):
    roster = open(ROSTER, encoding="utf-8").read()
    for n in agents:
        if f"`{n}`" not in roster:
            errors.append(f"docs/expert-roster.md does not mention agent '{n}'")
    for d in skills:
        if f"`{d}`" not in roster:
            errors.append(f"docs/expert-roster.md does not mention skill '{d}'")
else:
    errors.append("docs/expert-roster.md missing")

BRAINS = os.path.join(ROOT, "docs", "agent-brains.md")
if os.path.isfile(BRAINS):
    btext = open(BRAINS, encoding="utf-8").read()
    for n, a in agents.items():
        if f"`{n}`" not in btext:
            errors.append(f"docs/agent-brains.md does not list agent '{n}'")
        else:
            row = next((l for l in btext.splitlines() if l.startswith(f"| `{n}` |")), "")
            if a["fm"].get("model") and f"| {a['fm']['model']} |" not in row:
                errors.append(f"docs/agent-brains.md model for '{n}' does not match its file ({a['fm']['model']})")
else:
    errors.append("docs/agent-brains.md missing")
kdir = os.path.join(ROOT, "knowledge")
if os.path.isdir(kdir):
    for d in os.listdir(kdir):
        if os.path.isdir(os.path.join(kdir, d)) and d not in agents and d != "shared":
            warnings.append(f"knowledge/{d}/ has no matching agent")

if not 10 <= len(agents) <= 50:
    errors.append(f"team has {len(agents)} agents; keep it between 10 and 50")

# unused skills (excluding user commands)
used = set()
for a in agents.values():
    s = a["fm"].get("skills") or []
    used.update(s if isinstance(s, list) else [])
for d, fm in skills.items():
    if d not in used and fm.get("context") != "fork":
        warnings.append(f"skill '{d}' is not preloaded by any agent")

print(f"Agents: {len(agents)} ({len(experts)} experts + {len(agents) - len(experts)} infrastructure) | Skills: {len(skills)}")
for w_ in warnings:
    print("WARN ", w_)
for e in errors:
    print("ERROR", e)
print("OK" if not errors else f"{len(errors)} error(s)")
sys.exit(1 if errors else 0)
