import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Profile } from "./Profile.js";

@Entity()
export class Picture {

    @PrimaryGeneratedColumn()
    id?: number

    @Column('text')
    url!: string

    @ManyToOne(() => Profile)
    @JoinColumn()
    profile!: Profile
}