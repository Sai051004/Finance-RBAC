const express = require('express');
const { getAllUsers, updateUser } = require('../../controllers/userController');
const { protect } = require('../../middlewares/auth');
const { authorize } = require('../../middlewares/role');

const router = express.Router();

router.use(protect);
router.use(authorize('ADMIN'));

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Administrator user management
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all administrative registered users
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: List of Users returned
 */
router.get('/', getAllUsers);

/**
 * @swagger
 * /users/{id}:
 *   patch:
 *     summary: Modify user attributes directly
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       200:
 *         description: Successfully managed user state natively
 */
router.patch('/:id', updateUser);

module.exports = router;
