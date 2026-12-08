import type { Request, Response } from "express";
import { Preference } from "../entities/Preference.js";
import { AppDataSource } from "../data-source.js";
import { Profile } from "../entities/Profile.js";

export class PrefController {

    private preferences = AppDataSource.getRepository(Preference)
    private profiles = AppDataSource.getRepository(Profile)

    create = async (req: Request, res: Response) => {
        const { minAge, maxAge, distance } = req.body
        if (!minAge || !maxAge || !distance) return res.sendStatus(400)

        const user = await this.profiles.findOne({
            where: { account: { id: req.user!.id } },
            relations: { preference: true }
        })
        if (!user) return res.sendStatus(404)

        const preference = Object.assign(new Preference(), {
            minAge, maxAge, distance
        })

        if (user.preference) return res.sendStatus(400)
        user.preference = preference
        const result = await this.preferences.save(preference)
        await this.profiles.save(user)
        res.status(201).json(result)
    }

    update = async (req: Request, res: Response) => {
        const { minAge, maxAge, distance } = req.body
        if (!minAge || !maxAge || !distance) return res.sendStatus(400)

        const user = await this.profiles.findOne({
            where: { account: { id: req.user!.id } },
            relations: { preference: true }
        })
        if (!user) return res.sendStatus(404)
        if (!user.preference) return res.sendStatus(404)

        const preference = Object.assign(user.preference, {
            minAge, maxAge, distance
        })
        res.status(200).json(await this.preferences.save(preference))
    }
}