import { BadRequestError, ConflictError, CredentialsError, NotFoundError, ValidationError } from "../middlewares/errors.js";
import type { TokenPayload } from "../middlewares/authenticate.js";
import { AppDataSource } from "../data-source.js";
import { Account } from "../entities/Account.js";
import { validate } from "class-validator";
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export class AuthenticateService {

    private repository = AppDataSource.getRepository(Account)

    signup = async (email: string, password: string) => {
        if (!email || !password) throw new BadRequestError()
        if (!email.match(EMAIL_REGEX)) throw new ValidationError()
        const exists = await this.repository.findOne({ where: { email } })
        if (exists) throw new ConflictError()
        const hashPassword = await bcrypt.hash(password, 10)
        const account = Object.assign(new Account(), { email, password: hashPassword })
        const errors = await validate(account)
        if (errors.length > 0) throw new ValidationError()
        return await this.repository.save(account)
    }

    signin = async (email: string, password: string) => {
        if (!email || !password) throw new BadRequestError()
        if (!email.match(EMAIL_REGEX)) throw new ValidationError()
        const account = await this.repository.findOne({ where: { email } })
        if (!account) throw new NotFoundError()
        if (!await bcrypt.compare(password, account.password)) throw new CredentialsError()
        return jwt.sign(
            { id: account.id } as TokenPayload,
            process.env.JWT_SECRET!,
            { expiresIn: '3d' }
        )
    }
}