import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Profile } from "./Profile.js";

@Entity()
export class Preference {

    @PrimaryGeneratedColumn()
    id?: number

    @Column('integer')
    minAge!: number

    @Column('integer')
    maxAge!: number

    @Column('integer')
    distance!: number

    @OneToOne(() => Profile, p => p.preference, { onDelete: "CASCADE" })
    @JoinColumn()
    profile?: Profile
}