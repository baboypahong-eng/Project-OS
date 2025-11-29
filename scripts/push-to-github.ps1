param(
  [string]$remote = 'https://github.com/baboypahong-eng/OS-ROMEL.git',
  [string]$branch = 'main'
)

Write-Host "Preparing to push repository to: $remote (branch: $branch)"

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Write-Error "git is not installed or not available in PATH. Install git and try again."
  exit 1
}

if (-not (Test-Path .git)) {
  git init
}

git add .
git commit -m "Initial commit: romel-os project" -q --allow-empty

$existing = git remote get-url origin 2>$null
if ($?) {
  Write-Host "Remote 'origin' already exists -> replacing with: $remote"
  git remote set-url origin $remote
} else {
  git remote add origin $remote
}

git branch -M $branch

Write-Host "Pushing to origin/$branch... you may be prompted for authentication."
git push -u origin $branch

if ($LASTEXITCODE -ne 0) {
  Write-Error "Push failed. See the output above for details."
  exit $LASTEXITCODE
}

Write-Host "Push completed. Visit the remote repository to verify: $remote"
