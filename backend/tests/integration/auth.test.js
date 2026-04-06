const request = require('supertest');
const app = require('../../src/app');
const mongoose = require('mongoose');
const User = require('../../src/models/User');

describe('Auth Service & Endpoints', () => {
    beforeAll(async () => {
        const url = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/finance_dev_testing';
        await mongoose.connect(url);
    });

    afterAll(async () => {
        await User.deleteMany();
        await mongoose.connection.close();
    });

    it('should register a new user successfully', async () => {
        const res = await request(app)
            .post('/api/v1/auth/register')
            .send({
                name: 'Test Viewer',
                email: 'viewer@test.com',
                password: 'password123',
                role: 'VIEWER'
            });

        expect(res.statusCode).toEqual(201);
        expect(res.body.status).toBe('success');
        expect(res.body).toHaveProperty('token');
        // Token shouldn't expose password
        expect(res.body.data.user.password).toBeUndefined();
    });

    it('should not allow duplicate emails', async () => {
        const res = await request(app)
            .post('/api/v1/auth/register')
            .send({
                name: 'Duplicate',
                email: 'viewer@test.com',
                password: 'password123'
            });

        expect(res.statusCode).toEqual(400); // Handled by globalErrorHandler (Duplicate Key 11000)
    });
});
