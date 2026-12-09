import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthController } from "../../src/controllers/authenticate.controller.js";
import type { TokenPayload } from "../../src/middlewares/authenticate.js";
import jwt from 'jsonwebtoken'

const repositoryMock = {
    save: vi.fn(),
    findOne: vi.fn()
}

vi.mock('../../src/data-source.ts', () => ({
    AppDataSource: {
        getRepository: () => repositoryMock
    }
}))

describe('authenticate controller', () => {

    let controller: AuthController
    let req: any, res: any

    beforeEach(() => {
        vi.clearAllMocks()
        controller = new AuthController()

        req = { body: {} }
        res = {
            sendStatus: vi.fn().mockReturnThis(),
            status: vi.fn().mockReturnThis(),
            json: vi.fn().mockReturnThis()
        }
    })

    describe('signup', () => {
        it('Doit etre refuser si no email, no password', async () => {
            await controller.signup(req, res)
            expect(res.sendStatus).toHaveBeenCalledWith(400)
            expect(repositoryMock.save).not.toHaveBeenCalled()
        })

        it('Doit refuser un email invalide', async () => {
            req.body = {
                email: 'invalid-email',
                password: 'password'
            }
            await controller.signup(req, res)

            expect(res.sendStatus).toHaveBeenCalledWith(400)
            expect(repositoryMock.save).not.toHaveBeenCalled()
        })

        it('Doit enregistrer un utilisateur valide', async () => {
            req.body = {
                email: 'p.castrec@aol.com',
                password: ':ok_hand:'
            }

            repositoryMock.save.mockImplementation(async (account) => {
                return Object.assign(account, { id: 1 })
            })

            await controller.signup(req, res)

            expect(repositoryMock.save).toHaveBeenCalledWith({
                id: 1, ...req.body
            })
            expect(res.status).toHaveBeenCalledWith(201)
        })

        it('Doit refuser un mail deja existant', async () => {
            req.body = {
                email: 'p.castrec@aol.com',
                password: ':ok_hand:'
            }

            repositoryMock.findOne.mockResolvedValue({
                id: 1,
                email: 'p.castrec@aol.com'
            })

            await controller.signup(req, res)

            expect(repositoryMock.findOne).toHaveBeenCalledOnce()
            expect(repositoryMock.save).not.toHaveBeenCalled()
            expect(res.sendStatus).toHaveBeenCalledWith(409)
        })
    })

    describe('signin', () => {
        it('Doit refuser si no email, no password', async () => {
            await controller.signin(req, res)
            expect(res.sendStatus).toHaveBeenCalledWith(400)
            expect(repositoryMock.findOne).not.toHaveBeenCalled()
        })
        it('Doit refuser un email invalide', async () => {
            req.body = {
                email: 'invalid-email',
                password: 'password'
            }
            await controller.signin(req, res)

            expect(res.sendStatus).toHaveBeenCalledWith(400)
            expect(repositoryMock.save).not.toHaveBeenCalled()
        })
        it('Doit refuser un utilisateur non existant', async () => {
            req.body = {
                email: 'castrec@email.com',
                password: 'password-bidon'
            }
            repositoryMock.findOne.mockResolvedValue(null)

            await controller.signin(req, res)

            expect(repositoryMock.findOne).toHaveBeenCalledOnce()
            expect(res.sendStatus).toHaveBeenCalledWith(404)
        })
        it('Doit accepter un utilisateur valide', async () => {
            req.body = {
                email: 'p.castrec@aol.com',
                password: 'password'
            }
            process.env.JWT_SECRET = 'dev-essai-a-changer-en-prod'
            repositoryMock.findOne.mockResolvedValue({
                id: 1,
                email: 'p.castrec@aol.com',
                password: 'password'
            })
            await controller.signin(req, res)
            const token = res.json.mock.calls[0][0]
            const decoded = jwt.verify(token, process.env.JWT_SECRET) as TokenPayload
            expect(decoded.id).toBe(1)
            expect(res.status).toHaveBeenCalledWith(200)
        })
    })
})