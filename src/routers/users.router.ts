import { Router } from "express";
import { UserController } from "../controllers/users.controllers.js";

export const userRoutes = Router()
const controller = new UserController()

userRoutes.get('', controller.getAll)
userRoutes.get(':id', controller.getOne)
userRoutes.post('', controller.create)
userRoutes.delete(':id', controller.remove)