import 'dotenv/config'
import 'reflect-metadata'
import { AppDataSource } from "./data-source.js"
import { app } from './app.js'

AppDataSource.initialize().then(async () => {
    app.listen(3000)
}).catch(error => console.log(error))
