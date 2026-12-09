import { Router } from "express";
import { ProfileController } from "../controllers/profiles.controller.js";
import { PreferenceController } from "../controllers/preference.controller.js";

export const profileRoutes = Router()
const profileCtrl = new ProfileController()
const preferenceCtrl = new PreferenceController()

profileRoutes.post('', profileCtrl.create)
profileRoutes.get('', profileCtrl.getNew)
profileRoutes.get('/me', profileCtrl.get)
profileRoutes.get('/match', profileCtrl.getMatch)

profileRoutes.post('/:id/relations', profileCtrl.swipe)
profileRoutes.delete('/:id/relations', profileCtrl.unmatch)

profileRoutes.post('/preference', preferenceCtrl.create)
profileRoutes.patch('/preference', preferenceCtrl.update)
