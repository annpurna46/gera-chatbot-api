# Starts the chatbot backend on Claude (direct Anthropic API). The key is asked here and kept only in this process.
$secure = Read-Host "Paste your Anthropic API key (sk-ant-...)" -AsSecureString
$env:ANTHROPIC_API_KEY = [System.Net.NetworkCredential]::new("", $secure).Password
$env:CHATBOT_LLM_PROVIDER = "anthropic"
& "$PSScriptRoot\.venv\Scripts\python.exe" -m uvicorn main:app --port 8005
