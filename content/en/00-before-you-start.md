# 00. Before You Start

> Answers to four common questions before starting Claude Code.

## Q1. What's the difference between Claude Code and Cowork?

Claude Code uses project files and tools for coding, documents, research organization, and automation. Cowork is another option for getting work done; “building” versus “processing” is not an absolute divide.

This guide focuses on **working with your project folder through Claude Code**. Choose based on file access, integrations, and workflow rather than assuming screen interaction alone determines speed or cost.

---

## Q2. Do I need the terminal if Desktop and VS Code exist?

**No. Start with the environment you find comfortable.** The terminal is convenient for composing commands and scripts. Desktop brings sessions, files, and a browser together visually. VS Code keeps changes beside the code you are editing. Features and requirements vary by environment.

### Start with one session

Multiple sessions help with independent tasks but are not essential. Separate folders or branches when sessions edit code to avoid conflicting changes. Parallel work also increases usage.

Here is an example of monitoring several terminal sessions. You can split panes with tmux or use Desktop's multiple sessions and detachable panes.

<video autoPlay loop muted playsInline style={{maxWidth:'100%',borderRadius:'8px'}}>
  <source src="/images/multisession.mp4" type="video/mp4" />
</video>
*Source: [@brxce.ai](https://www.threads.com/@brxce.ai)*

### Where the terminal is especially convenient

- **Pipes**: `cat error.log | claude -p "analyze the cause"`
- **Scripts and CI**: run predefined tasks non-interactively
- **SSH**: work inside a remote server environment

Scheduling is not terminal-only: Desktop scheduled tasks and cloud scheduled tasks (formerly routines) also exist. Cloud scheduled tasks run on Anthropic-managed infrastructure, so they keep working when your laptop is closed. Closing a local terminal can stop its process, so check execution and persistence requirements for long-running tasks.

Sources: [Desktop](https://code.claude.com/docs/en/desktop), [Scheduled tasks](https://code.claude.com/docs/en/scheduled-tasks), [Cloud scheduled tasks](https://code.claude.com/docs/en/routines)

---

## Q3. I installed Claude Code — what do I do first?

Before asking it to "do something," **figure out what you want to do** first.

### Start by exploring use cases

It's natural that you don't yet have a feel for what Claude Code can do. Everyone starts that way. So rather than trying to build something right away, **see how other people are using it** first.

- Search for "Claude Code use cases" on social media, YouTube, and blogs
- Browse what people have built in vibe coding communities
- When you find something that makes you think "I want to try that too," that's your starting point

### Then, define your project through conversation with Claude

Once you have a rough idea of what you want, don't jump straight to "build it." **Ask Claude first**:

```
"I want to do something like this — what can you do for me?"
"What do I need to build this kind of project?"
"Can you research this topic for me?"
```

Claude Code isn't just a tool that executes orders. **It's a partner that thinks with you, researches, and helps you find direction.** Through conversation, you can clarify what you want, and Claude will tell you what's possible and what isn't.

> Installation steps, basic commands, and CLAUDE.md setup are covered starting from **Section 1** of this guide. Once you know what you want to do, it's not too late to read those then.

---

## Q4. Is Pro ($20) enough?

**Start with Pro and measure your actual usage.** Pro can use Opus 5.5. Short tasks may fit comfortably; long conversations and parallel work can consume the allowance faster.

Max is an option for higher usage, not a prerequisite for useful work. Check `/usage` and consider upgrading when limits repeatedly interrupt your work. Max is not unlimited either.

See **[03. Plans & Pricing](#03-plans-pricing)** for subscription, usage-credit, and API billing distinctions.
