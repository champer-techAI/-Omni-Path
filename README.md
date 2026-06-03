<div align="center">

![Omni-Path](assets/banner.svg)

# Omni-Path

**The local CLI that forces AI agents to _prove_ their file edits against your actual filesystem.**

Zero slop. Full verification.

[![License: MIT](https://img.shields.io/badge/License-MIT-10B981.svg?style=flat-square)](LICENSE)
[![CLI](https://img.shields.io/badge/interface-CLI-06B6D4.svg?style=flat-square)](#-install)
[![MCP](https://img.shields.io/badge/MCP-ready-8B5CF6.svg?style=flat-square)](#-mcp--external-agents)
[![Providers](https://img.shields.io/badge/providers-Anthropic%20·%20OpenAI%20·%20Google-F59E0B.svg?style=flat-square)](#-providers)
[![Made with](https://img.shields.io/badge/built%20with-zero%20slop-F97316.svg?style=flat-square)](#)

[Features](#-features) · [How it works](#-how-it-works) · [Install](#-install) · [Usage](#-usage) · [SWD Engine](#-strict-write-discipline-swd) · [Receipts](#-receipts)

</div>

---

## What is Omni-Path?

Most AI coding tools ask you to **trust the model's story** about what it changed. Omni-Path doesn't.

It treats every file edit as a **claim**, compares that claim against the **real filesystem**, applies only what verifies, rolls back what doesn't, and records exactly what happened in a tamper-evident **receipt**.

Use it three ways:

| Mode | What it does | Command |
| --- | --- | --- |
| 🤖 **Agent** | Omni-Path calls a configured provider and verifies any edits it makes | `omni-path run "..."` |
| 📚 **Skills** | Loads your repo rules, review expectations, and risk surfaces every session | `omni-path learn` |
| 🧩 **MCP** | Acts as a verified file-edit boundary for *another* agent over MCP | `omni-path mcp` |

---

## ✨ Features

- **Strict Write Discipline (SWD)** — every claimed edit is checked against the real filesystem with before/after snapshots, content hashes, and verification status.
- **Multi-Provider Orchestration** — health-, latency-, and cost-aware routing across Anthropic, OpenAI, and Google with automatic fallback, exponential backoff, and circuit breakers.
- **Receipts & Drift Checks** — verified runs write local receipts with file hashes, provider/external-agent metadata, git context, rollback status, and later drift verification.
- **Repo Skills** — keep project rules in `.omni-path/skills/<name>/SKILL.md` (or personal rules in `~/.omni-path/skills`). Active skills are recorded in every receipt.
- **MCP Adapter** — MCP clients use `omni-path mcp` as a local tool server for dry-runs, verified applies, receipts, and skill inspection.
- **Auto-Healing TDD Loop** — pass `--test-cmd` and Omni-Path runs your tests after applying changes, feeds failures back for a correction turn, and stops thrashing before it burns your budget.
- **Budget Enforcement** — a global `SessionBudget` caps token/turn spend and saves state gracefully when limits approach.

---

## 🔄 How it works

```
   ┌──────────────┐   ┌────────────────────┐   ┌────────────────────┐   ┌──────────────┐
   │ 01 · Propose │ → │ 02 · Validate      │ → │ 03 · Apply & Verify│ → │ 04 · Receipt │
   │ model/agent  │   │ boundary + paths   │   │ snapshot → commit  │   │ hashes + log │
   │ proposes ops │   │ block sensitive    │   │ rollback on drift  │   │ git context  │
   └──────────────┘   └────────────────────┘   └────────────────────┘   └──────────────┘
```

1. **Model proposes actions** — via `omni-path chat`/`run`, or an external agent through `omni-path mcp` / `omni-path swd apply`.
2. **Omni-Path validates the boundary** — input is parsed, paths are constrained to the project, sensitive files are blocked, and high-impact actions require explicit opt-in.
3. **SWD applies and verifies** — snapshots disk state, applies approved changes, verifies the actual filesystem, and rolls back failed writes.
4. **Receipts keep the record** — successful non-dry-run writes produce local receipts with file hashes, provider/MCP/agent metadata, git context, and drift checks.

---

## 📦 Install

```bash
npm install -g omni-path
```

Set a provider key before running agent/chat flows:

```bash
export ANTHROPIC_API_KEY="..."   # for Claude models
export OPENAI_API_KEY="..."      # for GPT models
export GOOGLE_API_KEY="..."      # for Gemini models
export MYTHOS_BUDGET=100000      # token budget (default: 100000)
```

> MCP and external-agent SWD can verify submitted file actions **without** a model call — no key required for those flows.

---

## 🚀 Usage

```bash
# Initialise Omni-Path in the current repo
omni-path init

# Run a one-shot task (agent mode)
omni-path run "explain this repo"

# Run a task from a file, with repo skills loaded
omni-path run --file TASK.md -s repo

# Generate a reviewable repo skill from local project signals
omni-path learn

# Start the MCP tool server for an external agent
omni-path mcp

# Verify another agent's proposed edits without applying them
omni-path swd dry-run

# Machine-readable output for CI pipelines
omni-path run "fix the failing test" --json
```

---

## 🛡 Strict Write Discipline (SWD)

SWD is the core engine. It never lets a model's narrative become a write without proof.

1. **Intent Capture** — model output is a *Proposed Intent*, not a command. Each node carries explicit `Target Path`, `Operation`, and `File Content`.
2. **Snapshot Sync** — the host filesystem is synced as the verified ground truth; actual state overrides the model's assumptions.
3. **Correction Turn** — if an intent references invalid state, execution is blocked and the real filesystem state is re-injected for self-correction.
4. **Atomic Verification** — intents are promoted to `COMMIT` only when verification yields **zero divergence**.

---

## 🧩 MCP & External Agents

```bash
omni-path mcp
```

MCP clients can call SWD tools over local stdio:

- `swd_dry_run` — preview proposed edits against the real filesystem
- `swd_apply` — apply + verify with rollback on drift
- receipts & skill inspection tools

**Security defaults:** sensitive paths are blocked, and deletes / command-surface files require explicit opt-in. An external agent cannot quietly modify your CI workflow, Dockerfile, or secrets config.

---

## 🔌 Providers

| Provider | Models | Env var |
| --- | --- | --- |
| Anthropic | Claude | `ANTHROPIC_API_KEY` |
| OpenAI | GPT | `OPENAI_API_KEY` |
| Google | Gemini | `GOOGLE_API_KEY` |

Routing uses adaptive performance scoring, exponential backoff, circuit breakers, and a 15s stream watchdog timeout.

---

## 🧾 Receipts

Every verified, non-dry-run write produces a local receipt containing:

- File hashes (before / after) and per-file verification result
- Approved vs. rejected action counts and correction turns
- Provider / MCP / external-agent metadata and token usage
- Git context and rollback status
- Drift verification data for later checks

Add `--json` for receipts suitable for CI and cost analysis — token cost per *verified* write is the most useful metric in practice.

---

## 🌐 Landing site (this repo)

This repository hosts the Omni-Path marketing/landing site (`index.html`, `styles.css`, `app.js`).

```bash
# Serve locally (PowerShell)
./serve.ps1
# or any static server
npx serve .
```

---

## 📄 License

[MIT](LICENSE) © 2026 omni-path

<div align="center">

Built for structured AI agent workflows with verifiable execution.

</div>
