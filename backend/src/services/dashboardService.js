const Record = require('../models/Record');
const redisClient = require('../config/redis');
const logger = require('../config/logger');

exports.getSummary = async (userId) => {
    const cacheKey = `dashboard:summary:${userId}`;
    
    try {
        const cached = await redisClient.get(cacheKey);
        if (cached) return JSON.parse(cached);
    } catch(err) {}

    const summary = await Record.aggregate([
        { $match: { user: userId, isDeleted: { $ne: true } } },
        { 
            $group: { 
                _id: '$type', 
                total: { $sum: '$amount' }
            } 
        }
    ]);

    const result = { income: 0, expenses: 0, balance: 0 };
    summary.forEach(s => {
        if (s._id === 'INCOME') result.income = s.total;
        if (s._id === 'EXPENSE') result.expenses = s.total;
    });
    result.balance = result.income - result.expenses;

    try { await redisClient.setEx(cacheKey, 3600, JSON.stringify(result)); } catch(err) {}
    return result;
};

exports.getCategoryTotals = async (userId) => {
    const cacheKey = `dashboard:categories:${userId}`;
    
    try {
        const cached = await redisClient.get(cacheKey);
        if (cached) return JSON.parse(cached);
    } catch(err) {}

    const categoryTotals = await Record.aggregate([
        { $match: { user: userId, isDeleted: { $ne: true } } },
        {
            $group: {
                _id: { type: '$type', category: '$category' },
                total: { $sum: '$amount' }
            }
        },
        {
            $project: {
                _id: 0,
                type: '$_id.type',
                category: '$_id.category',
                total: 1
            }
        }
    ]);

    try { await redisClient.setEx(cacheKey, 3600, JSON.stringify(categoryTotals)); } catch(err) {}
    return categoryTotals;
};

exports.getTrends = async (userId) => {
    const cacheKey = `dashboard:trends:${userId}`;
    
    try {
        const cached = await redisClient.get(cacheKey);
        if (cached) return JSON.parse(cached);
    } catch(err) {}

    const trends = await Record.aggregate([
        { $match: { user: userId, isDeleted: { $ne: true } } },
        {
            $group: {
                _id: {
                    year: { $year: '$date' },
                    month: { $month: '$date' },
                    type: '$type'
                },
                total: { $sum: '$amount' }
            }
        },
        {
            $sort: { '_id.year': 1, '_id.month': 1 }
        }
    ]);

    try { await redisClient.setEx(cacheKey, 3600, JSON.stringify(trends)); } catch(err) {}
    return trends;
};
