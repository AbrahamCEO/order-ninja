# API Usage Examples

This document provides detailed examples of how to use the Order Ninja Member Registration API.

## Base URL
```
http://localhost:3000
```

## Authentication
Currently, no authentication is required (this would be added in production).

## API Endpoints

### 1. Health Check
Check if the API is running properly.

**Endpoint:** `GET /health`

**curl example:**
```bash
curl -X GET http://localhost:3000/health
```

**Response:**
```json
{
  "status": "OK",
  "message": "Order Ninja Member API is running",
  "timestamp": "2025-08-07T10:30:00.000Z"
}
```

---

### 2. Register a New Member
Register a new member with their contact information and communication preferences.

**Endpoint:** `POST /members`

**Required Fields:**
- `name` (string): Full name of the member
- `phone_number` (string): Phone number (must be unique)
- `email_address` (string): Email address

**Optional Fields:**
- `sms_opt_in` (boolean): Whether to receive SMS notifications (default: false)
- `line_opt_in` (boolean): Whether to receive LINE notifications (default: false)

**curl example:**
```bash
curl -X POST http://localhost:3000/members \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "phone_number": "+1234567890",
    "email_address": "john.doe@example.com",
    "sms_opt_in": true,
    "line_opt_in": false
  }'
```

**Success Response (201 Created):**
```json
{
  "success": true,
  "message": "Member registered successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "phone_number": "+1234567890",
    "email_address": "john.doe@example.com",
    "sms_opt_in": true,
    "line_opt_in": false,
    "created_at": "2025-08-07T10:30:00.000Z"
  }
}
```

**Error Response - Validation Failed (400 Bad Request):**
```json
{
  "error": "Validation failed",
  "message": "Please check your input data",
  "details": [
    "Name is required",
    "Email address must be a valid format"
  ]
}
```

**Error Response - Phone Already Exists (409 Conflict):**
```json
{
  "error": "Phone number already registered",
  "message": "A member with this phone number already exists"
}
```

---

### 3. Look Up Member by Phone Number
Find a member using their phone number.

**Endpoint:** `GET /members?phone=XXX`

**Parameters:**
- `phone` (required): The phone number to search for

**curl example:**
```bash
curl -X GET "http://localhost:3000/members?phone=%2B1234567890"
```

**Note:** The `+` in phone numbers needs to be URL encoded as `%2B` in curl commands.

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Member found",
  "data": {
    "id": 1,
    "name": "John Doe",
    "phone_number": "+1234567890",
    "email_address": "john.doe@example.com",
    "sms_opt_in": true,
    "line_opt_in": false,
    "created_at": "2025-08-07T10:30:00.000Z",
    "updated_at": "2025-08-07T10:30:00.000Z"
  }
}
```

**Error Response - Member Not Found (404 Not Found):**
```json
{
  "success": false,
  "message": "Member not found",
  "details": "No member found with the provided phone number"
}
```

**Error Response - Invalid Phone (400 Bad Request):**
```json
{
  "error": "Invalid phone number format",
  "message": "Phone number must be a valid format (10-15 digits)"
}
```

---

## Example Test Scenarios

### Scenario 1: Complete Member Registration Flow
```bash
# 1. Register a new member
curl -X POST http://localhost:3000/members \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "phone_number": "+1987654321",
    "email_address": "jane.smith@example.com",
    "sms_opt_in": true,
    "line_opt_in": true
  }'

# 2. Look up the member by phone
curl -X GET "http://localhost:3000/members?phone=%2B1987654321"
```

### Scenario 2: Testing Validation
```bash
# Try to register with missing required fields
curl -X POST http://localhost:3000/members \
  -H "Content-Type: application/json" \
  -d '{
    "name": "",
    "phone_number": "invalid",
    "email_address": "not-an-email"
  }'
```

### Scenario 3: Testing Duplicate Prevention
```bash
# Register first member
curl -X POST http://localhost:3000/members \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Bob Wilson",
    "phone_number": "+1555123456",
    "email_address": "bob@example.com"
  }'

# Try to register another member with same phone
curl -X POST http://localhost:3000/members \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Different Person",
    "phone_number": "+1555123456",
    "email_address": "different@example.com"
  }'
```

## Phone Number Formats

The API accepts various phone number formats:
- `+1234567890` (with country code)
- `1234567890` (without country code)
- `(123) 456-7890` (formatted)
- `123-456-7890` (formatted)

All formats are validated to ensure they contain 10-15 digits.

## Error Handling

All API responses follow a consistent format:
- **Success responses** include `success: true` and relevant data
- **Error responses** include `error` field with error type and `message` with human-readable description
- **Validation errors** include additional `details` array with specific validation issues

## Rate Limiting

Currently, no rate limiting is implemented. In production, you would want to add rate limiting to prevent abuse.
