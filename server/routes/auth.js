const express = require('express');

const router = express.Router();

const User = require('../models/User');


// ================= REGISTER =================

router.post('/register', async (req, res) => {

  try {

    const {
      name,
      email,
      password,
      role,
      passcode
    } = req.body;

    // Admin passcode check
    if (
      role === 'admin' &&
      passcode !== '2580'
    ) {

      return res.status(400).json({
        message: 'Invalid admin passcode'
      });

    }

    // Existing user check
    const existing = await User.findOne({
      email
    });

    if (existing) {

      return res.status(400).json({
        message: 'User already exists'
      });

    }

    // Create user
    const user = new User({
      name,
      email,
      password,
      role
    });

    await user.save();

    res.json({
      success: true,
      message: 'Registered successfully'
    });

  } catch (err) {

    res.status(500).json({
      message: err.message
    });

  }

});


// ================= LOGIN =================

router.post('/login', async (req, res) => {

  try {

    const {
      email,
      password,
      role,
      passcode
    } = req.body;

    // Admin passcode check
    if (
      role === 'admin' &&
      passcode !== '2580'
    ) {

      return res.status(400).json({
        message: 'Invalid admin passcode'
      });

    }

    const user = await User.findOne({
      email,
      password,
      role
    });

    if (!user) {

      return res.status(400).json({
        message: 'Invalid credentials'
      });

    }

    res.json({
      success: true,
      user
    });

  } catch (err) {

    res.status(500).json({
      message: err.message
    });

  }

});


module.exports = router;