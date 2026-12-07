# 13. Session & Context Management

> How to use Claude Code longer and more efficiently — compress long sessions, resume previous work, and add safety checks before complex tasks.

---

## What Is the Context Window?

Claude works while remembering everything exchanged so far in the conversation. But that memory has a limit — the **context window**, the maximum number of tokens an AI model can process at once. As the conversation piles up and approaches the limit, older content starts getting folded into a summary.

That "wait, I said this earlier — why doesn't it remember?" moment happens for exactly this reason. Claude didn't forget on purpose; the notepad filled up, so older content got compressed into a summary and the details fell away.

When Claude Code nears the limit, it uses **auto-compact** to summarize older conversation and free up space — tokens aren't simply cut off, they're replaced by a summary, so details may disappear but the broad context is kept.

```
As conversations grow longer:
  Earlier content starts getting pushed aside
  → Claude may forget work done earlier in the session
  → Response quality starts to drop
  → It may start repeating the same mistakes
```

Left alone, the conversation gradually gets tangled. You need to tidy up occasionally.

---

## /compact — Compress the Conversation

```
/compact
```

Summarizes the current conversation to free up context space.

- Important content is preserved in the summary
- The session continues without interruption
- **When to use**: When the conversation feels long, or when answers start getting odd
- Uploaded files, downloads and saved tool results are no longer re-attached after compaction (v2.1.333); Claude reads them again when it needs them

### Change when auto-compact kicks in — /autocompact

On most current 1M-context models, auto-compact now starts near 400K tokens (v2.1.334, rolling out). To compact earlier or later, change the size with `/autocompact`, or check the Auto-compact window row in `/config`. The setting is saved per model.

### Idle sessions get compacted ahead of time (idle compaction)

If a conversation over 200K tokens sits idle for about 54 minutes, Claude Code compacts it before its one-hour prompt cache expires (v2.1.299), so your next message doesn't reprocess the whole thing. It started in the terminal and now runs in VS Code and Claude Desktop's Code tab too (v2.1.314). To turn it off, use the `Idle compaction` row in `/config` or put `"idleCompaction": false` in settings.json.

---

## Resuming Sessions

<img src="/images/session-continuity.svg" alt="Even after you exit, history persists so you can continue work with --continue and --resume" style={{width:'100%', borderRadius:'12px', margin:'1rem 0'}} />

*Image source: [Claude Code official docs](https://code.claude.com/docs)*

### --continue — Resume the Last Session

```bash
claude --continue
```

Picks up exactly where you left off in the most recent conversation in the current directory.

- When you close the terminal and come back
- When you want to continue work the next day

### --resume — Choose a Session to Resume

```bash
claude --resume
```

Shows a list of previous sessions to choose from.

- When working on multiple projects in parallel
- When you want to return to a specific session from days ago

> **Resuming a conversation after a long break**: On Pro, Max, and Ultra plans, resuming a long conversation after a break can show a "Resume this conversation?" dialog estimating the share of your 5-hour usage limit it would use (v2.1.304). Resume anyway, or start a new conversation and Claude can look up the previous one if you refer to it.

> **`claude rm` doesn't delete**: Removing a session with `claude rm` or in the agents view only takes it off the list; the conversation is kept (v2.1.323) and `claude --resume` still lists it.

---

## When to Start a New Session

| Situation | Recommendation |
|-----------|---------------|
| Completely different topic or project | New session |
| Claude starts forgetting earlier content | New session + re-provide context |
| Same error keeps repeating | New session (possible context contamination) |
| Long conversation, same task | /compact and continue |
| Resuming work the next day | --continue |

---

## Plan Mode Before Complex Tasks

When you're about to modify many files or make a large change, turn on Plan Mode first.

```
/plan
(Or select Plan with Shift+Tab. Available modes depend on account and model.)
```

In Plan Mode, Claude will:
1. Show only the execution plan (no files are changed)
2. Ask "Does this look right?" before doing anything
3. Execute only after you approve

**When to use**: Modifying multiple files at once, restructuring folders, changing database schemas, any operation that's hard to undo

---

## Parallel Sessions

You can open multiple terminal windows and work on different things simultaneously.

```
Terminal 1: claude (frontend work)
Terminal 2: claude (backend API work)
Terminal 3: claude (writing docs)
```

Each session runs independently.

> **Caution**: If two sessions modify the same file at the same time, conflicts can occur.

<details>
<summary>🖥️ For developers: conflict-free parallel work with worktrees</summary>

To run multiple sessions on the same codebase, <strong>git worktree</strong> is the answer. It gives each branch its own working folder, so sessions never step on each other's files.

```bash
# Create a working folder for a feature branch
git worktree add ../myapp-feature feature-branch

# Run independent sessions in each folder
cd ../myapp-feature && claude   # Session A: new feature
cd ../myapp && claude           # Session B: bug fix
```

Commit on each branch and merge when done. More patterns: [official worktrees docs](https://code.claude.com/docs/en/worktrees)

</details>

---

## Effective Conversation Strategies

### Don't ask for everything at once

The most common mistake beginners make is requesting everything in a single prompt.

```
# Not recommended — scope too broad, easy to go off track midway
> Build the login, dashboard, DB connection, API, tests, and deployment all at once
```

```
# Recommended — proceed step by step, checking as you go
> First, set up the project structure
(review)
> Now build the login feature
(review)
> Next, add the dashboard
```

Request one task per turn, review the result, then move on. It might feel roundabout, but it's actually faster and more accurate.

### When to split sessions vs. continue

| Situation | Recommendation |
|-----------|---------------|
| Continuing to refine the same feature | Continue (`--continue`) |
| Context getting long and slowing down | `/compact` then continue |
| Still getting odd responses after `/compact` | New session + re-provide key context |
| Completely different task | New session |
| Multiple independent tasks | Run parallel sessions |

### Track progress with CLAUDE.md

If a project spans multiple days, record the current state in CLAUDE.md.

```markdown
# Current Progress
- Login feature: complete
- Dashboard: layout done, needs data integration
- Next up: connect live data to dashboard
```

Even when starting a new session, Claude reads CLAUDE.md and immediately picks up the context.

---

## Common Situations & Fixes

### When Claude's Answers Suddenly Get Weird

1. Try `/compact` to compress the conversation
2. If still odd → start a new session
3. In the new session, re-provide only the key context: `"I'm working on [project], have done [summary] so far, and now need to [next task]."`

### When You Need to Stop Mid-Task

```
During work → Ctrl+C to interrupt
→ Close terminal
→ Next time: claude --continue
```

Claude remembers the state and can pick up from where it stopped.

---

> **Connected to cost savings**: Longer context means more tokens used. Using /compact regularly also reduces your bill. → Token costs are covered in detail in the Cost Management section.


## Message another session

Name a session with `/rename api-worker`, then ask another session: `Let @api-worker know the schema migration is complete`. Pick the session from the `@` autocomplete (v2.1.232+), or use `/list-agents` to see reachable sessions.

Only **message text** travels, not the conversation history or attached files. The receiver keeps its own permissions; a peer message is not user approval. Cross-machine delivery has additional requirements such as Remote Control and travels through servers, so check the destination before sharing sensitive content. [Official cross-session messaging documentation](https://code.claude.com/docs/en/cross-session-messaging)
