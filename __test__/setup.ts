import dotenv from 'dotenv'
import { Client } from 'pg'
import { afterAll, beforeAll } from 'vitest'
dotenv.config({ path: '.env.test', override: true, quiet: true })

const { AppDataSource } = await import('../src/data-source.js')

const databaseName = process.env.PG_DATABASE

const createDatabase = async () => {
    const client = new Client({
        host: process.env.PG_HOST,
        port: Number(process.env.PG_PORT),
        user: process.env.PG_USER,
        password: process.env.PG_PASSWORD,
        database: 'postgres'
    })
    await client.connect()
    try {
        const result = await client.query(
            'SELECT 1 FROM pg_database WHERE datname = $1', [databaseName]
        )
        if (result.rowCount === 0) {
            await client.query(`CREATE DATABASE ${databaseName}`)
        }
    } finally {
        await client.end()
    }
}

const dropDatabase = async () => {
    const client = new Client({
        host: process.env.PG_HOST,
        port: Number(process.env.PG_PORT),
        user: process.env.PG_USER,
        password: process.env.PG_PASSWORD,
        database: 'postgres'
    })
    await client.connect()
    try {
        await client.query(`DROP DATABASE IF EXISTS ${databaseName}`)
    } finally {
        await client.end()
    }
}

beforeAll(async () => {
    await createDatabase()
    if (!AppDataSource.isInitialized) {
        await AppDataSource.initialize()
    }
})

afterAll(async () => {
    if (AppDataSource.isInitialized) {
        // await dropDatabase()
        await AppDataSource.destroy()
    }
})