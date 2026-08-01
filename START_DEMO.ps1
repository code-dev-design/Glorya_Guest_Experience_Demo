Set-Location $PSScriptRoot
if (Get-Command py -ErrorAction SilentlyContinue) {
    py server.py
} elseif (Get-Command python -ErrorAction SilentlyContinue) {
    python server.py
} else {
    Write-Host "Python was not found. Open Glorya_Demo_Single_File.html for the customer preview."
    Read-Host "Press Enter to close"
}
