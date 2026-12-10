import dotenv from 'dotenv'
import { afterAll, beforeAll } from 'vitest'
import { AppDataSource } from '../src/data-source.js'
dotenv.config({ path: '.env.test', override: true, quiet: true })

beforeAll(async () => {
    if (!AppDataSource.isInitialized) {
        await AppDataSource.initialize()
    }
})

afterAll(async () => {
    if (AppDataSource.isInitialized) {
        await AppDataSource.destroy()
    }
})