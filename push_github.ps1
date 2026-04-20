# Initialize git
git init
git add .
git commit -m "feat: adding Dynamic Emergency/Incentive feature and prepping Cloud Run MVP"

Write-Host "Setting remote to existing repository..."
git remote add origin https://github.com/DivyanshuJaiswal411/Stadium-Pulse.git
git branch -M main
git push -u origin main --force

Write-Host "Code successfully pushed to GitHub."
