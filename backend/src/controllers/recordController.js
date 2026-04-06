const recordService = require('../services/recordService');
const asyncHandler = require('../middlewares/asyncHandler');

exports.getAllRecords = asyncHandler(async (req, res, next) => {
    const records = await recordService.getAllRecords(req.query);
    res.status(200).json({
        status: 'success',
        results: records.length,
        data: { records }
    });
});

exports.getRecord = asyncHandler(async (req, res, next) => {
    const record = await recordService.getRecordById(req.params.id);
    res.status(200).json({ status: 'success', data: { record } });
});

exports.createRecord = asyncHandler(async (req, res, next) => {
    if (!req.body.user) req.body.user = req.user.id;
    const newRecord = await recordService.createRecord(req.body);
    res.status(201).json({ status: 'success', data: { record: newRecord } });
});

exports.updateRecord = asyncHandler(async (req, res, next) => {
    const record = await recordService.updateRecord(req.params.id, req.body, req.user.id);
    res.status(200).json({ status: 'success', data: { record } });
});

exports.deleteRecord = asyncHandler(async (req, res, next) => {
    await recordService.softDeleteRecord(req.params.id, req.user.id);
    res.status(204).json({ status: 'success', data: null });
});
