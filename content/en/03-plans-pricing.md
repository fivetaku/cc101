# 03. Plans & Pricing

> Start with Pro, measure your actual usage, then consider Max or Ultra. Claude Code is available through a paid Claude subscription or separately billed API usage.

---

## Subscription plans

**Checked: December 7, 2026.** Official listed prices in USD. Taxes, region, and billing period can affect the amount charged.

| Plan | Monthly billing | Monthly equivalent, billed annually | Best for |
|------|-----------------|-------------------------------------|----------|
| **Pro** | $20 | $17 | Individual beginners and everyday work |
| **Max** | $100 | Monthly only | Individuals frequently reaching Pro limits (5x Pro) |
| **Ultra** | $200 | Monthly only | Individuals needing more usage than Max (10x Pro weekly) |
| **Team Standard** | $25 per seat | $20 per seat | Team administration and collaboration |
| **Team Premium** | $125 per seat | $100 per seat | Teams needing more usage |
| **Enterprise** | Annual only | $20 per seat plus usage at API rates (20-seat minimum) | Organizational security, administration, and usage-based operations |

Every paid plan includes Claude Code; Free does not. Chat on web, desktop, and mobile and Claude Code share the same usage limits. Max and Ultra include Fable for up to half your weekly limit plus monthly API credits ($100 on Max, $200 on Ultra), and Ultra has no 5-hour limit for verified accounts. On Pro, Fable is paid with usage credits. Check the [official pricing page](https://claude.com/pricing) for Max and Ultra usage options, final prices, and organizational terms.

### Can Pro use Opus?

Yes. In **Claude Code v2.1.280 and later, Opus 5.5 is the default for Anthropic accounts, including Pro**. Access and usage allowance are different things. Models, conversation length, and parallel work affect consumption. Neither “Pro cannot use Opus” nor “Max is unlimited” is accurate.

Access to other models, including Fable, depends on your account and organization settings. Check `/model`. The default Fable model is Fable 5.2 (v2.1.321). Fable has its own weekly limit, and some plans need usage credits for it. If credits are off or used up, a menu lets you stop, switch to usage credits, or upgrade (v2.1.323). Cloud providers and administrator settings can change the default model.

Source: [Model configuration](https://code.claude.com/docs/en/model-config)

---

## Subscription and API billing are separate

| Authentication / usage | Billing | Where to check |
|------------------------|---------|----------------|
| Claude account login | Included subscription allowance (5-hour and weekly limits) | `/status`, `/usage` |
| Subscription usage credits | Separately billed usage | Usage credits in Claude settings, `/usage-credits` |
| Console/API authentication | Input/output token rates | Console Usage and Cost |

Without additional usage enabled, you can wait for included limits to recover. **Enabling usage credits or authenticating through the API can incur separate charges.** A subscription does not pay your API bill.

Limit messages call the 5-hour window the “5-hour limit” (v2.1.312). See your options when you hit a limit with `/rate-limit-options`, and usage credit settings with `/usage-credits` (v2.1.284). On Pro and Max, resuming a long-inactive conversation shows a warning when it would use a noticeable share of your 5-hour limit. You can resume anyway, or start a new conversation and refer to the previous one so Claude can look it up (v2.1.304).

**Fast Mode (`/fast`) draws from usage credits even when included subscription usage remains.** Check the cost before enabling it. Fast mode on Opus 4.8 was removed on November 30, 2026; use it on a supported model such as Opus 5.5 (v2.1.316).

Sources: [Cost management](https://code.claude.com/docs/en/costs), [Fast Mode](https://code.claude.com/docs/en/fast-mode)

---

## Which plan should you start with?

- **New or uncertain about usage:** try small tasks on Pro and check `/usage`. In fullscreen mode, subscribers see plan limit bars first (v2.1.326), and each warning comes with a one-line fix you can apply with `f` (v2.1.305).
- **Limits repeatedly interrupt work:** compare Max and Ultra usage options and prices.
- **A team handling company data:** review Team/Enterprise administration and [data policies](#04-security-privacy), not just prices.
- **Calling from an automated program:** set a separate API budget and spending limit.

Parallel sessions and agent teams can increase usage; neither is required to get started. First learn to request, verify, and refine work in one session.

## Cost-saving tips

| Method | Description |
|--------|-------------|
| `/clear` when changing tasks | Save the necessary summary before starting fresh |
| Match the model to the task | Consider Sonnet or Haiku for lighter tasks; Haiku 4.5 does not support Auto Mode (Haiku 5.5 does) |
| Specific requests | Name files, goals, and acceptance criteria |
| Fewer integrations | Disable unused MCP servers |

See [23. Cost Management](#23-cost) for token rates and detailed budgeting.
