# 05. Installation & Authentication

> One command in the terminal to install, then log in through your browser — that's it.

---

> 💡 **New to the terminal?** Just **copy and paste (Cmd+V or Ctrl+V)** the commands below, then press Enter. You don't need to understand what they mean.
> - **macOS**: `Cmd+Space` → search "terminal" → Enter
> - **Windows**: `Win+R` → type "powershell" → Enter

---

## Before You Install

### Supported Operating Systems

| OS | Supported Versions |
|---|---|
| **macOS** | 13.0 or later |
| **Linux** | Ubuntu 20.04+, Debian 10+, Alpine Linux 3.19+ |
| **Windows** | Windows 10 (1809+) or Windows Server 2019+ |

### Hardware Requirements

- RAM: 4 GB or more
- Processor: x64 or ARM64
- Active internet connection required

### Do I Need Node.js?

**No.** Claude Code uses a native installation. You do not need to install Node.js separately.

> ⚠️ **npm installation is an advanced option we don't recommend for beginners.** Claude Code used to be installed via `npm install -g @anthropic-ai/claude-code`, but the official recommendation today is the native installation below. There's no reason for a beginner to use the npm method.

---

## Installation

### macOS / Linux / WSL (Windows Subsystem for Linux)

Open your terminal and paste the following command:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

Or, if you use Homebrew:

```bash
brew install --cask claude-code
```

> Homebrew's `claude-code` cask tracks the stable channel (about a week behind); `claude-code@latest` tracks the latest channel. Homebrew and WinGet installs do not auto-update.

### Windows

**Option 1 — WSL (recommended):**

Using WSL (Windows Subsystem for Linux) ensures all features work fully.

```powershell
# 1. Install WSL (run in PowerShell as Administrator)
wsl --install
```

After rebooting, Ubuntu will be set up automatically. Then in the Ubuntu terminal:

```bash
# 2. Install Claude Code (same as Linux)
curl -fsSL https://claude.ai/install.sh | bash
```

**Option 2 — PowerShell direct install:**

You can use this without WSL, but some features may be limited.

```powershell
irm https://claude.ai/install.ps1 | iex
```

**Option 3 — WinGet:**

```powershell
winget install Anthropic.ClaudeCode
```

> [Git for Windows](https://git-scm.com/downloads/win) is optional but recommended. With it, Claude Code uses Git Bash for the Bash tool; without it, commands run through PowerShell. WSL does not need it.

### Alpine Linux Additional Packages

Alpine doesn't include `bash` or `curl` by default, so install them before running the install command:

```bash
apk add bash curl
```

If file search doesn't work, install the system ripgrep with `apk add ripgrep` and add this to `settings.json`:

```json
{
  "env": {
    "USE_BUILTIN_RIPGREP": "0"
  }
}
```

---

## Authentication (Logging In)

Once installation is complete, run the following in your terminal:

```bash
claude
```

On first launch, **your browser opens automatically to an OAuth login page**. Log in with your Claude.ai account (Pro, Max, Ultra, Team, or Enterprise) or a Console account to finish. The free plan does not include Claude Code. If the browser doesn't open, press `c` to copy the login URL and paste it into your browser.

> The first-run theme choice now defaults to **Auto (match terminal)** (v2.1.326). You can just press Enter.

### Authentication Flow

<img src="/images/auth-flow-en.svg" alt="Run claude in terminal → browser opens OAuth login → sign in with Claude.ai account → authenticated" style={{width:'100%', borderRadius:'12px', margin:'1rem 0'}} />

### Credential Security

- **macOS**: API keys and OAuth tokens are stored securely in the **encrypted macOS Keychain**.
- **Linux/Windows**: stored in `~/.claude/.credentials.json` (mode 0600 on Linux, readable only by you).
- To re-authenticate: run `claude` and type `/login`

---

## Verify Your Installation

To confirm installation and authentication succeeded:

```bash
claude --version
```

If a version number is printed, the installation is working correctly. To run a full environment check:

```bash
claude doctor
```

This command shows your installation type, version, and environment health in one step.

---

## Automatic Updates

A native install of Claude Code **updates itself automatically**. It checks for updates at startup and while running, downloads in the background, and applies the new version the next time you launch it.

To update manually:

```bash
claude update
```

---

## Common Installation Problems & Fixes

### Problem 1: `curl: command not found`

**Cause**: curl is not installed (rare, mainly on minimal Linux environments).

**Fix**:
```bash
# Ubuntu/Debian
sudo apt-get install curl

# Alpine
apk add curl
```

Then re-run the installation command.

---

### Problem 2: `claude: command not found` after installation

**Cause**: The installation path (`~/.local/bin`) is not registered in your shell's PATH.

**Fix** (PATH is "the list of directories your terminal searches for programs," and the shell is the program inside the terminal that interprets your commands):
```bash
# zsh (macOS default): add the install path, then reload
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
# For bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
```

If that does not work, close the terminal completely and reopen it.

---

### Problem 3: Bash commands don't work on Windows

**Cause**: Without Git for Windows, Claude Code runs commands through PowerShell instead of Bash.

**Fix**: If you need Bash, install [Git for Windows](https://git-scm.com/downloads/win), then try again.

---

## Using It with Your IDE and the Desktop App

- **IDE extension**: Starting `claude` in an IDE's built-in terminal (such as VS Code) no longer installs or updates the IDE extension automatically (v2.1.318). If you need the extension, type `/ide` in a terminal outside the IDE, or install it from your editor's Extensions view.
- **Open in the desktop app**: Run `claude --desktop` to open the current folder in the Claude desktop app (v2.1.285). Add `--continue` or `--resume <id>` to continue that session in the app. It also works on Linux desktops (v2.1.335) and Arm-based Windows computers (v2.1.334).

---

## Next Steps

Once installation and authentication are complete, navigate to any folder and start right away:

```bash
# Navigate to your working folder and run
claude
```

> **Any folder works.** You can start Claude Code in any directory — not just code projects, but also document folders, research folders, or work files.

Claude Code will analyze the folder and wait to help you.
