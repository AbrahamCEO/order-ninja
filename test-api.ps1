# Quick API Test Script for Windows PowerShell
# This script tests the main API endpoints

Write-Host "🧪 Testing Order Ninja Member API" -ForegroundColor Green
Write-Host "==================================" -ForegroundColor Green

$baseUrl = "http://localhost:3000"

Write-Host ""
Write-Host "1. Testing Health Check..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "$baseUrl/health" -Method GET
    $response | ConvertTo-Json -Depth 3
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
}

Write-Host ""
Write-Host "2. Registering Test Member..." -ForegroundColor Yellow
$memberData = @{
    name = "Test User"
    phone_number = "+1234567890"
    email_address = "test@example.com"
    sms_opt_in = $true
    line_opt_in = $false
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "$baseUrl/members" -Method POST -Body $memberData -ContentType "application/json"
    $response | ConvertTo-Json -Depth 3
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
}

Write-Host ""
Write-Host "3. Looking up Member by Phone..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "$baseUrl/members?phone=%2B1234567890" -Method GET
    $response | ConvertTo-Json -Depth 3
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
}

Write-Host ""
Write-Host "4. Testing Validation (should fail)..." -ForegroundColor Yellow
$invalidData = @{
    name = ""
    phone_number = "invalid"
    email_address = "not-an-email"
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "$baseUrl/members" -Method POST -Body $invalidData -ContentType "application/json"
    $response | ConvertTo-Json -Depth 3
} catch {
    Write-Host "Expected validation error: $($_.Exception.Response.StatusCode)" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "5. Testing Duplicate Phone (should fail)..." -ForegroundColor Yellow
$duplicateData = @{
    name = "Another User"
    phone_number = "+1234567890"
    email_address = "another@example.com"
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "$baseUrl/members" -Method POST -Body $duplicateData -ContentType "application/json"
    $response | ConvertTo-Json -Depth 3
} catch {
    Write-Host "Expected duplicate error: $($_.Exception.Response.StatusCode)" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "✅ API testing complete!" -ForegroundColor Green
Write-Host "Check the responses above to verify everything is working correctly." -ForegroundColor Green
