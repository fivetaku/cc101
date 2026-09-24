# 03. Plans & Pricing

> Start with Pro, measure your actual usage, then consider Max. Claude Code is available through a paid Claude subscription or separately billed API usage.

---

## Subscription plans

**Checked: September 23, 2026.** Official listed prices in USD. Taxes, region, and billing period can affect the amount charged.

| Plan | Monthly billing | Monthly equivalent, billed annually | Best for |
|------|-----------------|-------------------------------------|----------|
| **Pro** | $20 | $17 | Individual beginners and everyday work |
| **Max** | From $100 | Check checkout | Individuals frequently reaching Pro limits |
| **Team Standard** | $25 per seat | $20 per seat | Team administration and collaboration |
| **Team Premium** | $125 per seat | $100 per seat | Teams needing more usage |
| **Enterprise** | Check contract terms | $20 per seat plus usage at API rates | Organizational security, administration, and usage-based operations |

Every paid plan includes Claude Code; Free does not. Check the [official pricing page](https://claude.com/pricing) for Max usage options, final prices, and organizational terms.

### Can Pro use Opus?

Yes. In **Claude Code v2.1.280 and later, Opus 5.5 is the default for Anthropic accounts, including Pro**. Access and usage allowance are different things. Models, conversation length, and parallel work affect consumption. Neither “Pro cannot use Opus” nor “Max is unlimited” is accurate.

Access to other models, including Fable, depends on your account and organization settings. Check `/model`. Cloud providers and administrator settings can change the default model.

Source: [Model configuration](https://code.claude.com/docs/en/model-config)

---

## Subscription and API billing are separate

| Authentication / usage | Billing | Where to check |
|------------------------|---------|----------------|
| Claude account login | Included subscription allowance | `/status`, `/usage` |
| Subscription usage credits | Separately billed usage | Usage credits in Claude settings |
| Console/API authentication | Input/output token rates | Console Usage and Cost |

Without additional usage enabled, you can wait for included limits to recover. **Enabling usage credits or authenticating through the API can incur separate charges.** A subscription does not pay your API bill.

**Fast Mode (`/fast`) draws from usage credits even when included subscription usage remains.** Check the cost before enabling it.

Sources: [Cost management](https://code.claude.com/docs/en/costs), [Fast Mode](https://code.claude.com/docs/en/fast-mode)

---

## Which plan should you start with?

- **New or uncertain about usage:** try small tasks on Pro and check `/usage`.
- **Limits repeatedly interrupt work:** compare Max usage options and prices.
- **A team handling company data:** review Team/Enterprise administration and [data policies](#04-security-privacy), not just prices.
- **Calling from an automated program:** set a separate API budget and spending limit.

Parallel sessions and agent teams can increase usage; neither is required to get started. First learn to request, verify, and refine work in one session.

## Cost-saving tips

| Method | Description |
|--------|-------------|
| `/clear` when changing tasks | Save the necessary summary before starting fresh |
| Match the model to the task | Consider Sonnet or Haiku for lighter tasks; Haiku does not support Auto Mode |
| Specific requests | Name files, goals, and acceptance criteria |
| Fewer integrations | Disable unused MCP servers |

See [23. Cost Management](#23-cost) for token rates and detailed budgeting.
