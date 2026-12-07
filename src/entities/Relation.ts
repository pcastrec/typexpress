import { Check, Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from "typeorm";
import { Profile } from "./Profile.js";

export enum STATUS { LIKE = 'Like', DISLIKE = 'Dislike', MATCH = 'Match', UNMATCH = 'Unmatch' }

@Entity()
@Check('"tx" <> "rx"')
export class Relation {

    @PrimaryColumn('integer')
    tx!: number

    @PrimaryColumn('integer')
    rx!: number

    @ManyToOne(() => Profile, { onDelete: "CASCADE" })
    @JoinColumn({ name: 'tx' })
    sender!: Profile

    @ManyToOne(() => Profile, { onDelete: "CASCADE" })
    @JoinColumn({ name: 'rx' })
    receiver!: Profile

    @Column({ type: 'enum', enum: STATUS })
    status?: STATUS
}