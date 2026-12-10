# Awesome Project Build with TypeORM

## Initialize

1. Executer un container node: `docker run --rm -it -w /app -v $(pwd):/app -u 1000:1000 -p 3000:3000 node:slim bash`
2. Initialiser les fichiers et dependances:
```bash
npx typeorm init --name <MyProject> --database <postgres> --express
# OU
npm init -y
npm i express typeorm dotenv pg jsonwebtoken
npm i -D vitest supertest typescript tsx @types/node @types/express @types/jsonwebtoken @types/supertest # dev dependencies
```
3. Edition des scripts dans [`package.json`](package.json):
```json
"scripts": {
    "start": "tsx watch src/index.ts",
    "typeorm": "tsx ./node_modules/typeorm/cli.js",
    
    "test": "vitest run",
    "test:watch": "vitest",
    "test:coverage": "vitest run --coverage"
}
```
4. Creer dans le dossier src [`index.ts`](src/index.ts) avec le strict minimum:
```ts
import express from 'express'
const app = express()
app.listen(3000)
```
5. Creation du fichier [`.env`](.env) à compléter
```
PORT=
PG_PORT=
PG_HOST=
PG_USER=
PG_DATABASE=
PG_PASSWORD=
JWT_SECRET=
```
5. Containeuriser notre application avec docker-compose:
```yml
services:
  application:
    image: node:slim
    working_dir: /app
    user: 1000:1000
    ports:
      - 3000:3000
    volumes:
      - .:/app
    command: "npm start"
    depends_on:
      database:
        condition: service_healthy

  database:
    image: postgres:alpine
    environment:
      POSTGRES_PASSWORD: ${PG_PASSWORD}
      POSTGRES_DB: ${PG_DATABASE}
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${PG_USER} -d ${PG_DATABASE}"]
      interval: 3s
      timeout: 5s
      retries: 5
```
## Steps to run this project:

1. Executer un container node: `docker run --rm -it -w /app -v $(pwd):/app -u 1000:1000 -p 3000:3000 node:slim bash`
2. Run `npm i`
3. Setup database settings inside [`.env`](.env) file
4. Quitter le container node `exit`
3. Run `docker compose up` command

## Gestions des migrations

1. Dans [`package.json`](package.json) editer les scripts :
```json
"typeorm": "tsx ./node_modules/typeorm/cli.js",
```

2. Dans le fichier [`data-source.ts`](src/data-source.ts) editer
```ts
import 'dotenv/config'

synchronize: true => false
...
migrations: [] => ['src/migrations']
```

3. Generation des tables: `npm run typeorm -- migration:generate -d src/data-source.ts src/migrations` ne gèrent pas les données.

4. Creation de notre fichier de migrations pour les données: `npm run typeorm -- migration:create src/migrations/<name>`
```ts
import type { MigrationInterface, QueryRunner } from "typeorm";

export class Data1796735993660 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        // Ajouter les données
        await queryRunner.query(<INSERT SQL>)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        // Retirer les données
        await queryRunner.query(<DELETE SQL>)
        /**
         * Exemple :
         * `TRUNCATE TABLE profile RESTART IDENTITY CASCADE;`
        **/ 
    }

}
```
5. Executer les migrations non appliquées `npm run typeorm -- migration:run -d src/data-source.ts`
6. Pour annuler la derniere migration `npm run typeorm -- migration:revert -d src/data-source.ts`
7. Dans [`data-source.ts`](src/data-source.ts) la propriété `migrationsRun: true` permet au lancement de l'application d'éxecuter automatiquement les migrations contrairement a `false`

## Gestions des requetes

- req.params :
  * Contient les valeurs des paramètres de route nommés définis dans le chemin de l'URL (ex: /users/:id).
  * Ces valeurs sont automatiquement parsées par Express sans middleware supplémentaire.
- req.query :
  * Contient les paires clé-valeur de la chaîne de requête (query string) située après le point d'interrogation dans l'URL (ex: ?page=1).
  * Cette propriété est également parsée automatiquement. ⁠
- req.body :
  * Contient les données soumises dans le corps de la requête (généralement via POST, PATCH ou PUT).
  * Par défaut, cette propriété est undefined;
  * Il est obligatoire d'utiliser un middleware de parseur comme express.json() ou express.urlencoded() pour la remplir.

## Gestions des tests

### Unitaires

1. Installation de `vitest` et `vitest/coverage`.
```bash
npm i -D vitest @vitest/coverage-v8
```
2. Creation du dossier [`tests`](__test__) à la racine.
3. Creation d'un fichier avec `Mocks` pour simuler un appel a la base de donnée.
```ts
// On simule le repository de notre ORM
const repositoryMock = {
    save: vi.fn(),
    findOne: vi.fn()
}

vi.mock('../../src/data-source.ts', () => ({
    AppDataSource: {
        getRepository: () => repositoryMock
    }
}))
```
4. Ecrire les tests, exemple [`test/auth.test.ts](__test__/controllers/auth.test.ts).

### Integrations

1. Ajouter `supertest` avec la commande: `npm i -D supertest @types/supertest`.
2. Creation [`vitest.config.ts`](vitest.config.ts)
```ts
import { defineConfig } from 'vitest/config'

export default defineConfig({
    test: {
        environment: 'node',
        include: ['__test__/**/*.test.ts'],
        // Executer avant le pool de test
        globalSetup: ['__test__/global.ts'],
        // Executer pour chaque fichier test
        setupFiles: ['__test__/setup.ts']
    }
})
```
3. Le fichier global [`global`](__test__/setupGlobal.ts), utiliser pour creer la base de donnée <test>.
- ⚠️ `npm run test:watch` l'execute qu'une seule fois.
4. Le fichier [`setup`](__test__/setup.ts) pour initialiser la connection et la detruire.
5. Notre test [`authentication`](__test__/integrations/authentication.test.ts):
```ts
import request from "supertest";
// Bien penser a séparer l'application de l'index
import { app } from "../../src/app.js";

describe('Authentication', () => {
    describe('POST /register', () => {
        it('Doit retourner le status 201', async () => {
            const response = await request(app)
            // Methode HTTP avec le endpoint
            .post('/register')
            // Le body
            .send({
                email: `${randomUUID()}@test.com`,
                password: 'password'
            })
            expect(response.status).toBe(201)
        })
    })
})
```