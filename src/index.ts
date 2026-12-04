import 'dotenv/config'
import 'reflect-metadata'
import { AppDataSource } from "./data-source.js"
import express from 'express'
import { userRoutes } from './routers/users.router.js'

AppDataSource.initialize().then(async () => {

    const app = express()
    app.use(express.json())

    app.use('/users', userRoutes)

    app.listen(300)

}).catch(error => console.log(error))
