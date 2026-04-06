const mongoose = require('mongoose');

const AuditLogSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.ObjectId, ref: 'User', required: true },
    action: { type: String, required: true },
    entity: { type: String, required: true },
    entityId: { type: mongoose.Schema.ObjectId },
    details: { type: Object },
    ipAddress: { type: String }
}, { timestamps: true });

// Read-optimized indexing for displaying logs quickly in admin dashboards
AuditLogSchema.index({ user: 1, action: 1 });
AuditLogSchema.index({ createdAt: -1 });

module.exports = mongoose.model('AuditLog', AuditLogSchema);
