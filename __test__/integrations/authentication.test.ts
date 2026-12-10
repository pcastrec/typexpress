import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { app } from "../../src/app.js";
import { AppDataSource } from "../../src/data-source.js";
import { Account } from "../../src/entities/Account.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import type { TokenPayload } from "../../src/middlewares/authenticate.js";

describe('Authentication', () => {

    beforeEach(async () => {
        await AppDataSource.getRepository(Account)
            .query(`TRUNCATE account RESTART IDENTITY CASCADE;`);
    })

    describe('POST /register', () => {
        it('Doit retourner le status 201 (valide)', async () => {
            const response = await request(app)
                .post('/register')
                .send({
                    email: `castrec@test.com`,
                    password: 'password'
                })
            expect(response.status).toBe(201)
        })
        it('Doit retourner un status 400 (bad request)', async () => {
            const response = await request(app)
                .post('/register')
                .send()
            expect(response.status).toBe(400)
            expect(response.body).toEqual({ error: "Bad Request" })
        })
        it('Doit retourner un status 400 (validation failed)', async () => {
            const response = await request(app)
                .post('/register')
                .send({
                    email: "email-bidon",
                    password: "password"
                })
            expect(response.status).toBe(400)
            expect(response.body).toEqual({ error: "Validation Failed" })
        })
        it('Doit retourner un status 409 (conflict)', async () => {
            const account = Object.assign(new Account(), {
                email: "test@test.fr",
                password: await bcrypt.hash("password", 10)
            })
            await AppDataSource.getRepository(Account).save(account)
            const response = await request(app)
                .post('/register')
                .send({
                    email: "test@test.fr",
                    password: "password"
                })
            expect(response.status).toBe(409)
            expect(response.body).toEqual({ error: "Conflict" })
        })
    })
    describe('POST /login', async () => {
        const email = 'email@test.fr'
        const password = 'password'
        const account = Object.assign(new Account(), {
            email,
            password: await bcrypt.hash(password, 10)
        })
        it('Doit retourner un token valide', async () => {
            await AppDataSource.getRepository(Account).save(account)
            const response = await request(app)
                .post('/login')
                .send({ email, password })
            expect(response.status).toBe(200)
            const decoded = jwt.verify(response.body, process.env.JWT_SECRET!) as TokenPayload
            expect(decoded.id).toBe(1)
        })
        it('Doit retourner bad request', async () => {
            const response = await request(app)
                .post('/login')
                .send()
            expect(response.status).toBe(400)
            expect(response.body).toEqual({ error: "Bad Request" })
        })
        it('Doit retourner validation failed', async () => {
            const response = await request(app)
                .post('/login')
                .send({ email: 'email-bidon', password })
            expect(response.status).toBe(400)
            expect(response.body).toEqual({ error: "Validation Failed" })
        })
        it('Doit retourner not found', async () => {
            const response = await request(app)
                .post('/login')
                .send({ email: 'castrec@email.com', password })
            expect(response.status).toBe(404)
            expect(response.body).toEqual({ error: "Not Found" })
        })
        it('Doit retourner invalid credentials', async () => {
            await AppDataSource.getRepository(Account).save(account)
            const response = await request(app)
                .post('/login')
                .send({ email, password: 'wrong-password' })
            expect(response.status).toBe(498)
            expect(response.body).toEqual({ error: "Invalid Credentials" })
        })
    })
})