# 18. MCP & External Tool Integrations

> The standard protocol that lets Claude directly operate GitHub, Slack, databases, and browsers

---

## What is MCP?

**MCP (Model Context Protocol)** is an open standard that lets Claude Code connect to external tools and data sources.

By default, Claude Code only works with your local files and terminal. Connect an MCP server, and Claude can open GitHub PRs directly, read Slack messages, query your database, and interact with the outside world — no copy-pasting required.

> **Analogy**: MCP is like giving Claude a USB port. Plug in any compatible tool and Claude can use it natively.

<img src="/images/claude-code-data-flow.svg" alt="How Claude Code exchanges data with files, the terminal, and external tools" style={{width:'100%', borderRadius:'12px', margin:'1rem 0'}} />

*Image source: [Claude Code official docs](https://code.claude.com/docs)*

---

## Manual work MCP eliminates

| Without MCP | With MCP |
|-------------|----------|
| Copy JIRA ticket content, paste it to Claude | "Implement ENG-4521" — one sentence |
| Manually copy Sentry stack traces | "Analyze top errors from the last 24 hours" |
| Explain your DB schema, then ask for a query | "Find users with no purchase in 90 days" |
| Read Figma designs and code them by hand | "Update the email template from the latest Figma designs" |
| Copy PR content and request a review | "Review PR #456" — done |

---

## What you can do with MCP

### GitHub — Direct PR and issue operations

```bash
# Add the GitHub MCP server (requires a GitHub personal access token / PAT)
claude mcp add --transport http github https://api.githubcopilot.com/mcp/ \
  --header "Authorization: Bearer YOUR_GITHUB_PAT"

# Once connected
> "Review PR #456 and suggest improvements"
> "Create a new issue for the bug we just found"
> "Show me all open PRs assigned to me"
```

### Sentry — Production error analysis

```bash
# Add Sentry
claude mcp add --transport http sentry https://mcp.sentry.dev/mcp

# After authenticating with /mcp
> "What are the most common errors in the last 24 hours?"
> "Show me the stack trace for error ID abc123"
> "Which deployment introduced these new errors?"
```

### PostgreSQL — Query your database directly

```bash
# Add the DB server (read-only recommended)
claude mcp add --transport stdio db -- npx -y @bytebase/dbhub \
  --dsn "postgresql://readonly:pass@prod.db.com:5432/analytics"

# Once connected
> "What's our total revenue this month?"
> "Show me the schema for the orders table"
> "Find customers who haven't made a purchase in 90 days"
```

### Slack — Read and send messages

With the Slack integration, Claude receives the full thread context from your workspace. When a bug report appears in a channel, Claude can read that thread and start coding immediately — with all the context already included.

### Notion, Asana, Figma, and more

The [Anthropic directory](https://claude.ai/directory) lists hundreds of available MCP servers and connectors. You can also [build your own](https://modelcontextprotocol.io/quickstart/server) using the open-source MCP SDK.

---

## Installing MCP servers

### Option 1: Remote HTTP server (recommended)

```bash
# Basic syntax
claude mcp add --transport http <name> <url>

# Example: Connect to Notion
claude mcp add --transport http notion https://mcp.notion.com/mcp

# With a Bearer token
claude mcp add --transport http secure-api https://api.example.com/mcp \
  --header "Authorization: Bearer your-token"
```

> 💡 To keep tokens off the command line, put the server's JSON in a file and pipe it in on standard input (v2.1.327). Run this in a regular terminal, not inside a Claude Code session.
>
> ```bash
> cat server.json | claude mcp add-json <name> -
> ```

### Option 2: Local stdio server

Runs as a local process on your machine. Ideal for tools that need direct system access or custom scripts.

```bash
# Basic syntax
claude mcp add [options] <name> -- <command> [args...]

# Example: Add Airtable (put the server name before --env)
claude mcp add --transport stdio airtable --env AIRTABLE_API_KEY=YOUR_KEY \
  -- npx -y airtable-mcp-server
```

### Managing your servers

```bash
# List all configured servers
claude mcp list

# Get details for a specific server
claude mcp get github

# Remove a server
claude mcp remove github

# Import servers you set up in Claude Desktop (macOS and WSL)
claude mcp add-from-claude-desktop

# Sign in to a server's OAuth from your terminal, without opening a session
claude mcp login sentry

# Check server status inside Claude Code
/mcp
```

---

## Configuration scopes

MCP server settings are stored in one of three places depending on who should use them:

| Scope | Location | Purpose |
|-------|----------|---------|
| **Local** (default) | `~/.claude.json` | This project only, private |
| **Project** | `.mcp.json` (project root) | Shared with the team via version control |
| **User** | `~/.claude.json` | All your projects |

```bash
# Add as project scope (shared with team)
claude mcp add --transport http paypal --scope project https://mcp.paypal.com/mcp

# Add as user scope (all your projects)
claude mcp add --transport http hubspot --scope user https://mcp.hubspot.com/anthropic
```

For team projects, commit `.mcp.json` to Git so every team member gets the same MCP servers automatically.

---

## Top 3 MCP servers to start with

Recommended by practical value for most developers:

### 1. GitHub MCP

```bash
# Requires a GitHub personal access token (PAT)
claude mcp add --transport http github https://api.githubcopilot.com/mcp/ \
  --header "Authorization: Bearer YOUR_GITHUB_PAT"
```

**Eliminates**: copying PR content, manually browsing issues, assembling code review context

### 2. PostgreSQL / DB MCP

```bash
claude mcp add --transport stdio db -- npx -y @bytebase/dbhub \
  --dsn "postgresql://user:pass@localhost:5432/mydb"
```

**Eliminates**: explaining schema by hand, copying query results, running queries separately

### 3. Sentry MCP

```bash
claude mcp add --transport http sentry https://mcp.sentry.dev/mcp
```

**Eliminates**: copying stack traces, manually correlating errors to deploys

---

## Official Claude Code connectors

If you sign into Claude Code with a Claude.ai account, any MCP servers (connectors, such as Slack) configured at [claude.ai/customize/connectors](https://claude.ai/customize/connectors) are automatically available in Claude Code.

Connectors load only when you're signed in with a claude.ai subscription. If you use `ANTHROPIC_API_KEY`, a `claude setup-token` token, or a third-party provider such as Amazon Bedrock, they won't appear. Run `/status` to check how you're signed in.

Browser automation is not a connector: it comes from the **Claude in Chrome** extension. Install it, then start with `claude --chrome` or run `/chrome` in a session. It needs a paid plan (Pro, Max, Ultra, Team, or Enterprise) and a `/login` sign-in.

You can also add a remote MCP server to your claude.ai account as a connector straight from the terminal (v2.1.330 on paid Pro, Max, or Ultra plans; v2.1.332 or later on Team or Enterprise). claude.ai opens in your browser to finish connecting. The connector lives on your claude.ai account, so your Claude Code configuration doesn't change.

```bash
claude mcp add --web notion https://mcp.notion.com/mcp
```

When it's connected, run `/reload-plugins` in an open session or start a new one to load its tools. You can't remove a connector added this way with `claude mcp remove`; remove it in your claude.ai connector settings.

If a connector accepts files, you can send one from your computer by naming it, for example "Attach ./reports/q3-summary.pdf to the ticket I opened today" (beta, v2.1.333 or later).

---

## Authenticating with OAuth-protected servers

Cloud servers like Sentry and Notion require OAuth authentication (browser login). (The GitHub MCP uses the PAT header shown above instead.)

```bash
# Step 1: Add the server
claude mcp add --transport http sentry https://mcp.sentry.dev/mcp

# Step 2: Authenticate from inside Claude Code
> /mcp

# A browser window opens → log in → done
```

Authentication tokens are stored securely and refresh automatically.

---

## Using MCP prompts as slash commands

When an MCP server exposes prompts, they show in the `/` menu as `/servername:promptname (MCP)`. Typing `/mcp__servername__promptname` also runs them:

```
> /mcp__github__list_prs
> /mcp__github__pr_review 456
> /mcp__jira__create_issue login-bug high
```

Arguments are split on spaces, so keep each argument free of spaces.

---

## Skills from MCP servers (beta)

An MCP server can provide [skills](#20-skills) alongside its tools (v2.1.331, public beta). They show in the `/` menu or `/skills` as `server:skill`; ask Claude to use one, or type its name as a command.

```
> /docs:pdf report.pdf
```

---

## MCP resources with @ mentions

MCP servers can expose resources you reference with `@`:

```
> Can you analyze @github:issue://123 and suggest a fix?
> Compare @postgres:schema://users with @docs:file://database/user-model
```

Type `@` in your prompt to see all available resources from connected servers.

---

## ⚠️ Security warning

**Do not install MCP servers from untrusted sources.**

- MCP servers can access your file system, databases, and external services through Claude
- Servers that fetch external content are particularly risky — they can expose you to **prompt injection attacks**
- A registry listing is not a security guarantee. Verify the publisher, permissions, and data handling yourself
- Always review the source code of third-party servers before installing
- To allow all of one server's tools, write the permission rule as `mcp__server-name__*` with the server's whole name (v2.1.299). `mcp__a` no longer allows a different server such as `a__b`
- In deny and ask rules, though, `mcp__a` still covers the tools of an `a__b` server too. To block only one server, list its tools one by one

```bash
# Project-scoped servers prompt teammates for approval before use
# (a built-in safety check for shared configurations)
```

---

## GPTaku Plugins and MCP

The GPTaku plugins you've already installed also use MCP internally:

| Plugin | MCP Used | Role |
|--------|----------|------|
| **docs-guide** | Context7 MCP | Queries official documentation in real-time for accurate answers |
| **pumasi** | Codex MCP (optional) | Claude as PM, Codex for parallel dev / works with Claude alone if Codex unavailable |
| **insane-research** | Web search MCP | Multi-agents investigate multiple sources simultaneously |

> When you install a plugin, MCP configurations are added automatically. No separate MCP setup required — the plugin handles it.

---

## One-line summary

> MCP = plug-in ports for Claude. Connect GitHub, databases, and Slack so Claude operates them directly — eliminating the copy-paste work between tools.

Next section: automate Claude Code's behavior with Hooks.
