# 24. Headless Mode & GitHub Actions Automation

> Learn how to run Claude Code automatically without human interaction.

---

## Repeating work: /loop, Desktop, or cloud?

`claude -p` runs once. Repeating it requires a schedule.

| Method | Runs where | Computer/session requirement | Good fit |
|--------|------------|------------------------------|----------|
| `/loop` | Current local session | Session must be running | Periodic checks while working |
| Desktop scheduled tasks | Your computer | Computer and Desktop must be running | Recurring reports using local files |
| Cloud scheduled tasks (`/schedule`) | Anthropic cloud by default | Your computer can be off | Recurring work on a connected repository |

- `/loop` supports a minimum one-minute interval. Desktop scheduled tasks can go down to one minute when Claude sets the schedule, but the forms enforce a one-hour minimum. Cloud schedules have a one-hour minimum. Runs may be delayed, so do not treat them as precise timers.
- Recurring scheduled tasks and `/loop` run for up to 30 days while their session keeps running, and say when they end (v2.1.330; tasks made in earlier versions still end at 7 days). Current official CLI docs describe restoring unexpired fixed schedules with `--resume`/`--continue`, but behavior depends on the version and harness. Dynamic loops and background processes are not restored this way.
- Desktop and cloud schedules outlive a conversation. Cloud runs normally start from a fresh repository clone, not your local uncommitted files.
- A self-paced `/loop` (no interval, Claude sets the pace) ends when a turn finishes without scheduling the next run (v2.1.319). Setting `CLAUDE_CODE_LOOP_KEEPALIVE=1` runs such a loop one extra time about 20 minutes later (it does not keep waking it indefinitely).
- Scheduled tasks and `/loop` ask before running a skill that declares `allowed-tools` or hooks (v2.1.325). To run it unattended, add `Skill(name)` to `permissions.allow`.
- On the web (claude.ai/code), the New scheduled task dialog also offers One-time and Custom (cron schedule) frequencies (v2.1.334).
- Cloud scheduled tasks used to be called Routines. The name is now unified as "cloud scheduled task" (v2.1.332), and the `/routines` command still works. It is a Research Preview. Check eligibility, usage, and permissions; approve sending, deployment, and paid APIs separately.

[Official scheduling comparison](https://code.claude.com/docs/en/scheduled-tasks)

## What Is Headless Mode?

Normally, Claude Code runs interactively in a terminal — you ask a question, Claude responds, you give feedback, and so on.

**Headless mode** lets you run Claude Code automatically, without a person in the loop. You can call it from scripts or CI/CD pipelines (the automated build-and-deploy process for code) just like any other command-line tool.

> **Headless = automated execution without human interaction**

Officially, this is called **non-interactive mode**. The **Claude Agent SDK** extends it so you can use it from programming languages (Python and TypeScript). The `-p` flag works with most CLI options, but not all of them (for example, `--bg` is rejected with an error). For scripts and CI, `--bare` is recommended: it skips auto-loading hooks, skills, MCP servers, and CLAUDE.md. You can also cap spend with `--max-budget-usd 5.00` (print mode only).

---

## When Would You Use This?

| Situation | Example |
|-----------|---------|
| CI/CD pipelines | Automatically review code every time a PR is opened |
| Automation scripts | Generate a nightly code quality report |
| Batch processing | Migrate multiple files at once |
| Repetitive tasks | Attempt auto-fixes when tests fail |

---

## Basic Usage

Add the `-p` (or `--print`) flag to run Claude Code non-interactively.

### Simplest form

```bash
claude -p "What does this project do?"
```

### Allow tools

Let Claude read and save files by specifying allowed tools:

```bash
claude -p "Read all the PDFs in ~/Downloads and organize them into summary.md" --allowedTools "Read,Glob,Write"
```

> In automation, allow only the tools you actually need. Use `Read,Write` for known file paths, adding `Glob` for directory discovery; add `Bash` (running terminal commands) only when you truly need it.

### Get structured JSON output

For easy parsing in scripts, use JSON output format:

```bash
claude -p "Summarize this project" --output-format json
```

Output format options:
- `text` (default): plain text
- `json`: structured JSON with result, session ID, and metadata
- `stream-json`: real-time streaming JSON

### Three everyday automation examples

Run from a workspace containing the named folders. These are one-shot commands, not schedules.

```bash
# Summarize locally saved news, not unfetched links
claude -p "Read the saved articles in inputs/ and save a sourced daily brief to daily/brief.md" \
  --allowedTools "Read,Glob,Write"

# Consolidate meeting action items
claude -p "Read meetings/ from the last seven days and save unfinished action items to weekly/this-week.md" \
  --allowedTools "Read,Glob,Write"

# Draft next week's content calendar without publishing
claude -p "Read ideas/ and draft five weekday posts in drafts/next-week.md. Do not publish." \
  --allowedTools "Read,Glob,Write"
```

Review generated summaries, especially dates, owners, and source citations. Fetching live news requires a separately authorized web tool; reading a file of URLs does not fetch its contents.

### Practical example: automated commit

```bash
claude -p "Review my staged changes and create a commit with an appropriate message" \
  --allowedTools "Bash(git diff *),Bash(git log *),Bash(git status *),Bash(git commit *)"
```

### Continue a conversation

```bash
# First request
claude -p "Review this codebase for performance issues"

# Continue the previous conversation
claude -p "Now focus on the database queries" --continue
```

---

## GitHub Actions Integration

GitHub Actions automatically runs tasks in response to GitHub events — PR creation, code pushes, issue creation, and more. Integrating Claude Code here enables AI-powered automation in your development workflow.

### The Official Action

Anthropic provides an official GitHub Action:

- **Repository**: [github.com/anthropics/claude-code-action](https://github.com/anthropics/claude-code-action)
- **Version**: `anthropics/claude-code-action@v1`

### Quick Setup

Run this command inside Claude Code to be guided through setup automatically:

```
/install-github-app
```

> Repository admin access is required.

### Manual Setup

1. **Install the Claude GitHub App**: Visit [github.com/apps/claude](https://github.com/apps/claude) and install it on your repository.

2. **Add an authentication secret**: Go to repository Settings → Secrets and add `ANTHROPIC_API_KEY` (API key). If you use a Claude subscription (Pro, Max, etc.), run `claude setup-token` locally, save the token as `CLAUDE_CODE_OAUTH_TOKEN`, and in workflows use `claude_code_oauth_token: ${{ secrets.CLAUDE_CODE_OAUTH_TOKEN }}` instead of `anthropic_api_key`.

3. **Create a workflow file**: Add a YAML file inside `.github/workflows/`.

---

### Example 1: Automated PR Review via @claude Mention

Claude automatically responds when someone mentions `@claude` in a PR comment or issue.

```yaml
name: Claude Code
on:
  issue_comment:
    types: [created]
  pull_request_review_comment:
    types: [created]

jobs:
  claude:
    runs-on: ubuntu-latest
    permissions:
      contents: write
      pull-requests: write
      issues: write
      id-token: write
      actions: read
    steps:
      - uses: actions/checkout@v6
        with:
          fetch-depth: 1
      - uses: anthropics/claude-code-action@v1
        with:
          anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}
          # Responds to @claude mentions in comments
```

Usage in comments:
```
@claude review this PR for security vulnerabilities
@claude check if this function handles edge cases correctly
@claude implement a feature based on this issue description
```

---

### Example 2: Automatic Code Review on PR Open

```yaml
name: Code Review
on:
  pull_request:
    types: [opened, synchronize]

jobs:
  review:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pull-requests: read
      issues: read
      id-token: write
    steps:
      - uses: actions/checkout@v6
        with:
          fetch-depth: 1
      - uses: anthropics/claude-code-action@v1
        with:
          anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}
          plugin_marketplaces: "https://github.com/anthropics/claude-plugins-official.git"
          plugins: "code-review@claude-plugins-official"
          prompt: "/code-review:code-review --comment ${{ github.repository }}/pull/${{ github.event.pull_request.number }}"
          claude_args: '--allowedTools "mcp__github_inline_comment__create_inline_comment"'
```

Without `--comment`, Claude posts nothing to the PR and the findings stay in the workflow run log. For automatic reviews on every PR without maintaining a workflow file, see the separate [Code Review](https://code.claude.com/docs/en/code-review) product.

---

### Example 3: Scheduled Code Analysis

```yaml
name: Daily Report
on:
  schedule:
    - cron: "0 9 * * *"  # Every day at 9am

jobs:
  report:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      issues: read
      id-token: write
    steps:
      - uses: anthropics/claude-code-action@v1
        with:
          anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}
          prompt: "Generate a summary of yesterday's commits and open issues"
          claude_args: |
            --model sonnet
            --allowedTools "mcp__github__list_commits,mcp__github__list_issues"
```

A plain-text prompt (not a skill) has no shell or GitHub API access until you grant tools with `--allowedTools` in `claude_args`. This example reads commits and issues through GitHub MCP tools, so it skips `actions/checkout`.

---

### Workflow Parameters Reference

```yaml
- uses: anthropics/claude-code-action@v1
  with:
    anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}  # API key, or the OAuth token below
    prompt: "Your instructions here"       # Optional
    claude_args: "--max-turns 10"          # Optional CLI arguments
```

| Parameter | Description | Required |
|-----------|-------------|----------|
| `anthropic_api_key` | Your Anthropic API key | One of the two |
| `claude_code_oauth_token` | Subscription token (from `claude setup-token`) | One of the two |
| `prompt` | Instructions for Claude | No |
| `claude_args` | Additional CLI arguments (`--max-turns`, `--model`, etc.) | No |
| `trigger_phrase` | Custom trigger phrase (default: `@claude`) | No |

---

## GitLab CI/CD Integration (Brief Overview)

If you use GitLab, you can add a Claude Code job to `.gitlab-ci.yml`.

> GitLab integration is currently in beta.

```yaml
stages:
  - ai

claude:
  stage: ai
  image: node:24-alpine3.21
  rules:
    - if: '$CI_PIPELINE_SOURCE == "web"'
  before_script:
    - apk add --no-cache git curl bash
    - curl -fsSL https://claude.ai/install.sh | bash
  script:
    - claude -p "${AI_FLOW_INPUT:-'Review changes and suggest improvements'}"
      --permission-mode acceptEdits
      --allowedTools "Bash Read Edit Write"
```

Don't forget to add `ANTHROPIC_API_KEY` as a masked CI/CD variable in your GitLab project settings.

---

## ⚠️ Cost Warning

Automation **consumes a large number of tokens**.

- CI/CD pipelines run without human oversight, so costs can accumulate faster than expected.
- Use `--max-turns` to cap the number of conversation turns.
- Set workflow-level timeouts to prevent runaway jobs.
- Avoid triggering workflows unnecessarily.

```yaml
claude_args: "--max-turns 5 --model sonnet"
```

**In addition to API token costs, you'll also incur GitHub Actions compute minutes** if you exceed your plan's free tier.

---

## Security Best Practices

- **Never put API keys directly in code.** Always use GitHub Secrets.

```yaml
# Correct
anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}

# Never do this
anthropic_api_key: "sk-ant-api03-..."
```

- Always review Claude's suggestions before merging.
- Grant only the minimum permissions your action needs.

---

## A Note for Beginners

> **You don't need this feature right now.**

Headless mode and GitHub Actions integration are best introduced after you're comfortable with Claude Code basics. Get familiar with interactive use, CLAUDE.md configuration, and MCP first — then consider automation.

For now, it's enough to know this capability exists and bookmark it for later.

---

## Quick Reference

```
Headless mode:    claude -p "task description" --output-format json
GitHub Actions:   anthropics/claude-code-action@v1
Trigger:          @claude mention or automatic prompt
Cost control:     --max-turns, timeout, model selection
Security:         Always use Secrets for API keys
```
