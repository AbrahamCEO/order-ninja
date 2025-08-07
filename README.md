# Order Ninja - Member Registration System

A simple restaurant member registration system with MySQL database and REST API.

## 📁 Project Structure

```
order-ninja/
├── README.md                 # Project documentation (you're here!)
├── package.json             # Node.js dependencies and scripts
├── .env.example             # Environment variables template
├── .gitignore              # Git ignore file
├── database/               # Database related files
│   ├── schema.sql          # MySQL database schema
│   └── connection.js       # Database connection setup
├── src/                    # Source code
│   ├── app.js             # Main application entry point
│   ├── routes/            # API routes
│   │   └── members.js     # Member-related API endpoints
│   ├── controllers/       # Business logic
│   │   └── memberController.js
│   ├── models/           # Data models
│   │   └── Member.js     # Member model
│   └── middleware/       # Custom middleware
│       └── validation.js # Input validation
├── tests/                # Test files
│   └── postman/         # Postman collections
│       └── members.postman_collection.json
└── docs/                # Documentation
    └── api-examples.md  # API usage examples with curl
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### Installation

1. **Clone and navigate to the project:**
   ```bash
   cd order-ninja
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

4. **Set up the database:**
   ```bash
   # Run the schema file in your MySQL client
   mysql -u your_username -p your_database < database/schema.sql
   ```

5. **Start the server:**
   ```bash
   npm start
   ```

The API will be available at `http://localhost:3000`

## 📋 Features

- **Member Registration**: Register new members with name, phone, email
- **Communication Preferences**: Track SMS and LINE opt-in preferences
- **Member Lookup**: Find members by phone number
- **Auto-timestamps**: Automatic signup tracking
- **Future-ready**: Database designed for restaurant order integration

## 🔗 API Endpoints

### POST /members
Register a new member

### GET /members?phone=XXX
Look up a member by phone number

See `docs/api-examples.md` for detailed usage examples.

## 🗄️ Database Schema

The MySQL schema supports:
- Member registration with contact information
- SMS/LINE communication preferences
- Auto-timestamp for signup tracking
- Future expansion for restaurant orders

See `database/schema.sql` for the complete schema.

## 🧪 Testing

### Postman Testing
Import the Postman collection from `tests/postman/members.postman_collection.json` to test all API endpoints with pre-configured requests.

### Quick Command Line Testing
**Windows PowerShell:**
```powershell
.\test-api.ps1
```

**Linux/Mac/Git Bash:**
```bash
./test-api.sh
```

### Manual Testing with curl
See `docs/api-examples.md` for detailed curl examples.

## 🚀 Quick Start for Testing

1. **Set up database** (see `docs/database-setup.md`)
2. **Update .env** with your database credentials
3. **Start the server:** `npm start`
4. **Test the API:** Run `.\test-api.ps1` or use Postman

## 📝 Notes for Junior Developers

### 🗂️ File Structure Guide
- **src/app.js**: Start here! This is the main server file
- **database/schema.sql**: Look at this to understand the data structure
- **src/routes/members.js**: This defines the API endpoints (URLs)
- **src/controllers/memberController.js**: This contains the business logic
- **src/models/Member.js**: This handles database operations
- **src/middleware/validation.js**: This validates user input

### 🎯 Key Concepts Explained
- **Routes**: Define what URLs the API responds to
- **Controllers**: Handle the business logic for each endpoint
- **Models**: Interact with the database
- **Middleware**: Functions that run before controllers (like validation)

### 📚 Learning Path
1. Start with `README.md` (you're here!)
2. Look at `database/schema.sql` to understand the data
3. Read `src/app.js` to see how the server starts
4. Check `src/routes/members.js` to see the API endpoints
5. Examine `src/controllers/memberController.js` for the logic
6. Study `src/models/Member.js` to see database interactions

