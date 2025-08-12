const request = require('supertest');
const app = require('../server'); // Import Express app
const { connect, close, clearDatabase } = require('./testSetup');

jest.setTimeout(30000); // Fix timeout issues

beforeAll(async () => await connect());
afterEach(async () => await clearDatabase());
afterAll(async () => await close());

describe('User Authentication API', () => {
    let userToken;

    test('✔ Should register a new user', async () => {
        const res = await request(app)
            .post('/api/auth/register')
            .send({
                username: "testuser",
                email: "test@example.com",
                password: "password123"
            });

        expect(res.statusCode).toEqual(201);
        expect(res.body.message).toBe("User registered successfully");
    });

    test('✔ Should login and return a JWT token', async () => {
        await request(app).post('/api/auth/register').send({
            username: "testuser",
            email: "test@example.com",
            password: "password123"
        });

        const res = await request(app)
            .post('/api/auth/login')
            .send({
                email: "test@example.com",
                password: "password123"
            });

        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty("token");

        userToken = res.body.token;
    });

    test(' Should not login with incorrect password', async () => {
        const res = await request(app)
            .post('/api/auth/login')
            .send({
                email: "test@example.com",
                password: "wrongpassword"
            });

        expect(res.statusCode).toEqual(400);
        expect(res.body.message).toBe("Invalid credentials");
    });
});
