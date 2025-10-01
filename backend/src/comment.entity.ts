import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from "typeorm"

@Entity()
export class Comment {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column()
  postId: string

  @Column()
  userName: string

  @Column("text")
  body: string

  @CreateDateColumn()
  createdAt: Date
}
