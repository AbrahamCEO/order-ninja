-- Order Ninja Member Registration System
-- MySQL Database Schema
-- Version: 1.0
-- Created: August 2025

-- Create database (run this if database doesn't exist)
-- CREATE DATABASE IF NOT EXISTS order_ninja_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- USE order_ninja_db;

-- Members table for storing member registration information
CREATE TABLE IF NOT EXISTS members (
    -- Primary key - auto-incrementing member ID
    id INT PRIMARY KEY AUTO_INCREMENT,
    
    -- Member personal information
    name VARCHAR(255) NOT NULL COMMENT 'Full name of the member',
    phone_number VARCHAR(20) NOT NULL UNIQUE COMMENT 'Phone number - must be unique for lookups',
    email_address VARCHAR(255) NOT NULL COMMENT 'Email address of the member',
    
    -- Communication preferences
    sms_opt_in BOOLEAN DEFAULT FALSE COMMENT 'Whether member opted into SMS notifications',
    line_opt_in BOOLEAN DEFAULT FALSE COMMENT 'Whether member opted into LINE notifications',
    
    -- Automatic timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Auto-timestamp when member signed up',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Auto-timestamp when record was last updated',
    
    -- Indexes for better performance
    INDEX idx_phone_number (phone_number),
    INDEX idx_email (email_address),
    INDEX idx_created_at (created_at)
) 
ENGINE=InnoDB 
COMMENT='Table for storing restaurant member registration information';

-- Orders table (for future expansion - restaurant orders)
-- This shows how the schema is designed to support future restaurant order functionality
CREATE TABLE IF NOT EXISTS orders (
    -- Primary key
    id INT PRIMARY KEY AUTO_INCREMENT,
    
    -- Foreign key linking to members table
    member_id INT NOT NULL,
    
    -- Order information (basic structure for future expansion)
    order_number VARCHAR(50) NOT NULL UNIQUE COMMENT 'Unique order identifier',
    order_total DECIMAL(10,2) NOT NULL COMMENT 'Total order amount',
    order_status ENUM('pending', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled') DEFAULT 'pending',
    
    -- Special requirements
    special_instructions TEXT COMMENT 'Special dietary requirements or instructions',
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Foreign key constraint
    FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE,
    
    -- Indexes
    INDEX idx_member_id (member_id),
    INDEX idx_order_number (order_number),
    INDEX idx_order_status (order_status),
    INDEX idx_created_at (created_at)
)
ENGINE=InnoDB 
COMMENT='Table for storing restaurant orders (future expansion)';

-- Sample data for testing (optional - uncomment to insert test data)
/*
INSERT INTO members (name, phone_number, email_address, sms_opt_in, line_opt_in) VALUES 
('John Doe', '+1234567890', 'john.doe@example.com', TRUE, FALSE),
('Jane Smith', '+1987654321', 'jane.smith@example.com', TRUE, TRUE),
('Bob Wilson', '+1555123456', 'bob.wilson@example.com', FALSE, TRUE);
*/

-- Show the created tables
SHOW TABLES;

-- Display the members table structure
DESCRIBE members;
