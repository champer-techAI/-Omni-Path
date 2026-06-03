
$jsPath  = "C:\Users\OS\.gemini\antigravity\scratch\mythos-router-clone\app.js"
$htmlPath = "C:\Users\OS\.gemini\antigravity\scratch\mythos-router-clone\index.html"

# Read files as raw bytes then decode as Windows-1252 to see the actual chars
$enc1252 = [System.Text.Encoding]::GetEncoding(1252)
$encUTF8 = [System.Text.Encoding]::UTF8

# --- Fix app.js ---
$bytes = [System.IO.File]::ReadAllBytes($jsPath)
$text  = $encUTF8.GetString($bytes)

# The garbled chars as they appear in UTF-8 source
$text = $text.Replace("`u{00E2}`u{009C}`u{0093}", "`u{2713}")   # âœ" -> ✓
$text = $text.Replace("`u{00E2}`u{0080}`u{0094}", "`u{2014}")   # â€" -> —
$text = $text.Replace("`u{00E2}`u{0086}`u{0092}", "`u{2192}")   # â†' -> →
$text = $text.Replace("`u{00E2}`u{009C}`u{0094}", "`u{2714}")   # âœ" -> ✔

[System.IO.File]::WriteAllText($jsPath, $text, $encUTF8)

# --- Fix index.html ---
$bytesH = [System.IO.File]::ReadAllBytes($htmlPath)
$textH  = $encUTF8.GetString($bytesH)

$textH = $textH.Replace("`u{00E2}`u{0080}`u{0094}", "`u{2014}")   # â€" -> —
$textH = $textH.Replace("`u{00E2}`u{0086}`u{0092}", "`u{2192}")   # â†' -> →
$textH = $textH.Replace("`u{00E2}`u{009C}`u{0095}", "`u{2715}")   # âœ• -> ✕

[System.IO.File]::WriteAllText($htmlPath, $textH, $encUTF8)

Write-Host "Done. app.js and index.html fixed."
