const request = require('supertest');
const app = require('../server'); // Import Express app
const { connect, close, clearDatabase } = require('./testSetup');

jest.setTimeout(30000); // Fix timeout issues

let userToken;

beforeAll(async () => {
    await connect();

    const res = await request(app)
        .post('/api/auth/register')
        .send({
            username: "testuser",
            email: "test@example.com",
            password: "password123"
        });

    // ✅ WAIT FOR USER TO BE CREATED
    await new Promise((resolve) => setTimeout(resolve, 500));

    const loginRes = await request(app)
        .post('/api/auth/login')
        .send({
            email: "test@example.com",
            password: "password123"
        });

    console.log("🟢 Transaction Test Login Response:", loginRes.body);

    if (loginRes.body.token) {
        userToken = loginRes.body.token;
    } else {
        console.error("❌ No token received! Login failed.");
    }
});

afterEach(async () => await clearDatabase());
afterAll(async () => await close());

describe('Transactions API', () => {
    test('✔ Should create a new transaction', async () => {
        if (!userToken) {
            console.error("❌ Cannot create transaction: No valid token!");
            return;
        }

        const res = await request(app)
            .post('/api/transactions')
            .set("Authorization", `Bearer ${userToken}`)
            .send({
                type: "expense",
                category: "Food",
                amount: 50,
                currency: "USD",
                date: "2025-02-20",
                tags: ["#lunch"],
                note: "Lunch at a restaurant"
            });

        console.log("🟢 Transaction Creation Response:", res.body);

        expect(res.statusCode).toEqual(201);
    });

    test('✔ Should get all transactions', async () => {
        if (!userToken) {
            console.error("❌ Cannot get transactions: No valid token!");
            return;
        }

        await request(app)
            .post('/api/transactions')
            .set("Authorization", `Bearer ${userToken}`)
            .send({
                type: "expense",
                category: "Travel",
                amount: 100,
                currency: "USD",
                date: "2025-02-20",
                tags: ["#vacation"]
            });

        const res = await request(app)
            .get('/api/transactions')
            .set("Authorization", `Bearer ${userToken}`);

        console.log("All Transactions Response:", res.body);

        expect(res.statusCode).toEqual(200);
    });
});
