const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const User = require('../models/User');

beforeAll(async () => {
    // Connection is handled by app.js -> connectDB(), but we might need to wait?
    // Mongoose buffers commands so it should be fine.
});

afterEach(async () => {
    await User.deleteMany();
});

afterAll(async () => {
    await mongoose.connection.close();
});

describe('Auth Endpoints', () => {
    it('should register a new user', async () => {
        const res = await request(app)
            .post('/api/users/register')
            .send({
                name: 'Test User',
                email: 'test@example.com',
                password: 'password123',
                role: 'CUSTOMER'
            });
        expect(res.statusCode).toEqual(201);
        expect(res.body).toHaveProperty('token');
        expect(res.body).toHaveProperty('name', 'Test User');
    });

    it('should login a user', async () => {
        // Create user first
        await request(app)
            .post('/api/users/register')
            .send({
                name: 'Login User',
                email: 'login@example.com',
                password: 'password123'
            });

        const res = await request(app)
            .post('/api/users/login')
            .send({
                email: 'login@example.com',
                password: 'password123'
            });

        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('token');
    });

    it('should fail login with wrong password', async () => {
        // Create user first
        await request(app)
            .post('/api/users/register')
            .send({
                name: 'Wrong Pass User',
                email: 'wrongpass@example.com',
                password: 'password123'
            });

        const res = await request(app)
            .post('/api/users/login')
            .send({
                email: 'wrongpass@example.com',
                password: 'wrongpassword'
            });

        expect(res.statusCode).toEqual(400);
    });
});
