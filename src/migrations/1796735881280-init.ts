import type { MigrationInterface, QueryRunner } from "typeorm";

export class Init1796735881280 implements MigrationInterface {
    name = 'Init1796735881280'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "account" ("id" SERIAL NOT NULL, "email" text NOT NULL, "password" text NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "profileId" integer, CONSTRAINT "UQ_4c8f96ccf523e9a3faefd5bdd4c" UNIQUE ("email"), CONSTRAINT "REL_ff102ecfd2f4b5a7edf239dd02" UNIQUE ("profileId"), CONSTRAINT "PK_54115ee388cdb6d86bb4bf5b2ea" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "picture" ("id" SERIAL NOT NULL, "url" text NOT NULL, "profileId" integer, CONSTRAINT "PK_31ccf37c74bae202e771c0c2a38" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "preference" ("id" SERIAL NOT NULL, "minAge" integer NOT NULL, "maxAge" integer NOT NULL, "distance" integer NOT NULL, "profileId" integer, CONSTRAINT "REL_f1441393cc1cf0bcb43894f1b8" UNIQUE ("profileId"), CONSTRAINT "PK_5c4cbf49a1e97dcbc695bf462a6" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."relation_status_enum" AS ENUM('Like', 'Dislike', 'Match', 'Unmatch')`);
        await queryRunner.query(`CREATE TABLE "relation" ("tx" integer NOT NULL, "rx" integer NOT NULL, "status" "public"."relation_status_enum" NOT NULL, CONSTRAINT "CHK_3af641900109c3905087690729" CHECK ("tx" <> "rx"), CONSTRAINT "PK_8ebea1b6096136a9a76bf8d5c1a" PRIMARY KEY ("tx", "rx"))`);
        await queryRunner.query(`CREATE TABLE "profile" ("id" SERIAL NOT NULL, "firstname" text NOT NULL, "lastname" text NOT NULL, "birthdate" date NOT NULL, "localisation" point, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_3dd8bfc97e4a77c70971591bdcb" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "account" ADD CONSTRAINT "FK_ff102ecfd2f4b5a7edf239dd025" FOREIGN KEY ("profileId") REFERENCES "profile"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "picture" ADD CONSTRAINT "FK_3335df05889c1fedf693e3021a3" FOREIGN KEY ("profileId") REFERENCES "profile"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "preference" ADD CONSTRAINT "FK_f1441393cc1cf0bcb43894f1b81" FOREIGN KEY ("profileId") REFERENCES "profile"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "relation" ADD CONSTRAINT "FK_a5eae5f8f3c770e4c804e971ed5" FOREIGN KEY ("tx") REFERENCES "profile"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "relation" ADD CONSTRAINT "FK_8588f88599b0a767a49545ea47a" FOREIGN KEY ("rx") REFERENCES "profile"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "relation" DROP CONSTRAINT "FK_8588f88599b0a767a49545ea47a"`);
        await queryRunner.query(`ALTER TABLE "relation" DROP CONSTRAINT "FK_a5eae5f8f3c770e4c804e971ed5"`);
        await queryRunner.query(`ALTER TABLE "preference" DROP CONSTRAINT "FK_f1441393cc1cf0bcb43894f1b81"`);
        await queryRunner.query(`ALTER TABLE "picture" DROP CONSTRAINT "FK_3335df05889c1fedf693e3021a3"`);
        await queryRunner.query(`ALTER TABLE "account" DROP CONSTRAINT "FK_ff102ecfd2f4b5a7edf239dd025"`);
        await queryRunner.query(`DROP TABLE "profile"`);
        await queryRunner.query(`DROP TABLE "relation"`);
        await queryRunner.query(`DROP TYPE "public"."relation_status_enum"`);
        await queryRunner.query(`DROP TABLE "preference"`);
        await queryRunner.query(`DROP TABLE "picture"`);
        await queryRunner.query(`DROP TABLE "account"`);
    }

}
