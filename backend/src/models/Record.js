const mongoose = require('mongoose');

const RecordSchema = new mongoose.Schema({
    amount: { type: Number, required: [true, 'Amount is required'] },
    type: { type: String, enum: ['INCOME', 'EXPENSE'], required: true },
    category: { type: String, required: true },
    date: { type: Date, default: Date.now },
    notes: { type: String, maxlength: 500 },
    user: { type: mongoose.Schema.ObjectId, ref: 'User', required: true },
    isDeleted: { type: Boolean, default: false, select: false } // Soft delete
}, { timestamps: true });

// Compound Index: extremely fast filtering/sorting by user, date and type.
RecordSchema.index({ user: 1, date: -1, type: 1 });

// Query middleware to always exclude soft deleted files unless specified
RecordSchema.pre(/^find/, function(next) {
    this.find({ isDeleted: { $ne: true } });
    next();
});

module.exports = mongoose.model('Record', RecordSchema);
