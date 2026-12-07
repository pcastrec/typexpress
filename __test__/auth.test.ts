import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthController } from "../src/controllers/auth.controller.js";

const repositoryMock = {
    save: vi.fn(),
    findOne: vi.fn()
}

vi.mock('../src/data-source.ts', () => ({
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

            repositoryMock.save.mockImplementation(async (account) => ({
                ...account,
                id: 1
            }))

            await controller.signup(req, res)

            expect(repositoryMock.save).toHaveBeenCalledOnce()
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
        
    })
})