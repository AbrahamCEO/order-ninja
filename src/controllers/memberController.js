// Member controller - handles business logic for member operations
// This file contains the actual logic for what happens when API endpoints are called

const Member = require('../models/Member');

// Controller for POST /members - Register a new member
async function registerMember(req, res) {
  try {
    const memberData = req.body;
    
    console.log('Registering new member:', { 
      name: memberData.name, 
      phone: memberData.phone_number,
      email: memberData.email_address 
    });

    // Create the member in the database
    const newMember = await Member.create(memberData);

    // Return success response
    res.status(201).json({
      success: true,
      message: 'Member registered successfully',
      data: {
        id: newMember.id,
        name: newMember.name,
        phone_number: newMember.phone_number,
        email_address: newMember.email_address,
        sms_opt_in: newMember.sms_opt_in,
        line_opt_in: newMember.line_opt_in,
        created_at: newMember.created_at
      }
    });

  } catch (error) {
    console.error('Error registering member:', error);

    // Handle specific known errors
    if (error.message === 'Phone number already exists') {
      return res.status(409).json({
        error: 'Phone number already registered',
        message: 'A member with this phone number already exists'
      });
    }

    // Generic error response
    res.status(500).json({
      error: 'Registration failed',
      message: 'Unable to register member. Please try again.'
    });
  }
}

// Controller for GET /members?phone=XXX - Look up member by phone
async function lookupMemberByPhone(req, res) {
  try {
    const { phone } = req.query;
    
    console.log('Looking up member by phone:', phone);

    // Find the member in the database
    const member = await Member.findByPhone(phone);

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Member not found',
        details: 'No member found with the provided phone number'
      });
    }

    // Return the member data
    res.json({
      success: true,
      message: 'Member found',
      data: {
        id: member.id,
        name: member.name,
        phone_number: member.phone_number,
        email_address: member.email_address,
        sms_opt_in: member.sms_opt_in,
        line_opt_in: member.line_opt_in,
        created_at: member.created_at,
        updated_at: member.updated_at
      }
    });

  } catch (error) {
    console.error('Error looking up member:', error);

    res.status(500).json({
      error: 'Lookup failed',
      message: 'Unable to look up member. Please try again.'
    });
  }
}

// Additional controller functions for future features

// Get all members (for admin features)
async function getAllMembers(req, res) {
  try {
    const limit = parseInt(req.query.limit) || 100;
    const offset = parseInt(req.query.offset) || 0;

    const members = await Member.findAll(limit, offset);

    res.json({
      success: true,
      message: `Found ${members.length} members`,
      data: members,
      pagination: {
        limit,
        offset,
        total: members.length
      }
    });

  } catch (error) {
    console.error('Error getting all members:', error);
    res.status(500).json({
      error: 'Failed to retrieve members',
      message: 'Unable to get member list. Please try again.'
    });
  }
}

module.exports = {
  registerMember,
  lookupMemberByPhone,
  getAllMembers
};
