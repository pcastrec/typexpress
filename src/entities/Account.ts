import { IsEmail } from "class-validator";
import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, Unique, UpdateDateColumn } from "typeorm";
import { Profile } from "./Profile.js";

@Entity()
export class Account {

    @PrimaryGeneratedColumn()
    id?: number

    @Column('text', { unique: true })
    @IsEmail()
    email!: string

    @Column('text', { select: false })
    password!: string

    @OneToOne(() => Profile, p => p.account, { onDelete: 'CASCADE' })
    @JoinColumn()
    profile!: Profile

    @CreateDateColumn()
    createdAt!: Date
}