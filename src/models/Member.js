// Member data model
// This file defines how we interact with the members table in the database

const { pool } = require('../../database/connection');

class Member {
  // Create a new member in the database
  static async create(memberData) {
    const { name, phone_number, email_address, sms_opt_in = false, line_opt_in = false } = memberData;
    
    try {
      const [result] = await pool.execute(
        `INSERT INTO members (name, phone_number, email_address, sms_opt_in, line_opt_in) 
         VALUES (?, ?, ?, ?, ?)`,
        [name, phone_number, email_address, sms_opt_in, line_opt_in]
      );

      // Return the newly created member with its ID
      return {
        id: result.insertId,
        name,
        phone_number,
        email_address,
        sms_opt_in,
        line_opt_in,
        created_at: new Date().toISOString()
      };
    } catch (error) {
      // Handle duplicate phone number error
      if (error.code === 'ER_DUP_ENTRY') {
        throw new Error('Phone number already exists');
      }
      throw error;
    }
  }

  // Find a member by phone number
  static async findByPhone(phone_number) {
    try {
      const [rows] = await pool.execute(
        'SELECT * FROM members WHERE phone_number = ?',
        [phone_number]
      );

      // Return the first member found, or null if none found
      return rows.length > 0 ? rows[0] : null;
    } catch (error) {
      throw error;
    }
  }

  // Find a member by ID (useful for future features)
  static async findById(id) {
    try {
      const [rows] = await pool.execute(
        'SELECT * FROM members WHERE id = ?',
        [id]
      );

      return rows.length > 0 ? rows[0] : null;
    } catch (error) {
      throw error;
    }
  }

  // Get all members (useful for admin features in the future)
  static async findAll(limit = 100, offset = 0) {
    try {
      const [rows] = await pool.execute(
        'SELECT * FROM members ORDER BY created_at DESC LIMIT ? OFFSET ?',
        [limit, offset]
      );

      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Update member information (for future features)
  static async update(id, updateData) {
    const { name, email_address, sms_opt_in, line_opt_in } = updateData;
    
    try {
      const [result] = await pool.execute(
        `UPDATE members 
         SET name = COALESCE(?, name), 
             email_address = COALESCE(?, email_address), 
             sms_opt_in = COALESCE(?, sms_opt_in), 
             line_opt_in = COALESCE(?, line_opt_in)
         WHERE id = ?`,
        [name, email_address, sms_opt_in, line_opt_in, id]
      );

      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  // Delete a member (for future admin features)
  static async delete(id) {
    try {
      const [result] = await pool.execute(
        'DELETE FROM members WHERE id = ?',
        [id]
      );

      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Member;
