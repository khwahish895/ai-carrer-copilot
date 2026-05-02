$response = Invoke-WebRequest -Uri 'http://localhost:3000'
Write-Host $response.Content

# Open in default browser
Start-Process "http://localhost:3000"
