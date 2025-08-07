#!/bin/bash
# Quick API Test Script
# This script tests the main API endpoints

echo "🧪 Testing Order Ninja Member API"
echo "=================================="

BASE_URL="http://localhost:3000"

echo ""
echo "1. Testing Health Check..."
curl -s -X GET "$BASE_URL/health" | echo "$(cat)"

echo ""
echo ""
echo "2. Registering Test Member..."
curl -s -X POST "$BASE_URL/members" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "phone_number": "+1234567890",
    "email_address": "test@example.com",
    "sms_opt_in": true,
    "line_opt_in": false
  }' | echo "$(cat)"

echo ""
echo ""
echo "3. Looking up Member by Phone..."
curl -s -X GET "$BASE_URL/members?phone=%2B1234567890" | echo "$(cat)"

echo ""
echo ""
echo "4. Testing Validation (should fail)..."
curl -s -X POST "$BASE_URL/members" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "",
    "phone_number": "invalid",
    "email_address": "not-an-email"
  }' | echo "$(cat)"

echo ""
echo ""
echo "5. Testing Duplicate Phone (should fail)..."
curl -s -X POST "$BASE_URL/members" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Another User",
    "phone_number": "+1234567890",
    "email_address": "another@example.com"
  }' | echo "$(cat)"

echo ""
echo ""
echo "✅ API testing complete!"
echo "Check the responses above to verify everything is working correctly."
