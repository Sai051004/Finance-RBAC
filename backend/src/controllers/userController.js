const userService = require('../services/userService');
const asyncHandler = require('../middlewares/asyncHandler');

exports.getAllUsers = asyncHandler(async (req, res, next) => {
    const users = await userService.getAllUsers();
    res.status(200).json({ status: 'success', data: { users } });
});

exports.updateUser = asyncHandler(async (req, res, next) => {
    const user = await userService.updateUserStatusRole(req.params.id, req.body);
    res.status(200).json({ status: 'success', data: { user } });
});
