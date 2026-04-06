const User = require('../models/User');
const AppError = require('../utils/AppError');

exports.getAllUsers = async () => {
    return await User.find().select('-password');
};

exports.updateUserStatusRole = async (id, data) => {
    const updateFields = {};
    if (data.role) updateFields.role = data.role;
    if (data.status) updateFields.status = data.status;

    const user = await User.findByIdAndUpdate(id, updateFields, {
        new: true,
        runValidators: true
    }).select('-password');

    if (!user) throw new AppError('User not found', 404);
    return user;
};
