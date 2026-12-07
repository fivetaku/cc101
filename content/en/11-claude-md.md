# 11. Mastering CLAUDE.md

> CLAUDE.md is the most important file for giving Claude Code long-term memory. Let's master it.

---

## What Is CLAUDE.md?

A new session does not automatically inherit the entire previous conversation. You can resume a saved session with `/resume`, while CLAUDE.md and auto memory preserve project context.

**CLAUDE.md** solves this problem.

Every time Claude Code starts, it automatically reads your CLAUDE.md file and begins work with full awareness of your project context and rules.

Think of CLAUDE.md as a **standing instruction sheet** you hand to Claude at the start of every session.

```
Instead of saying every time:
"This is a Next.js project, use TypeScript,
 use 2-space indentation, and write commit messages in English..."

→ Write it once in CLAUDE.md and it can provide guidance in later sessions.
```

---

## Where Should You Create It?

The location of CLAUDE.md determines its scope.

| File Location | Scope | Shared with Team? |
|---------------|-------|-------------------|
| `./CLAUDE.md` | Current project | ✅ Committable to git |
| `./.claude/CLAUDE.md` | Current project (hidden folder) | ✅ Committable to git |
| `./CLAUDE.local.md` | Current project (you only) | ❌ Add it to .gitignore yourself |
| `~/.claude/CLAUDE.md` | All your projects (global) | ❌ Personal only |

**Most common location**: `CLAUDE.md` at your project root.

```bash
# Create CLAUDE.md manually
touch CLAUDE.md

# Or let Claude Code generate one for you
/init
```

> Running `/init` makes Claude Code analyze your project and automatically draft a CLAUDE.md for you. If a CLAUDE.md already exists, it suggests improvements instead of overwriting it.

> **Splitting rules by topic**: put topic files such as `testing.md` in `.claude/rules/` and they load alongside CLAUDE.md. Add `paths` frontmatter to load a rule only when Claude works with matching files. Personal rules go in `~/.claude/rules/`.

> **Already have an AGENTS.md?** In a repository with an `AGENTS.md` (written for other coding agents) and no CLAUDE.md, Claude Code reads `AGENTS.md` as your project instructions (v2.1.277). If both exist, it reads only CLAUDE.md (change this with the Project instructions setting in `/config`). From v2.1.281 this also works on environments such as Amazon Bedrock and Google Vertex AI.

---

## What Should You Write?

There's no required format — CLAUDE.md is just Markdown. The following sections are especially effective.

### Essential Sections

#### 1. Project Description
Help Claude understand what this project is about.

```markdown
## Project Overview
This is an inventory management web app for small business owners.
Built with Next.js 14 + TypeScript + Supabase.
```

#### 2. Tech Stack
Specify what languages, frameworks, and libraries you use.

```markdown
## Tech Stack
- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **Package Manager**: pnpm (never use npm)
```

#### 3. Coding Style and Rules
Specify code style, naming conventions, comment language, and so on.

```markdown
## Coding Rules
- Indentation: 2 spaces (no tabs)
- Quotes: single quotes ('')
- Component file names: PascalCase (e.g., UserCard.tsx)
- Function names: camelCase (e.g., getUserData)
- No `any` types — always use explicit types
- All comments in English
```

#### 4. What Never to Do
Explicitly listing forbidden actions prevents common mistakes.

```markdown
## Never Do This
- Do not leave `console.log` in production code
- Use `pnpm`, never `npm` or `yarn`
- Never hardcode secrets from `.env` into source code
- No `any` types allowed
- Do not use the `pages/` directory (App Router only)
```

#### 5. Common Commands
Save Claude (and yourself) the trouble of looking up commands every time.

```markdown
## Common Commands
- Start dev server: `pnpm dev`
- Build: `pnpm build`
- Run tests: `pnpm test`
- Lint: `pnpm lint`
- Type check: `pnpm type-check`
- DB migration: `pnpm db:migrate`
```

---

## Templates for Non-Developer Workspaces

Copy a template and replace the bracketed fields with your own context.

### A. Research

```markdown
# Research workspace
- Goal: [research question and purpose]
- Deliverables: report.md, sources.md, slides-outline.md
- Store original sources in sources/ as YYYY-MM-DD_publisher_title.md.
- Keep personal notes and hypotheses in notes/, separate from evidence.
- Cite claims with a link and a brief supporting passage.
- Distinguish primary sources, secondary reporting, and personal opinion.
- Label assumptions and uncertainty explicitly.
- Report structure: five-line summary, five supported insights,
  three counterarguments or risks, and three next actions.
```

### B. Content creation

```markdown
# Content workspace
- Audience: [target readers]. Explain unfamiliar terminology.
- Tone: friendly, without exaggerated or unconditional claims.
- Blog: three headline options, 4–6 sections, checklist, one call to action.
- Social carousel: 7–9 cards, one sentence per card, summary and link last.
- Newsletter: short summary, main story, preview of the next topic.
- Anonymize competitors when required by the brief.
- Cite statistics; mark invented numbers as examples.
- Drafts: drafts/YYYY-MM-DD_topic_channel.md.
- Final copies: final/, with version, reviewer, and publication date.
- Do not publish drafts without approval.
```

### C. Business operations

```markdown
# Operations workspace
- Product: [name]. Customers: [audience]. Value: [one sentence].
- Keep a glossary of company-specific terms.
- Emails: polite tone, summary, details, then next steps.
- Complaints: acknowledge the concern, ask two factual questions,
  and offer two possible resolutions.
- Meeting notes: purpose, decisions, action items with owner/deadline, issues.
- Proposals: problem, solution, scope/schedule, cost, risks.
- Mask personal and payment information.
- Before external sharing, check confidential terms and customer names.
```

---

## Real Example: CLAUDE.md Template for Next.js + TypeScript

Here's a practical, ready-to-use template. Copy it and customize it for your project.

```markdown
# Project Instructions

## Project Overview
[Write a 1–2 sentence description of your project here]

Example: An inventory management SaaS for small business owners.
Built on Next.js 14 App Router + TypeScript + Supabase.

---

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styles**: Tailwind CSS
- **DB / Backend**: Supabase
- **Package Manager**: pnpm
- **Deployment**: Vercel

---

## Directory Structure
\`\`\`
src/
├── app/          # Next.js App Router pages
├── components/   # Reusable UI components
│   ├── ui/       # Base UI elements (Button, Input, etc.)
│   └── features/ # Feature-specific components
├── lib/          # Utilities, Supabase client, etc.
└── types/        # TypeScript type definitions
\`\`\`

---

## Coding Rules

### Style
- Indentation: 2 spaces
- Quotes: single quotes ('')
- Semicolons: always
- No trailing whitespace

### Naming
- Components: PascalCase (UserCard.tsx)
- Functions / variables: camelCase (getUserData)
- Constants: UPPER_SNAKE_CASE (MAX_RETRY_COUNT)
- Types / interfaces: PascalCase (UserProfile)

### TypeScript
- No `any` types
- Always annotate function return types explicitly
- Define Props using interfaces

---

## Common Commands
\`\`\`bash
pnpm dev          # Dev server (localhost:3000)
pnpm build        # Production build
pnpm test         # Run tests
pnpm lint         # ESLint check
pnpm type-check   # TypeScript type check
\`\`\`

---

## Never Do This
- Use `npm` or `yarn` (always use `pnpm`)
- Use `any` types
- Use the `pages/` directory (App Router only)
- Hardcode environment variables into source code
- Leave `console.log` in production code

---

## Git Commit Rules
- Format: `type: description`
- Types: feat, fix, docs, style, refactor, test, chore
- Example: `feat: add user login page`
- Keep messages concise and in the imperative mood
```

---

## Global Memory: Apply to All Projects

Create `~/.claude/CLAUDE.md` to set rules that apply across **all your projects**.

```bash
# Edit global CLAUDE.md
nano ~/.claude/CLAUDE.md
```

Good things to put in your global CLAUDE.md:

```markdown
# Global Settings (all projects)

## My Preferences
- Always explain what you're about to do before making changes
- Ask for confirmation before large or risky changes
- Keep explanations concise

## Universal Coding Style
- Keep functions short (under 20 lines where possible)
- Use meaningful variable names
- Prefer readable code over clever code
```

---

## Memory Priority

When multiple CLAUDE.md files exist, their contents are **all loaded together**, and where instructions overlap, the more specific file tends to take priority.

```
Priority tendency among personal settings (specific → general):
1. CLAUDE.local.md (your personal project settings)
2. ./CLAUDE.md (project settings)
3. ~/.claude/CLAUDE.md (global settings)

※ The organization-managed CLAUDE.md is the exception — deployed by
   your company's IT, it can't be excluded by personal settings
   (claudeMdExcludes) and always loads alongside the rest.
```

The files are concatenated rather than overriding each other, and files closer to your working directory are read last. The official docs note, however, that when two instructions contradict each other Claude may pick either one. If your global settings say "2-space indent" but your project's CLAUDE.md says "use tabs," fix one of them to remove the conflict.

---

## Useful Tips

### Use the `/memory` Command
To edit CLAUDE.md during a session:

```shell
/memory
```

A file picker opens so you can edit your CLAUDE.md directly. It is also where you turn auto memory on or off and open its folder.

> **Auto memory**: on by default, it lets Claude record your corrections and preferences in `~/.claude/projects/<project>/memory/` on its own. Each session loads the first 200 lines (or 25KB) of `MEMORY.md`. Say "remember to always use pnpm" and it goes to auto memory; say "add this to CLAUDE.md" and it goes to CLAUDE.md.

### File Imports
You can reference other files from within CLAUDE.md:

```markdown
# Project Instructions

For the project overview, see @README.md.
For available scripts, see @package.json.

## Additional Rules
- Git workflow: @docs/git-guide.md
```

Relative paths resolve from the CLAUDE.md that contains the import, and imported files can import others up to four hops deep. The first time a project imports files from outside it, Claude Code asks you to approve them.

### Audit Your Instruction Files with `/doctor prompt-audit`
Over time, CLAUDE.md files collect outdated rules and conflicting instructions. Run this in a session to check them (v2.1.283):

```shell
/doctor prompt-audit
```

It looks for prompting patterns written for older models, references to files or commands that don't exist, and instruction files that contradict each other, then reports findings with proposed edits. Nothing changes until you ask Claude to apply them. Besides CLAUDE.md, it also checks AGENTS.md, skills, agents, and commands.

### Put Review-Only Rules in REVIEW.md
CLAUDE.md guides every task; `REVIEW.md` holds rules for code review only. From v2.1.333, `/code-review` follows the root `REVIEW.md` on your repository's default branch, and from v2.1.334 it also follows `REVIEW.md` files in folders above a changed file. Put review rules there, such as what to flag and what to skip.

### Start Every New Project with CLAUDE.md

When starting a new project, **create CLAUDE.md first**.

```shell
# Let Claude generate a CLAUDE.md for your project
/init
```

Or just ask Claude directly:

```
"I'm building a Next.js 14 + TypeScript + Tailwind project.
 I use pnpm as the package manager and want all comments
 and commit messages in English.
 Please create a CLAUDE.md file based on these preferences."
```

---

## Summary: CLAUDE.md at a Glance

| Item | Details |
|------|---------|
| **Role** | Claude's long-term memory / standing instruction sheet |
| **Location** | `CLAUDE.md` at project root |
| **Global settings** | `~/.claude/CLAUDE.md` |
| **Auto-generate** | Use the `/init` command |
| **Edit mid-session** | Use `/memory` or any text editor |
| **Format** | Free-form Markdown |

**One CLAUDE.md eliminates the need to re-explain your project every session. Make Claude Code feel like a real team member.**

---

## Next Steps

You now know how to give Claude Code long-term memory. Next, let's learn the commands that make working with Claude Code faster and more efficient.
