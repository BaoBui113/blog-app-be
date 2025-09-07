import { Entity, ManyToOne } from "typeorm";
import { BaseEntity } from "./common";
import { Post } from "./post";
import { User } from "./user";
@Entity("likes")
export class Like extends BaseEntity {
  @ManyToOne(() => User, (user) => user.likes, { onDelete: "CASCADE" })
  user: User;

  @ManyToOne(() => Post, (post) => post.likes, { onDelete: "CASCADE" })
  post: Post;
}
