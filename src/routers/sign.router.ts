import { Router } from "express";
import { AuthController } from "../controllers/authenticate.controller.js";

export const signRoutes = Router()
const authController = new AuthController()

signRoutes.post('/register', authController.signup)
signRoutes.post('/login', authController.signin)