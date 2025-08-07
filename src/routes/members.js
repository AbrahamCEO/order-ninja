// Member API routes - defines the endpoints
// This file defines the URL endpoints and connects them to controller functions

const express = require('express');
const router = express.Router();

// Import controller functions and validation middleware
const { 
  registerMember, 
  lookupMemberByPhone, 
  getAllMembers 
} = require('../controllers/memberController');

const { 
  validateMemberRegistration, 
  validatePhoneLookup 
} = require('../middleware/validation');

// POST /members - Register a new member
// This is one of the required endpoints from the assessment
router.post('/', validateMemberRegistration, registerMember);

// GET /members?phone=XXX - Look up member by phone number
// This is the second required endpoint from the assessment
router.get('/', (req, res, next) => {
  // Check if this is a phone lookup or general member list request
  if (req.query.phone) {
    // Phone lookup - validate and process
    validatePhoneLookup(req, res, next);
  } else {
    // General member list (for future admin features)
    getAllMembers(req, res);
  }
}, lookupMemberByPhone);

// Export the router so it can be used in app.js
module.exports = router;
