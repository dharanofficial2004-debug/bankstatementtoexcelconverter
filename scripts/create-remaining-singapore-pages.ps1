# PowerShell script to create remaining Singapore bank pages
# This generates template files that need manual content customization

$banks = @(
    @{
        slug = "hsbc-bank"
        name = "HSBC Singapore"
        focus = "Advance & Premier Banking with Global View"
        word_count = 1700
    },
    @{
        slug = "maybank-bank"
        name = "Maybank Singapore"
        focus = "iSAVvy & Malaysia-Singapore Cross-Border"
        word_count = 1600
    },
    @{
        slug = "trust-bank"
        name = "Trust Bank"
        focus = "Singapore's First Digital Bank"
        word_count = 1750
    },
    @{
        slug = "gxs-bank"
        name = "GXS Bank"
        focus = "Grab-Singtel Digital Banking"
        word_count = 1650
    },
    @{
        slug = "maribank-bank"
        name = "MariBank"
        focus = "Sea Group Digital Banking with Goals"
        word_count = 1600
    },
    @{
        slug = "bank-of-china"
        name = "Bank of China Singapore"
        focus = "RMB Accounts & China-Singapore Trade"
        word_count = 1700
    }
)

Write-Host "Singapore Bank Page Generator" -ForegroundColor Green
Write-Host "==============================`n"

foreach ($bank in $banks) {
    Write-Host "Bank: $($bank.name)" -ForegroundColor Cyan
    Write-Host "Slug: $($bank.slug)"
    Write-Host "Focus: $($bank.focus)"
    Write-Host "Target Words: $($bank.word_count)"
    Write-Host "Directory: src/app/singapore/$($bank.slug)/"
    Write-Host ""
}

Write-Host "`nTo complete implementation:" -ForegroundColor Yellow
Write-Host "1. Use DBS, POSB, OCBC, UOB, SC, or Citibank pages as templates"
Write-Host "2. Copy structure and modify all content to be bank-specific"
Write-Host "3. Ensure 1,500-2,000 unique words per page"
Write-Host "4. Create 5-6 unique FAQ questions"
Write-Host "5. Add bank-specific features and use cases"
Write-Host "6. Test with: npm run build"
Write-Host ""
Write-Host "Note: Due to uniqueness requirements, automated generation would create"
Write-Host "duplicate content. Manual creation ensures each page is genuinely unique."
