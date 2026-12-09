import { AppDataSource } from "../data-source.js"
import { Preference } from "../entities/Preference.js"
import { Profile } from "../entities/Profile.js"
import { BadRequestError, NotFoundError } from "../middlewares/errors.js"

interface PreferenceDAO {
    minAge: number
    maxAge: number
    distance: number
}

export class PreferenceService {
    private preferences = AppDataSource.getRepository(Preference)
    private profiles = AppDataSource.getRepository(Profile)

    create = async (id: number, p: PreferenceDAO) => {
        if (!p.minAge || !p.maxAge || !p.distance) throw new BadRequestError()
        const user = await this.profiles.findOne({
            where: { account: { id } },
            relations: { preference: true }
        })
        if (!user) throw new NotFoundError()

        const preference = Object.assign(new Preference(), { ...p })

        if (user.preference) throw new BadRequestError()
        user.preference = preference
        const result = await this.preferences.save(preference)
        await this.profiles.save(user)
        return result
    }

    update = async (id: number, p: PreferenceDAO) => {
        if (!p.minAge || !p.maxAge || !p.distance) throw new BadRequestError()

        const user = await this.profiles.findOne({
            where: { account: { id } },
            relations: { preference: true }
        })
        if (!user) throw new NotFoundError()
        if (!user.preference) throw new NotFoundError()

        const preference = Object.assign(user.preference, { ...p })
        return await this.preferences.save(preference)
    }
}