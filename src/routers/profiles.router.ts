import { Router } from "express";
import { ProfileController } from "../controllers/profiles.controller.js";
import { PrefController } from "../controllers/preference.controller.js";

export const profileRoutes = Router()
const profileCtrl = new ProfileController()
const preferenceCtrl = new PrefController()

profileRoutes.get('', profileCtrl.getAll)
profileRoutes.post('/:id', profileCtrl.like)
profileRoutes.get('/me', profileCtrl.get)
profileRoutes.post('', profileCtrl.create)

profileRoutes.post('/preference', preferenceCtrl.create)
profileRoutes.patch('/preference', preferenceCtrl.update)
