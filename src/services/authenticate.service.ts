import { AppDataSource } from "../data-source.js";
import { Account } from "../entities/Account.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export class AuthenticateService {

    private repository = AppDataSource.getRepository(Account)

    signup = async (email: string, password: string) => {
        if (!email || !password) throw new Error()
        if (!email.match(EMAIL_REGEX)) throw new Error()
    }
}