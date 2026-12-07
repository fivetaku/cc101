# 23. Cost Management & Saving Tips

> Learn how to use Claude Code smarter and cheaper.

---

## Cost Structure at a Glance

Claude Code has two main pricing models:

| Type | Model | Details |
|------|-------|---------|
| **Claude.ai Pro / Max / Ultra** | Flat-rate subscription | Fixed monthly fee, no separate API costs |
| **Anthropic API** | Pay-as-you-go | Charges based on tokens consumed |

**Claude.ai Pro/Max/Ultra subscribers** have Claude Code usage included in their subscription — no additional API charges. The Session block in `/usage` (`/cost` is now an alias of `/usage`) is intended for API users, so subscribers can treat it as informational only.

**API users** are charged based on usage. According to official documentation, the average cost is about $13 per developer per active day ($150–250/month), with 90% of users staying under $30 per day.

---

## What Is a Token?

A **token** is the unit Claude uses to process text.

- English: roughly 1 word = 1–2 tokens
- Korean: roughly 2–3 characters = 1 token
- A useful rule of thumb: **~4 characters (English) ≈ 1 token**

In practice, tokens are consumed every time Claude reads a file, receives your message, or sends a response. The longer your conversation context grows, the more tokens each message costs.

---

## When Costs Run High

### 1. Repeatedly Reading Large Files

Every time Claude reads a file, it consumes tokens. Reading a 10,000-line log file in full can cost tens of thousands of tokens in one shot.

### 2. Keeping Context Open Too Long

As a conversation grows, all prior content stays in context. Continuing unrelated tasks in the same session causes irrelevant information to accumulate, driving up costs unnecessarily.

### 3. Using High-Power Models for Simple Tasks

Opus is more capable than Sonnet, but it also costs more per token. Using Opus for routine tasks is inefficient.

### 4. Uncontrolled Automation (CI/CD)

When running Claude Code through GitHub Actions or similar pipelines without guardrails, large volumes of tokens can be consumed without anyone noticing.

---

## 8 Tips to Save Costs

### Tip 1: Compress Context with `/compact`

When a conversation grows long, run `/compact` to summarize prior content and reduce context size.

```
/compact Focus on code changes and test results
```

This preserves the important information while compressing unnecessary conversation history.

You can also set compaction behavior in advance in your CLAUDE.md (the snippet below tells Claude to keep test output and code changes when compacting):

```markdown
# Compact instructions

When you are using compact, please focus on test output and code changes
```

> **Also useful**: `/clear` resets context entirely. Great when switching to a completely different task. `/compact` reads the whole conversation it summarizes, so compacting a large context is itself a large request, while `/clear` costs nothing. Run `/context` to see what's filling your context.
>
> Your first message after a long break misses the expired cache and reprocesses your full context. After a long break, starting fresh with `/clear` can be cheaper than continuing.

---

### Tip 2: Avoid Unnecessary File References

Vague requests cause Claude to read far more files than needed.

| Inefficient | Efficient |
|-------------|-----------|
| "Improve this codebase" | "Add input validation to the login function in auth.ts" |
| "Find the bug" | "Check src/auth/ for a login failure that happens after session expiry" |

Specific requests mean Claude reads only what it needs — fewer tokens consumed.

---

### Tip 3: Use the Haiku Model for Simple Tasks

Not every task needs the most powerful model.

| Model | Best For | Cost |
|-------|----------|------|
| **Haiku** | Quick questions, summaries, simple tasks | Lowest |
| **Sonnet** | General work; a cost-conscious alternative | Medium |
| **Opus** | Complex architecture, difficult reasoning | Highest |

Switch models during a session:

```
/model haiku
```

Or specify at startup:

```bash
claude --model haiku
```

**`opusplan` mode**: A hybrid that automatically uses Opus during planning and Sonnet during execution — best of both worlds.

```
/model opusplan
```

---

### Tip 4: Use Fast Mode Wisely

The `/fast` command enables Fast Mode, making the model respond up to ~2.5x faster. On the Anthropic API it supports Fable 5.2, Opus 5.5 (the default), and Opus 5, which is in research preview. Fast mode on Opus 4.8 was removed on November 30, 2026 (v2.1.316).

```
/fast
```

However, Fast Mode has **higher per-token pricing**. Use it when speed matters (rapid iteration, live debugging) and turn it off for long autonomous tasks where latency is less critical.

> **Note**: On subscription plans, Fast Mode is not included in your plan's rate limits and is billed only from **usage credits**. Turn usage credits on first with `/usage-credits` (previously `/extra-usage`); fast mode draws from them even if you have plan usage left.
>
> The first time you turn it on mid-conversation, you pay the uncached fast mode input price for the entire conversation so far. If you'll use it, enable it at the start of a session.

---

### Tip 5: Check Regularly with `/usage`

Check the current session's token usage and your plan limits (`/cost` and `/stats` are aliases that open the same view). The Session block is intended for API users:

```
/usage
```

Example output (session block):
```
Estimated cost:        $0.55
Total duration (API):  6m 20s
Total duration (wall): 6h 33m 10s
Total code changes:    0 lines added, 0 lines removed
Usage by model:
   claude-sonnet-4-6:  1.2k input, 5.3k output, 940.0k cache read, 50.0k cache write ($0.55)
Prompt cache (main):   14 requests · 91% of input tokens from cache · 2 misses (last 6m 10s ago, 310.2k tokens re-cached) · 1 expected rebuild (compaction or tool-result clearing) · warm (1h TTL, last activity 40s ago)
```

Subscribers should treat the session cost at the top as informational and read the **plan usage bars and activity stats** on the same screen instead. In fullscreen mode, subscribers see plan limit bars before the session cost (v2.1.326). Each warning names its source with a one-line fix, and pressing `f` applies the fixes (v2.1.305). It also breaks down usage by skill, sub-agent, plugin, and MCP server.

Set up a status line and you can watch cost and context usage in real time, like this:

<img src="/images/statusline-cost-tracking.png" alt="Session cost shown in the status line at the bottom of the terminal" style={{width:'100%', maxWidth:'640px', borderRadius:'8px', margin:'0.75rem 0'}} />

<img src="/images/statusline-context-window-usage.png" alt="Context usage percentage shown in the status line" style={{width:'100%', maxWidth:'640px', borderRadius:'8px', margin:'0.75rem 0'}} />

*Image source: [Claude Code official docs](https://code.claude.com/docs)*

---

### Tip 6: Put CLAUDE.md on a Diet

CLAUDE.md is **loaded into context at session start**. Its tokens stay there even when you're doing unrelated work, so the longer it is, the more it costs.

**Official tip**: keep CLAUDE.md under about 200 lines with only the essentials, and move instructions for specific workflows (like PR reviews or database migrations) into Skills, which load only when invoked.

**What to cut**

```
Safe to delete:
- Long background explanations ("This project started in 2023...")
- Obvious repeated filler ("Always do your best")
- Multiple example code blocks (keep one or none)
- Vague rules ("Write good code")

Always keep:
- Prohibitions (what to never do)
- Project tech stack (1–3 line summary)
- Frequently referenced file paths
- Language/format rules (only the specific ones)
```

Most CLAUDE.md files can be cut by more than half.

---

### Tip 7: Block Unnecessary File Reads

Files Claude never needs to read — `node_modules`, build artifacts, large logs — can be blocked with **permission deny rules**. (There is no official `.claudeignore` file — you exclude files with deny rules in settings instead.)

Add this to your project's `.claude/settings.json`:

```json
{
  "permissions": {
    "deny": [
      "Read(./node_modules/**)",
      "Read(./dist/**)",
      "Read(./build/**)",
      "Read(./coverage/**)",
      "Read(**/*.log)"
    ]
  }
}
```

**When it helps most**
- Projects with many files, like monorepos
- When you frequently ask Claude to "analyze this whole project"
- When running Claude repeatedly via GitHub Actions or similar

---

### Tip 8: Tune Extended Thinking

Claude Code has **extended thinking** (thinking deeply before answering) on by default, and those thinking tokens are billed as output tokens. It helps on complex work, but it's a leading cause of higher costs on simple tasks.

- Use the `/effort` command to adjust thinking depth (low / medium / high, etc.)
- On days with lots of simple tasks, `/effort low` saves a significant number of tokens
- Only raise it to high or above for complex design and debugging

---

## Model Cost Comparison (Summary)

| Model | Characteristics | API Cost |
|-------|----------------|----------|
| Haiku | Fast and cheap, simple tasks | Lowest |
| Sonnet | Balanced performance, everyday coding | Medium |
| Opus | Maximum capability, complex reasoning | Expensive |
| Fable | Top-tier model, the hardest long-horizon work | Most expensive |
| Opus (Fast Mode) | Opus speed up to 2.5x, higher per-token cost | Higher than Opus |

> For exact token pricing, see the [Claude Platform pricing docs](https://platform.claude.com/docs/en/about-claude/pricing); for subscription plans, see [claude.com/pricing](https://claude.com/pricing).

---

## The Advantage of Claude.ai Max

Claude.ai Pro, Max, and Ultra subscribers can use Claude Code **without pay-as-you-go API charges**.

- Claude Code usage is included in the monthly subscription
- No API key required
- Freedom to experiment without watching per-token costs
- Max and Ultra plans include higher usage limits
- Usage is managed by a 5-hour limit and a weekly limit; Fable has its own weekly limit (v2.1.312)

> **Note**: Fast Mode and usage beyond the 1M-token context window may be billed from usage credits even on subscription plans.

---

## Team Cost Management

For teams using the API:

- **Set workspace spend limits**: Configure team-wide spending caps in the [Anthropic Console](https://platform.claude.com).
- **Usage dashboard**: View per-member cost and usage data in the Console.
- **Watch out for Agent Teams**: Agent Teams (running multiple Claude instances at once) is experimental and disabled by default (requires `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`); it uses roughly 7x more tokens than a standard session when teammates run in plan mode.

> 💡 The **kkirikkiri** plugin auto-composes an agent team to fit the task, and **pumasi** runs parallel development on a cheaper model when Codex is installed — or works with Claude alone when it isn't.

---

## Summary: Cost-Saving Checklist

```
✅ Run /clear between unrelated tasks
✅ Start a new session when switching topics
✅ Specify exact file names and function names in prompts
✅ Use Haiku for simple tasks
✅ Enable Fast Mode only when needed
✅ Check /usage regularly
✅ Set compact instructions in CLAUDE.md
✅ Trim CLAUDE.md to core rules and diet it periodically
✅ Block node_modules and build artifacts with permissions.deny rules
✅ Lower thinking depth with /effort low when doing lots of simple tasks
```

## Current models and standard API rates

**Checked December 6, 2026. USD per million input/output tokens, separate from subscriptions; excludes caching and batch discounts.**

| Model | Anthropic API ID | Input | Output |
|---|---|---:|---:|
| Opus 5.5 | `claude-opus-5-5` | $4 | $20 |
| Sonnet 5.5 | `claude-sonnet-5-5` | $2 | $10 |
| Fable 5.2 | `claude-fable-5-2` | $8 | $40 |
| Haiku 5.5 | `claude-haiku-5-5` | $0.10 | $0.50 |

Sonnet 5.5 (v2.1.284), Haiku 5.5 (v2.1.293), and Fable 5.2 (v2.1.321) are the default Sonnet, Haiku, and Fable models on the Anthropic API. Haiku 5.5 costs $0.50/$2.50 for prompts over 100K tokens. Sonnet 5.5 cache reads cost $0.10 per million tokens (v2.1.296). Opus 5.5 is the Anthropic-account default from v2.1.280. Alias resolution varies by provider and settings; check `/status`. Opus 5.5 Fast Mode costs $8/$40 and Fable 5.2 Fast Mode costs $16/$80 on the API; both draw from usage credits, not included subscription limits. The research preview label was removed from Fast Mode on Opus 5.5 (v2.1.304).

`/effort` offers `low`, `medium`, `high`, `xhigh`, and `max` on supported models. Opus 5.5, Sonnet 5.5, Haiku 5.5, and Fable 5.2 default to `medium`, and thinking can't be turned off on Opus 5.5, Sonnet 5.5, Haiku 5.5, or the Fable models. `ultracode` is a Claude Code setting, not a model reasoning level: with it on, Claude runs dynamic workflows for substantive tasks at whichever effort level the session runs at (`claude --effort ultracode` starts at `xhigh` with it on). It can increase parallel work and costs; beginners do not need to enable it.

Sources: [Models](https://platform.claude.com/docs/en/about-claude/models/overview), [Pricing](https://platform.claude.com/docs/en/about-claude/pricing), [Model configuration](https://code.claude.com/docs/en/model-config), [Fast mode](https://code.claude.com/docs/en/fast-mode), [Costs](https://code.claude.com/docs/en/costs)
