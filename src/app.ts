import express from 'express'
import { signRoutes } from './routers/sign.router.js'
import { authMiddleware } from './middlewares/authenticate.js'
import { profileRoutes } from './routers/profiles.router.js'
import { errMiddleware } from './middlewares/errors.js'

export const app = express()
app.use(express.json())

app.use('', signRoutes)
app.use('/users', [authMiddleware], profileRoutes)
app.use(errMiddleware)