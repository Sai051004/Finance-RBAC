const User = require('../models/User');
const authService = require('../services/authService');
const AppError = require('../utils/AppError');
const asyncHandler = require('../middlewares/asyncHandler');

exports.register = asyncHandler(async (req, res, next) => {
    const newUser = await User.create({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password,
        role: req.body.role || 'VIEWER'
    });

    authService.sendTokenResponse(newUser, 201, res);
});

exports.login = asyncHandler(async (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return next(new AppError('Please provide email and password!', 400));
    }

    const user = await User.findOne({ email }).select('+password');

    if (!user || user.status === 'INACTIVE' || !(await user.matchPassword(password, user.password))) {
        return next(new AppError('Incorrect email or password, or account inactive', 401));
    }

    authService.sendTokenResponse(user, 200, res);
});

exports.logout = asyncHandler(async (req, res) => {
    res.cookie('jwt', 'loggedout', {
        expires: new Date(Date.now() + 10 * 1000),
        httpOnly: true
    });
    res.status(200).json({ status: 'success' });
});

exports.refreshToken = asyncHandler(async (req, res, next) => {
    const token = req.cookies.jwt;
    if (!token) return next(new AppError('No refresh token found', 401));

    const decoded = require('jsonwebtoken').verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user || user.status === 'INACTIVE') {
        return next(new AppError('User inactive or invalid token', 401));
    }

    // Issue a fresh access token without resetting the 30d cookie bounds
    const accessToken = authService.signAccessToken(user._id);
    res.status(200).json({ status: 'success', accessToken });
});
