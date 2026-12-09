import request from "supertest";
import { describe, expect, it } from "vitest";
import { app } from "../../src/app.js";
import { randomUUID } from "node:crypto";

describe('Authentication', () => {
    describe('POST /register', () => {
        it('Doit retourner qqchose', async () => {
            const response = await request(app)
            .post('/register')
            .send({
                email: `${randomUUID()}@test.com`,
                password: 'password'
            })
            expect(response.status).toBe(201)
        })
    })
})