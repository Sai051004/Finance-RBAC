const express = require('express');
const {
    getAllRecords,
    getRecord,
    createRecord,
    updateRecord,
    deleteRecord
} = require('../../controllers/recordController');

const { protect } = require('../../middlewares/auth');
const { authorize } = require('../../middlewares/role');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Records
 *   description: Financial Record management
 */

router.use(protect);

/**
 * @swagger
 * /records:
 *   get:
 *     summary: Retrieve financial records
 *     tags: [Records]
 *     parameters:
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *         description: Filter by INCOME or EXPENSE
 *     responses:
 *       200:
 *         description: Success
 *   post:
 *     summary: Create a new financial record
 *     tags: [Records]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Record'
 *     responses:
 *       201:
 *         description: Successfully created record
 */
router
    .route('/')
    .get(authorize('ADMIN', 'ANALYST'), getAllRecords)
    .post(authorize('ADMIN'), createRecord);

/**
 * @swagger
 * /records/{id}:
 *   get:
 *     summary: Get a specific record
 *     tags: [Records]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Record payload
 *   patch:
 *     summary: Update a record
 *     tags: [Records]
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
 *             $ref: '#/components/schemas/Record'
 *     responses:
 *       200:
 *         description: Updated properly
 *   delete:
 *     summary: Soft delete a record
 *     tags: [Records]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Deleted successfully
 */
router
    .route('/:id')
    .get(authorize('ADMIN', 'ANALYST'), getRecord)
    .patch(authorize('ADMIN'), updateRecord)
    .delete(authorize('ADMIN'), deleteRecord);

module.exports = router;
