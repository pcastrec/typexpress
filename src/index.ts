import 'dotenv/config'
import 'reflect-metadata'
import express from 'express'
import { AppDataSource } from "./data-source.js"
import { profileRoutes } from './routers/profiles.router.js'
import { signRoutes } from './routers/sign.router.js'
import { authMiddleware } from './middlewares/authenticate.js'
import { errMiddleware } from './middlewares/errors.js'

AppDataSource.initialize().then(async () => {

    const app = express()
    app.use(express.json())

    app.use('', signRoutes)
    app.use('/users', [authMiddleware], profileRoutes)
    app.use(errMiddleware)

    app.listen(3000)

}).catch(error => console.log(error))
