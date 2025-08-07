// Simple database connection test
// Run this to test your database connection without starting the full server

require('dotenv').config();
const mysql = require('mysql2/promise');

async function testDatabaseConnection() {
  console.log('🧪 Testing Database Connection...');
  console.log('================================');
  console.log('');
  
  console.log('📋 Using these settings:');
  console.log(`Host: ${process.env.DB_HOST || 'localhost'}`);
  console.log(`Port: ${process.env.DB_PORT || 3306}`);
  console.log(`User: ${process.env.DB_USER || 'not set'}`);
  console.log(`Password: ${process.env.DB_PASSWORD ? '[SET]' : '[NOT SET]'}`);
  console.log(`Database: ${process.env.DB_NAME || 'not set'}`);
  console.log('');

  try {
    // Test basic connection (without database)
    console.log('1️⃣ Testing MySQL server connection...');
    const connectionWithoutDB = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 3306,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD
    });
    
    console.log('✅ MySQL server connection successful!');
    await connectionWithoutDB.end();

    // Test database connection
    console.log('2️⃣ Testing database connection...');
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 3306,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

    console.log('✅ Database connection successful!');
    
    // Test if tables exist
    console.log('3️⃣ Checking if tables exist...');
    const [tables] = await connection.execute('SHOW TABLES');
    
    if (tables.length === 0) {
      console.log('⚠️  No tables found. You need to run the schema.sql file.');
      console.log('   Run: mysql -u root -p order_ninja_db < database/schema.sql');
    } else {
      console.log('✅ Tables found:');
      tables.forEach(table => {
        console.log(`   - ${Object.values(table)[0]}`);
      });
    }
    
    await connection.end();
    console.log('');
    console.log('🎉 Database test completed successfully!');
    
  } catch (error) {
    console.log('❌ Database connection failed!');
    console.log('');
    
    if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.log('🔐 Access Denied - Check your username and password in .env file');
    } else if (error.code === 'ER_BAD_DB_ERROR') {
      console.log('🗄️ Database does not exist. Create it first:');
      console.log('   CREATE DATABASE order_ninja_db;');
    } else if (error.code === 'ECONNREFUSED') {
      console.log('🔌 Connection refused - Make sure MySQL server is running');
    } else {
      console.log('🐛 Error details:', error.message);
    }
    
    console.log('');
    console.log('💡 Troubleshooting tips:');
    console.log('   1. Make sure MySQL is running');
    console.log('   2. Check .env file has correct credentials');
    console.log('   3. Create database: CREATE DATABASE order_ninja_db;');
    console.log('   4. Import schema: mysql -u root -p order_ninja_db < database/schema.sql');
  }
}

testDatabaseConnection();
