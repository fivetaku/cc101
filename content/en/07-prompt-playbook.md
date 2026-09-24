# 07. Prompt Playbook

> Keep simple requests short. Add only the material, output, and verification the task needs.

Where **[06. Beginner Workflow](#06-workflow)** covered your first session, this section focuses on **asking for the result you need without creating unnecessary work**. This is not a guide to measured token savings for a particular new model. These examples apply general working principles with explicit scope limits; actual usage varies with the model, session context, and tool execution.

---

## Start Short, Then Add What Is Needed

**Simple edits and questions do not need a separate plan, research phase, or long verification checklist.** If the necessary context is already in the conversation, you do not need to explain it again.

```
> Fix only the typos in this sentence. Keep the wording otherwise unchanged.
```

Add the following only when the task needs them. They are not a form you must fill out every time.

| Ingredient | When it helps | Short example |
|------------|---------------|---------------|
| **Scope** | Several things could be changed | "Only the installation section of README" |
| **Context** | Existing rules or material matter | "Use the brand voice we already specified" |
| **Verification** | You need a way to check the result | "Check that the updated link opens" |

Reading the result may be enough for a simple wording change. For code, **start with relevant checks**, then expand to the full test suite or build when the change has wider effects or needs integration checks. This does not mean skipping essential security, payment, or deployment verification to save usage.

*Reference: [Official Best Practices](https://code.claude.com/docs/en/best-practices). The examples below are adapted by this guide to limit scope and output, not quoted verbatim from the official documentation.*

---

## Request Length Is Not the Only Driver of Usage

A short request like "research the whole folder and produce a report and a website" can create substantial work. A few extra words specifying the target and result can help avoid unnecessary exploration and rework.

| What to control | Default approach |
|-----------------|------------------|
| **Material to read** | Start with relevant files or sections; expand only if needed |
| **Answer length** | Specify the useful level: five lines, three key problems, etc. |
| **Deliverables** | If a table in chat is enough, do not request HTML, images, or separate files |
| **Checks and retries** | Specify relevant checks and a stopping condition; avoid unlimited repair loops |
| **Planning** | Use it for complex or hard-to-reverse work |

One important distinction: **"summarize in five lines" limits output, not input.** Attaching a whole large file can still require substantial input even for a short answer. Provide an excerpt or the relevant pages first when only part is needed. For calculations such as CSV totals, tools can aggregate the data so the model interprets the aggregate rather than all the raw rows.

These instructions guide the work; they **do not enforce an exact token budget**. Subscription usage limits and API billing also differ. See **[23. Cost Management](#23-cost)** for ways to check actual usage.

---

## Before / After — Define Scope, Not a Longer Prompt

| Broad request | Request limited to the work needed |
|---------------|-----------------------------------|
| "Clean up the meeting notes" | "From @notes.txt, list only decisions, owners, and deadlines in a table. Mark missing details as undecided" |
| "Rewrite the entire report" | "Review only the conclusion and flag up to 3 unsupported claims. Do not rewrite the whole report" |
| "Do some research" | "Check official EV subsidy guidance for [year and region]. Give only amounts, eligibility, and sources in a table; mark anything unconfirmed" |
| "Analyze this data" | "Show monthly totals and 3 changes from sales.csv in a table. Do not create charts or HTML" |

Narrowing the scope means issues outside it may go unnoticed. Distinguish a quick first check from a full audit.

---

## Choose Only the Prompt You Need

Start with one suitable example rather than combining all the conditions. Replace `[brackets]` with the actual target or scope.

### Documents · Work

```
> In [the draft's conclusion], identify up to 3 gaps in the reasoning and explain why.
  Do not write revisions yet.
```

```
> Using the outline of [one representative contract] and [this deal's terms],
  draft only an outline for the new partnership agreement. Do not read other contracts.
```

AI-generated legal drafts are not a substitute for professional review. Also confirm that your company permits using its material with an external AI service.

### Research

```
> Look for [the SaaS market size in a specified year and region] in official statistics
  or primary sources first. Briefly report the figure, reference year, coverage, and source.
  If data is missing or contradictory, say so rather than filling the gap with an estimate.
```

```
> Compare only [excerpts from competitor A and B's pricing pages].
  Tabulate prices, included features, and limits. Mark missing information as unconfirmed.
```

Finding evidence that answers the question matters more than filling a source quota. Use additional sources for consequential decisions or conflicting figures.

### Data

```
> Use tools to aggregate [sales.csv], then show monthly totals and 3 changes in a table.
  Do not list all raw rows in the answer. Do not create charts or HTML.
```

If a chart becomes useful, ask for it then: "Make a bar chart of the monthly totals only." You do not need to start by requesting a web page and browser checks.

### Reports · Summaries

```
> Summarize [the key part of the research notes] in 5 lines for an executive.
  Put the conclusion first and do not add unsupported information.
```

```
> Compare only why the market-size figures differ between [doc1.pdf, pages 3–5]
  and [doc2.pdf, pages 8–10]. Point to the evidence on those pages.
```

Page and section limits help locate the relevant material, but the tools used may still need file conversion or additional reads.

### Development Work

```
> Fix only the login failure after session expiry in src/auth/.
  Write a reproducing test first and run the related tests. Avoid unrelated refactoring.
  If it is still unresolved after 2 attempts to fix and verify, stop and report
  the likely causes and failing results.
```

```
> Fix the cause of this build error and verify that the build succeeds: [error]
  Do not hide the error or disable checks. If the environment or permissions block you,
  report that rather than repeating the same command.
```

Two attempts is this example's stopping condition, not a universal rule. Adjust it to the task and report anything that could not be verified.

---

## When a Request Isn't Landing

**1. Narrow the scope.** Point to what went wrong instead of repeating the same request.

```
> Fix only [the input validation] in the last result. Preserve existing compatibility.
```

**2. Add the missing context.** Supply missing evidence or the expected result without asking for unrelated files to be read again.

```
> Empty input should return an empty array, not an error. Test that case and report the result.
```

**3. Plan complex work first.** Use **Plan Mode** for interdependent or hard-to-reverse changes. Simple changes do not always need a planning step. See **[06. Beginner Workflow](#06-workflow)** for usage.

```
> (After entering Plan Mode with /plan)
  Briefly list the files to change and the checks to run. Do not edit files yet.
```

> If failed attempts have cluttered the conversation, save a short note of confirmed facts, failure causes, and the next action before starting fresh with `/clear`. Discarding useful context and rereading the same material can increase usage, so do not reset automatically.

---

## Give Only the Reason That Changes the Result

Instead of a long backstory, add one line explaining **a relevant constraint**.

| Request | Request with the useful reason |
|---------|--------------------------------|
| "Make the text bigger" | "People in the back row must be able to read it, so enlarge the title" |
| "Rewrite this sentence" | "A non-technical client will read this, so explain only the jargon in this sentence" |
| "Fix this function" | "Existing callers must remain compatible, so keep the name and input format" |

---

## Summary

> **Start short and specify only the material and result you need.** Add planning for complex work, match verification to the impact, and give repeated attempts a stopping condition.

The next section covers plugins that help you reuse recurring workflows.

*References: [Official Best Practices](https://code.claude.com/docs/en/best-practices) · [Prompt Library](https://code.claude.com/docs/en/prompt-library) · [Common Workflows](https://code.claude.com/docs/en/common-workflows). This chapter's scope-limited prompts are adapted practical examples, not a model-specific cost benchmark.*
