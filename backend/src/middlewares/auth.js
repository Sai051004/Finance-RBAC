const jwt = require('jsonwebtoken');
const { promisify } = require('util');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const asyncHandler = require('./asyncHandler');

exports.protect = asyncHandler(async (req, res, next) => {
    let token;
    
    // Check for token in headers or secure cookies
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies && req.cookies.jwt) {
        token = req.cookies.jwt;
    }

    if (!token) {
        return next(new AppError('You are not logged in! Please log in to get access.', 401));
    }

    // Verify token
    const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);

    // Check if user still exists and is ACTIVE
    const currentUser = await User.findById(decoded.id);
    if (!currentUser || currentUser.status === 'INACTIVE') {
        return next(new AppError('The user belonging to this token does no longer exist or is inactive.', 401));
    }

    // Grant access to route
    req.user = currentUser;
    next();
});
