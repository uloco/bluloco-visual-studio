$ErrorActionPreference = 'Stop'

# VsixPublisher's -oidc fails (https://github.com/microsoft/vsmarketplace/issues/2310),
# so exchange the token here, like vsce does.
$oidc = Invoke-RestMethod "$env:ACTIONS_ID_TOKEN_REQUEST_URL&audience=marketplace.visualstudio.com" `
  -Headers @{ Authorization = "Bearer $env:ACTIONS_ID_TOKEN_REQUEST_TOKEN" }
Write-Host "::add-mask::$($oidc.value)"

$publisherName = (Get-Content publishManifest.json -Raw | ConvertFrom-Json).publisher
$exchange = Invoke-RestMethod 'https://marketplace.visualstudio.com/_apis/gallery/token?api-version=7.2-preview.1' `
  -Method Post `
  -Headers @{ Authorization = "FederatedToken $($oidc.value)"; Accept = 'application/json' } `
  -ContentType 'application/json' `
  -Body (@{ publisherName = $publisherName } | ConvertTo-Json)
if (-not $exchange.credential) { throw 'The Marketplace returned no credential' }
Write-Host "::add-mask::$($exchange.credential)"

# VsixPublisher 18.12 can't load Microsoft.Identity.Client, so use the version pinned in the project.
$tool = "$env:USERPROFILE/.nuget/packages/microsoft.vssdk.buildtools/18.11.1098/tools/vssdk/bin/VsixPublisher.exe"
& $tool publish -payload BlulocoTheme.vsix -publishManifest publishManifest.json -personalAccessToken $exchange.credential
exit $LASTEXITCODE
