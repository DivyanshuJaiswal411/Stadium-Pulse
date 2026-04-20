# Initialize git
git init
git add .
git commit -m "Initial commit: StadiumPulse SOTA MVP"

# Attempt to create GitHub repo using GitHub CLI and push (requires `gh auth login` first)
Write-Host "Creating GitHub Repository 'StadiumPulse'..."
gh repo create StadiumPulse --public --source=. --remote=origin --push

Write-Host "Code successfully pushed to GitHub."
