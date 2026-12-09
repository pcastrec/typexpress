import { beforeEach, describe, expect, it, vi } from "vitest";
import { PreferenceController } from "../../src/controllers/preference.controller.js";
import { BadRequestError, NotFoundError } from "../../src/middlewares/errors.js";

const { preferenceMock, profileMock } = vi.hoisted(() => ({
    preferenceMock: {
        save: vi.fn()
    },
    profileMock: {
        findOne: vi.fn(),
        save: vi.fn()
    }
}))

vi.mock('../../src/data-source.ts', () => ({
    AppDataSource: {
        getRepository: vi.fn((entity: { name: string }) => {
            if (entity.name === 'Preference') return preferenceMock
            if (entity.name === 'Profile') return profileMock
            throw new Error('Wrong repository: ' + entity.name)
        })
    }
}))

describe('Preference Controller', () => {
    let req: any, res: any, controller: PreferenceController

    beforeEach(() => {
        vi.clearAllMocks()
        controller = new PreferenceController()
        req = {
            body: {},
            params: {},
            user: { id: 1 }
        }
        res = {
            sendStatus: vi.fn().mockReturnThis(),
            status: vi.fn().mockReturnThis(),
            json: vi.fn().mockReturnThis()
        }
    })

    describe('create', () => {
        it('Doit refuser un champ manquant', async () => {
            await expect(controller.create(req, res)).rejects.toBeInstanceOf(BadRequestError)
            expect(profileMock.findOne).not.toHaveBeenCalled()
        })
        it('Doit refuser des preferences deja existante', async () => {
            req.body = {
                minAge: 20, maxAge: 40, distance: 60
            }
            profileMock.findOne.mockResolvedValue({
                id: 1,
                preference: { id: 10 }
            })

            await expect(controller.create(req, res)).rejects.toBeInstanceOf(BadRequestError)
            expect(preferenceMock.save).not.toHaveBeenCalled()
        })
        it('Doit refuser un profile non existant', async () => {
            req.body = {
                minAge: 20, maxAge: 40, distance: 60
            }
            profileMock.findOne.mockResolvedValue(null) 

            await expect(controller.create(req, res)).rejects.toBeInstanceOf(NotFoundError)
            expect(preferenceMock.save).not.toHaveBeenCalled()
        })
        it('Doit accepter de nouvelle preference', async () => {
            req.body = {
                minAge: 20, maxAge: 40, distance: 60
            }
            profileMock.findOne.mockResolvedValue({
                id: 1,
                preference: null
            })
            preferenceMock.save.mockImplementation(async preference => {
                return Object.assign(preference, { id: 1 })
            })

            await controller.create(req, res)

            expect(preferenceMock.save).toHaveBeenCalledOnce()
            expect(profileMock.save).toHaveBeenCalledWith({
                id: 1,
                preference: { id: 1, ...req.body }
            })
            expect(res.status).toHaveBeenCalledWith(201)
        })
    })

    describe('update', () => {
        it('Doit refuser un champ manquant', async () => { 
            await expect(controller.update(req, res)).rejects.toBeInstanceOf(BadRequestError)
            expect(profileMock.findOne).not.toHaveBeenCalled()
        })
        it('Doit refuser un profile non existant', async () => {
            req.body = {
                minAge: 20, maxAge: 40, distance: 60
            }
            profileMock.findOne.mockResolvedValue(null)

            await expect(controller.update(req, res)).rejects.toBeInstanceOf(NotFoundError)
            expect(preferenceMock.save).not.toHaveBeenCalled()
        })
        it('Doit accepter la mise a jours', async () => {
            req.body = {
                minAge: 20, maxAge: 40, distance: 60
            }
            profileMock.findOne.mockResolvedValue({
                id: 1,
                preference: {
                    id: 10,
                    minAge: 18,
                    maxAge: 25,
                    distance: 30
                }
            })
            preferenceMock.save.mockImplementation(async preference => preference)
            await controller.update(req, res)

            expect(res.status).toHaveBeenCalledWith(200)
            expect(preferenceMock.save).toHaveBeenCalledWith({
                id: 10, ...req.body
            })
        })
    })
})