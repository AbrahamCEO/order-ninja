// Input validation middleware
// This file contains functions to validate user input

// Validate email format
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Validate phone number (basic format)
function isValidPhone(phone) {
  // Remove all non-digit characters for validation
  const cleanPhone = phone.replace(/\D/g, '');
  // Accept phones between 10-15 digits (international format)
  return cleanPhone.length >= 10 && cleanPhone.length <= 15;
}

// Validate member registration data
function validateMemberRegistration(req, res, next) {
  const { name, phone_number, email_address, sms_opt_in, line_opt_in } = req.body;
  const errors = [];

  // Required field validation
  if (!name || name.trim().length === 0) {
    errors.push('Name is required');
  } else if (name.trim().length < 2) {
    errors.push('Name must be at least 2 characters long');
  } else if (name.trim().length > 255) {
    errors.push('Name must be less than 255 characters');
  }

  if (!phone_number || phone_number.trim().length === 0) {
    errors.push('Phone number is required');
  } else if (!isValidPhone(phone_number)) {
    errors.push('Phone number must be a valid format (10-15 digits)');
  }

  if (!email_address || email_address.trim().length === 0) {
    errors.push('Email address is required');
  } else if (!isValidEmail(email_address)) {
    errors.push('Email address must be a valid format');
  } else if (email_address.length > 255) {
    errors.push('Email address must be less than 255 characters');
  }

  // Optional boolean validation
  if (sms_opt_in !== undefined && typeof sms_opt_in !== 'boolean') {
    errors.push('SMS opt-in must be true or false');
  }

  if (line_opt_in !== undefined && typeof line_opt_in !== 'boolean') {
    errors.push('LINE opt-in must be true or false');
  }

  // If there are validation errors, return them
  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Validation failed',
      message: 'Please check your input data',
      details: errors
    });
  }

  // Clean up the data
  req.body.name = name.trim();
  req.body.phone_number = phone_number.trim();
  req.body.email_address = email_address.trim().toLowerCase();

  next();
}

// Validate phone number for lookup
function validatePhoneLookup(req, res, next) {
  const { phone } = req.query;

  if (!phone || phone.trim().length === 0) {
    return res.status(400).json({
      error: 'Phone number is required',
      message: 'Please provide a phone number in the query parameter: ?phone=XXX'
    });
  }

  if (!isValidPhone(phone)) {
    return res.status(400).json({
      error: 'Invalid phone number format',
      message: 'Phone number must be a valid format (10-15 digits)'
    });
  }

  req.query.phone = phone.trim();
  next();
}

module.exports = {
  validateMemberRegistration,
  validatePhoneLookup,
  isValidEmail,
  isValidPhone
};
