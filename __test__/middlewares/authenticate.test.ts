import type { NextFunction } from "express";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { authMiddleware } from "../../src/middlewares/authenticate.js";
import jwt from 'jsonwebtoken'

describe('Authentication Middleware', () => {
    let req: any, res: any, next: NextFunction

    beforeEach(() => {
        process.env.JWT_SECRET = 'dev-essai-a-changer-en-prod'
        req = { headers: {} }
        res = {
            sendStatus: vi.fn().mockReturnThis(),
            status: vi.fn().mockReturnThis(),
            json: vi.fn().mockReturnThis()
        }
        next = vi.fn()
    })
    afterEach(() => {
        vi.clearAllMocks()
    })

    it('Doit refuser une requete sans token', () => {
        authMiddleware(req, res, next)

        expect(res.status).toHaveBeenCalledWith(401)
        expect(res.json).toHaveBeenCalledWith({ error: 'Token manquant' })
        expect(next).not.toHaveBeenCalled()
    })
    it('Doit refuser un token invalide', () => {
        req.headers.authorization = 'Bearer token-bidon'

        authMiddleware(req, res, next)

        expect(res.sendStatus).toHaveBeenCalledWith(498)
        expect(next).not.toHaveBeenCalled()
    })
    it('Doit refuser un token expiré', () => {
        const token = jwt.sign(
            { id: 42 }, process.env.JWT_SECRET!, { expiresIn: -1 }
        )
        req.headers.authorization = `Bearer ${token}`

        authMiddleware(req, res, next)

        expect(res.sendStatus).toHaveBeenCalledWith(498)
        expect(next).not.toHaveBeenCalled()
    })
    it('Doit refuser un token mal signé', () => {
        const token = jwt.sign(
            { id: 42 }, 'signature-bidon'
        )
        req.headers.authorization = `Bearer ${token}`

        authMiddleware(req, res, next)

        expect(res.sendStatus).toHaveBeenCalledWith(498)
        expect(next).not.toHaveBeenCalled()
    })
    it('Doit accepter un token valide', () => {
        const token = jwt.sign(
            { id: 42 }, process.env.JWT_SECRET!, { expiresIn: '1h' }
        )
        req.headers.authorization = `Bearer ${token}`

        authMiddleware(req, res, next)

        expect(next).toHaveBeenCalled()
    })
})