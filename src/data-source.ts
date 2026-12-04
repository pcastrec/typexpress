import "reflect-metadata"
import { DataSource } from "typeorm"
import { Profile } from "./entities/Profile.js"
import { Account } from "./entities/Account.js"
import { Picture } from "./entities/Picture.js"
import { Preference } from "./entities/Preference.js"
import { Relation } from "./entities/Relation.js"

export const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.PG_HOST!,
    port: Number(process.env.PG_PORT!),
    username: process.env.PG_USER!,
    password: process.env.PG_PASSWORD!,
    database: process.env.PG_DATABASE!,
    synchronize: true,
    logging: false,
    entities: [Account, Profile, Picture, Preference, Relation],
    migrations: [],
    subscribers: [],
})
