import { AuthenticateService } from "../services/authenticate.service.js";
import type { Request, Response } from "express";

export class AuthController {

    private _service = new AuthenticateService()

    signup = async (req: Request, res: Response) => {
        const { email, password } = req.body ?? {}
        const result = await this._service.signup(email, password)
        res.status(201).json(result)
    }

    signin = async (req: Request, res: Response) => {
        const { email, password } = req.body ?? {}
        const token = await this._service.signin(email, password)
        res.status(200).json(token)
    }
}