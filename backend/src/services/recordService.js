const redisClient = require('../config/redis');
const AppError = require('../utils/AppError');
const ApiFeatures = require('../utils/ApiFeatures');
const auditService = require('./auditService');

exports.createRecord = async (recordData) => {
    const record = await Record.create(recordData);
    
    // Asynchronous audit logging
    auditService.logAction({
        user: record.user,
        action: 'CREATE',
        entity: 'RECORD',
        entityId: record._id,
        details: { amount: record.amount, type: record.type }
    });

    try { await redisClient.del(`dashboard:summary:${record.user}`); } catch(e){}
    return record;
};

exports.getAllRecords = async (queryString) => {
    const features = new ApiFeatures(Record.find().populate('user', 'name email'), queryString)
        .filter()
        .sort()
        .paginate();
        
    return await features.query;
};

exports.getRecordById = async (id) => {
    const record = await Record.findById(id);
    if (!record) throw new AppError('No record found with that ID', 404);
    return record;
};

exports.updateRecord = async (id, data, userId) => {
    const record = await Record.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
    });
    if (!record) throw new AppError('No record found with that ID', 404);
    
    auditService.logAction({
        user: userId || record.user,
        action: 'UPDATE',
        entity: 'RECORD',
        entityId: record._id
    });
    
    try { await redisClient.del(`dashboard:summary:${record.user}`); } catch(e){}
    return record;
};

exports.softDeleteRecord = async (id, userId) => {
    const record = await Record.findById(id);
    if (!record) throw new AppError('No record found with that ID', 404);
    
    record.isDeleted = true;
    await record.save();
    
    auditService.logAction({
        user: userId || record.user,
        action: 'DELETE',
        entity: 'RECORD',
        entityId: record._id
    });

    try { await redisClient.del(`dashboard:summary:${record.user}`); } catch(e){}
    return record;
};
