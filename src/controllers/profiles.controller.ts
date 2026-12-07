import type { Request, Response } from "express";
import { AppDataSource } from "../data-source.js";
import { Profile } from "../entities/Profile.js";
import { Account } from "../entities/Account.js";
import { In, Not } from "typeorm";
import { Relation, STATUS } from "../entities/Relation.js";

export class ProfileController {

    private relations = AppDataSource.getRepository(Relation)
    private profiles = AppDataSource.getRepository(Profile)
    private accounts = AppDataSource.getRepository(Account)

    get = async (req: Request, res: Response) => {
        res.status(200).json(
            await this.profiles.findOne({
                where: { account: { id: req.user!.id } },
                relations: { pictures: true, preference: true, relations: true }
            })
        )
    }

    getNew = async (req: Request, res: Response) => {
        const me = await this.profiles.findOne({
            where: { account: { id: req.user!.id } }
        })
        if (!me) return res.sendStatus(404)
        const relations = await this.relations.find({
            where: { tx: me.id! }
        })
        const excluded = relations.map(r => r.rx)
        const users = await this.profiles.find({
            relations: { pictures: true },
            where: {
                id: Not(In(excluded)),
                account: { id: Not(req.user!.id) },
            }
        })
        res.status(200).json(users)
    }

    getMatch = async (req: Request, res: Response) => {
        const me = await this.profiles.findOne({
            where: { account: { id: req.user!.id } }
        })
        if (!me) return res.sendStatus(404)
        const relations = await this.relations.find({
            where: { tx: me.id!, status: STATUS.MATCH },
            relations: { receiver: { pictures: true } }
        })
        res.status(200).json(relations.map(r => r.receiver))
    }

    create = async (req: Request, res: Response) => {
        const { firstname, lastname, birthdate } = req.body
        if (!firstname || !lastname || !birthdate) return res.sendStatus(400)

        const account = await this.accounts.findOne({ where: { id: req.user!.id } })
        if (!account) return res.sendStatus(404)

        const user = Object.assign(new Profile(), {
            firstname, lastname, birthdate
        })

        account.profile = user
        const result = await this.profiles.save(user)
        await this.accounts.save(account)
        res.status(201).json(result)
    }

    like = async (req: Request, res: Response) => {
        const { id } = req.params
        const { status } = req.body
        if (!status || (status != "Like" && status != "Dislike")) return res.sendStatus(400)
        const match = await this.relations.findOne({
            where: { rx: req.user!.id, tx: Number(id) }
        })
        const relation = Object.assign(new Relation(), {
            tx: req.user!.id,
            rx: Number(id),
            status: match ? STATUS.MATCH : status
        })
        res.status(200).json(await this.relations.save(relation))
    }
}