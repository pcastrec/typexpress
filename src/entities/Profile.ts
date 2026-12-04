import { Entity, PrimaryGeneratedColumn, Column, OneToOne, CreateDateColumn, UpdateDateColumn, JoinColumn, type Point, OneToMany } from "typeorm"
import { Account } from "./Account.js"
import { Picture } from "./Picture.js"
import { Preference } from "./Preference.js"
import { Relation } from "./Relation.js"

@Entity()
export class Profile {

    @PrimaryGeneratedColumn()
    id?: number

    @Column("text")
    firstname?: string

    @Column("text")
    lastname?: string

    @Column("date")
    birthdate?: Date

    @Column('point', { nullable: true })
    localisation?: Point

    @OneToOne(() => Account, a => a.profile, { onDelete: 'CASCADE' })
    account!: Account

    @OneToOne(() => Preference, p => p.profile, { onDelete: "CASCADE" })
    preference?: Preference

    @OneToMany(() => Picture, p => p.profile, { onDelete: "CASCADE" })
    pictures?: Picture[]

    @OneToMany(() => Relation, r => r.sender, { onDelete: "CASCADE" })
    relations?: Relation[]

    @CreateDateColumn()
    createdAt!: Date

    @UpdateDateColumn()
    updatedAt!: Date
}
