import type { Request, Response } from "express";
import { AppDataSource } from "../data-source.js";
import { User } from "../entities/User.js";

export class UserController {

    private repository = AppDataSource.getRepository(User)

    async getAll(req: Request, res: Response) {
        return this.repository.find()
    }

    async getOne(req: Request, res: Response) {
        const { id } = req.params
        const user = this.repository.findOne(
            { where: { id: Number(id) } }
        )
        if (!user) return res.sendStatus(404)
        res.status(200).json(user)
    }

    async create(req: Request, res: Response) {
        const { firstName, lastName, age } = req.body
        if (!firstName && !lastName && !age) return res.sendStatus(400)
        const user = Object.assign(new User(), {
            firstName, lastName, age
        })
        res.status(201).json(this.repository.save(user))
    }

    async remove(req: Request, res: Response) {
        const { id } = req.params
        const user = await this.repository.findOne({ where: { id: Number(id) } })
        if (!user) return res.sendStatus(404)
        await this.repository.remove(user)
        res.status(200).json({ message: `User ${id} has been removed` })
    }
}