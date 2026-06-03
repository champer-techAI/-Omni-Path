
$jsPath = "C:\Users\OS\.gemini\antigravity\scratch\mythos-router-clone\app.js"
$content = [System.IO.File]::ReadAllText($jsPath, [System.Text.Encoding]::UTF8)
$lines = $content -split "`n"

# Lines 216-229 are the mcp block (0-indexed: 215-228)
# Replace the entire mcp section with clean version
$cleanMcp = @(
"  mcp: [",
"    { cls: 't-prompt', text: '`$ ' },",
"    { cls: 't-cmd',  text: 'omni-path mcp', delay: 0 },",
"    { cls: 't-info', text: '  Starting local MCP tool server...', delay: 400 },",
"    { cls: 't-ok',   text: '  `u{2713} stdio transport `u{2014} ready', delay: 800 },",
"    { cls: 't-ok',   text: '  `u{2713} SWD boundary `u{2014} ACTIVE', delay: 1100 },",
"    { cls: 't-info', text: '  Exposing tools:', delay: 1400 },",
"    { cls: 't-path', text: '    swd_dry_run    `u{2014} validate without writing', delay: 1700 },",
"    { cls: 't-path', text: '    swd_apply      `u{2014} verified write with rollback', delay: 1900 },",
"    { cls: 't-path', text: '    swd_receipts   `u{2014} list / inspect receipts', delay: 2100 },",
"    { cls: 't-path', text: '    skill_list     `u{2014} active skill inspection', delay: 2300 },",
"    { cls: 't-info', text: '  Waiting for MCP client connection...', delay: 2700 },",
"    { cls: 't-ok',   text: '  `u{2713} Client connected. Actions routing through SWD.', delay: 3200 },",
"  ],"
)

# Find the mcp: [ line
$mcpStart = -1
$mcpEnd = -1
for ($i = 0; $i -lt $lines.Length; $i++) {
    if ($lines[$i].TrimStart() -eq "mcp: [") {
        $mcpStart = $i
    }
    if ($mcpStart -ge 0 -and $i -gt $mcpStart -and $lines[$i].TrimStart() -eq "],") {
        $mcpEnd = $i
        break
    }
}

Write-Host "Found mcp block: lines $mcpStart to $mcpEnd"

if ($mcpStart -ge 0 -and $mcpEnd -ge 0) {
    # Replace lines mcpStart..mcpEnd with cleanMcp
    $newLines = $lines[0..($mcpStart-1)] + $cleanMcp + $lines[($mcpEnd+1)..($lines.Length-1)]
    $newContent = $newLines -join "`n"
    [System.IO.File]::WriteAllText($jsPath, $newContent, [System.Text.Encoding]::UTF8)
    Write-Host "Done! mcp block replaced."
} else {
    Write-Host "ERROR: Could not find mcp block boundaries."
    Write-Host "mcpStart=$mcpStart mcpEnd=$mcpEnd"
}
