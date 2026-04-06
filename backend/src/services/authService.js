const jwt = require('jsonwebtoken');

exports.signAccessToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '15m' });
};

exports.signRefreshToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

exports.sendTokenResponse = (user, statusCode, res) => {
    const accessToken = this.signAccessToken(user._id);
    const refreshToken = this.signRefreshToken(user._id);

    const cookieOptions = {
        expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'Strict'
    };

    res.cookie('jwt', refreshToken, cookieOptions);

    user.password = undefined;

    res.status(statusCode).json({
        status: 'success',
        accessToken, // Passed directly so Vue/React can store in memory securely
        data: { user }
    });
};
