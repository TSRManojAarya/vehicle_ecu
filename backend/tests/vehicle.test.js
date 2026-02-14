const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const User = require('../models/User');
const Vehicle = require('../models/Vehicle');

let token;
let userId;

beforeEach(async () => {
    await User.deleteMany();
    await Vehicle.deleteMany();

    // Create user and get token
    const res = await request(app)
        .post('/api/users/register')
        .send({
            name: 'Vehicle Owner',
            email: 'owner@example.com',
            password: 'password123',
            role: 'CUSTOMER'
        });
    token = res.body.token;
    userId = res.body._id;
});

afterAll(async () => {
    await mongoose.connection.close();
});

describe('Vehicle Endpoints', () => {
    it('should create a new vehicle', async () => {
        const res = await request(app)
            .post('/api/vehicles')
            .set('Authorization', `Bearer ${token}`)
            .send({
                make: 'Toyota',
                model: 'Camry',
                year: 2020,
                vin: '1234567890ABCDEFG',
                plateNumber: 'XYZ-123',
                ownerId: userId // Provide ownerId as per controller expectation
            });

        expect(res.statusCode).toEqual(201);
        expect(res.body.make).toEqual('Toyota');
    });

    it('should get all vehicles', async () => {
        // Create a vehicle first
        await Vehicle.create({
            make: 'Honda',
            model: 'Civic',
            year: 2019,
            vin: 'UNIQUEVIN123',
            plateNumber: 'ABC-789',
            ownerId: userId
        });

        const res = await request(app)
            .get('/api/vehicles')
            .set('Authorization', `Bearer ${token}`);

        expect(res.statusCode).toEqual(200);
        expect(res.body.length).toBeGreaterThan(0);
        expect(res.body[0].make).toEqual('Honda');
    });

    it('should not allow unauthorized access', async () => {
        const res = await request(app)
            .get('/api/vehicles');

        expect(res.statusCode).toEqual(401);
    });
});
