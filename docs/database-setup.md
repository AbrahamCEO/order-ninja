# Database Setup Instructions

## Quick Setup Guide

### 1. Install MySQL
If you don't have MySQL installed:
- Download from: https://dev.mysql.com/downloads/mysql/
- Or use XAMPP: https://www.apachefriends.org/

### 2. Create Database
Open MySQL command line or phpMyAdmin and run:

```sql
CREATE DATABASE order_ninja_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 3. Create Database User (Optional but Recommended)
```sql
CREATE USER 'order_ninja_user'@'localhost' IDENTIFIED BY 'your_secure_password';
GRANT ALL PRIVILEGES ON order_ninja_db.* TO 'order_ninja_user'@'localhost';
FLUSH PRIVILEGES;
```

### 4. Run the Schema
From the project root directory:

**Option A: Using MySQL command line**
```bash
mysql -u your_username -p order_ninja_db < database/schema.sql
```

**Option B: Using phpMyAdmin**
1. Select the `order_ninja_db` database
2. Click "Import" tab
3. Choose `database/schema.sql` file
4. Click "Go"

**Option C: Copy and paste**
1. Open `database/schema.sql`
2. Copy all the SQL commands
3. Paste into your MySQL client and execute

### 5. Update Environment Variables
Edit the `.env` file with your database credentials:
```
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=order_ninja_db
```

### 6. Test the Connection
Run the application and check for database connection success message:
```bash
npm start
```

You should see: "✅ Database connected successfully"

## Troubleshooting

### Common Issues:

**1. "Access denied for user" error**
- Check your username and password in `.env`
- Make sure the user has permissions to the database

**2. "Database does not exist" error**
- Make sure you created the database: `CREATE DATABASE order_ninja_db;`

**3. "Connection refused" error**
- Make sure MySQL server is running
- Check if MySQL is running on port 3306

**4. "Table doesn't exist" error**
- Make sure you ran the schema.sql file
- Check if the tables were created: `SHOW TABLES;`

### Verify Setup:
```sql
-- Check if database exists
SHOW DATABASES LIKE 'order_ninja_db';

-- Check if tables exist
USE order_ninja_db;
SHOW TABLES;

-- Check table structure
DESCRIBE members;
```
