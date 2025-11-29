# Romel Portfolio (romel-os)

This is a Vite + React portfolio site for Romel Premacio.

## What I prepared
- Project contains Vite + React sources (src/)
- `package.json` updated with the repository url
- `.gitignore` added for common Node/Vite files
- This README contains exact commands to push the project to your GitHub repository

---

## Push instructions (from VS Code terminal)
1. Open a terminal in the project root.

2. If this project is not yet a Git repo, run:

```bash
# initialize the repo
git init
# add files
git add .
# commit
git commit -m "Initial commit: add romel-os project"
```

3. Add the remote pointing to your repository, set main as the branch and push:

```bash
# set github remote (replace origin if you already have one)
git remote add origin https://github.com/baboypahong-eng/OS-ROMEL.git
# ensure branch name is main; create main branch if needed
git branch -M main
# push to GitHub
git push -u origin main
```

Use VS Code's Source Control view if you prefer a GUI. If you already have a remote named `origin`, you can update the URL with:

```bash
git remote set-url origin https://github.com/baboypahong-eng/OS-ROMEL.git
```

## Authentication & troubleshooting (helpful when pushing)

If you see permission / authentication errors when pushing, here are easy ways to authenticate and fix common problems.

1) Use GitHub CLI (recommended - interactive & easy)

```bash
# install GitHub CLI if you don't have it: https://cli.github.com/
gh auth login
# create the remote repository and push this folder to GitHub (change 'public' to 'private' if you want)
gh repo create baboypahong-eng/OS-ROMEL --public --source=. --push
```

2) Use a Personal Access Token (PAT)

- Create a PAT at https://github.com/settings/tokens — give it the "repo" scope.
- When Git prompts for username/password, use your GitHub username and paste the PAT when prompted for a password.

3) Use SSH keys

- Create SSH keys on your machine (if needed):

```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
cat ~/.ssh/id_ed25519.pub
```
- Add the public key to your GitHub account at https://github.com/settings/keys
- Use the SSH remote, for example:

```bash
git remote add origin git@github.com:baboypahong-eng/OS-ROMEL.git
git push -u origin main
```

4) Common errors and quick fixes

- "Permission denied" or "Authentication failed": you are not authenticated or lack permission on the target repo. Use gh CLI, PAT or SSH.
- "remote: repository not found": verify the repo exists and your account has access (or create it with `gh repo create`).
- "failed to push some refs" when remote has commits: run `git pull --rebase origin main`, resolve conflicts, then push again.

If you'd like, I can add an automated helper script to run these commands for you locally — say the word and I'll add cross-platform helpers.

### Using VS Code (GUI) to push to GitHub

1. Open the project folder in VS Code.
2. Open the Source Control view (Ctrl+Shift+G).
3. If the repository is not initialized, click the "Initialize Repository" button.
4. Stage changes by clicking the + next to changed files or click the + on Changes.
5. Enter a commit message and click the checkmark to commit.
6. Click the ellipsis (more actions) in Source Control -> Remote -> Add Remote and paste:

```
https://github.com/baboypahong-eng/OS-ROMEL.git
```

7. Push: click the "Publish Branch" or use the cloud icon at the bottom-left to push the branch to GitHub.

If you use the GitHub extension, you'll be prompted to sign in to GitHub and publish the repo easily.

---

## Local development

Install dependencies and run dev server:

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

---

I added a GitHub Actions workflow that builds the site on every push and publishes to GitHub Pages (see `.github/workflows/ci.yml`). After you push the repo to GitHub, enable Pages in repository settings if you want the site published automatically.

### Local helper scripts (one-command push)

Two helper scripts were added under `scripts/` — run one locally to initialize, commit and push the project to your GitHub remote:

- `scripts/push-to-github.ps1` — PowerShell (Windows) helper
- `scripts/push-to-github.sh` — Bash helper (Git Bash, WSL, macOS, Linux)

Usage examples:

PowerShell:
```powershell
.\scripts\push-to-github.ps1 -remote https://github.com/baboypahong-eng/OS-ROMEL.git -branch main
```

Bash / Git Bash:
```bash
./scripts/push-to-github.sh https://github.com/baboypahong-eng/OS-ROMEL.git main
```

These scripts will prompt for authentication if required and set the `origin` remote for you.