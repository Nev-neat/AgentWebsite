$content = Get-Content "frontend\src\pages\Landing.jsx" -Raw -Encoding UTF8

# Replace all corrupted emoji patterns with correct ones
$content = $content -replace 'logo-icon">.*?</span>\s*<span>TechVista', 'logo-icon">⚡</span>
                <span>TechVista'
$content = $content -replace 'logo-icon">.*?</span>\s*<span>CloudNine Solutions', 'logo-icon">🌟</span>
                <span>CloudNine Solutions'
$content = $content -replace 'logo-icon">.*?</span>\s*<span>PixelForge', 'logo-icon">🎯</span>
                <span>PixelForge'
$content = $content -replace 'logo-icon">.*?</span>\s*<span>NexaCore', 'logo-icon">🚀</span>
                <span>NexaCore'
$content = $content -replace 'logo-icon">.*?</span>\s*<span>DataSphere', 'logo-icon">💎</span>
                <span>DataSphere'
$content = $content -replace 'logo-icon">.*?</span>\s*<span>InnovateHub', 'logo-icon">🔮</span>
                <span>InnovateHub'
$content = $content -replace 'logo-icon">.*?</span>\s*<span>CreativeMinds', 'logo-icon">🎨</span>
                <span>CreativeMinds'

$content | Set-Content "frontend\src\pages\Landing.jsx" -Encoding UTF8
Write-Host "Emojis fixed successfully!" -ForegroundColor Green
