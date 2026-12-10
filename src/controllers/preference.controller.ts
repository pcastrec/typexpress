import type { Request, Response } from "express";
import { PreferenceService } from "../services/preference.service.js";

export class PreferenceController {

    private _service = new PreferenceService()

    create = async (req: Request, res: Response) => {
        const { minAge, maxAge, distance } = req.body ?? {}
        const result = await this._service.create(req.user?.id!, { minAge, maxAge, distance })
        res.status(201).json(result)
    }

    update = async (req: Request, res: Response) => {
        const { minAge, maxAge, distance } = req.body ?? {}
        const result = await this._service.update(req.user?.id!, { minAge, maxAge, distance })
        res.status(200).json(result)
    }
}