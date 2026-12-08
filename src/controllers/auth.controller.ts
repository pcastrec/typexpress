import type { Request, Response } from "express";
import { AppDataSource } from "../data-source.js";
import { Account } from "../entities/Account.js";
import jwt from 'jsonwebtoken'
import type { TokenPayload } from "../middlewares/authenticate.js";
import { validate } from "class-validator";

export class AuthController {

    private repository = AppDataSource.getRepository(Account)

    signup = async (req: Request, res: Response) => {
        const { email, password } = req.body
        if (!email || !password) return res.sendStatus(400)
        if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/)) return res.sendStatus(400)
        const exists = await this.repository.findOne({ where: { email } })
        if (exists) return res.sendStatus(409)
        // On hash le password ici
        const account = Object.assign(new Account(), { email, password })
        const errors = await validate(account)
        console.log(errors)
        if (errors.length > 0) return res.status(400).json(errors)
        const result = await this.repository.save(account)
        res.status(201).json(result)
    }

    signin = async (req: Request, res: Response) => {
        const { email, password } = req.body
        if (!email || !password) return res.sendStatus(400)
        if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/)) return res.sendStatus(400)
        const account = await this.repository.findOne({ where: { email } })
        if (!account) return res.sendStatus(404)
        // VERIFY hash(password) = account.password
        const token = jwt.sign(
            { id: account.id } as TokenPayload,
            process.env.JWT_SECRET!,
            { expiresIn: '3d' }
        )
        res.status(200).json(token)
    }
}