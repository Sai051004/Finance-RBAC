const AuditLog = require('../models/AuditLog');
const logger = require('../config/logger');

exports.logAction = async (payload) => {
    try {
        // Run completely asynchronously (fire-and-forget logic)
        await AuditLog.create(payload);
    } catch (err) {
        // Don't kill the upstream request if audit fails, just log it internally
        logger.error(`Critical: Audit Log Failed - ${err.message}`);
    }
};
