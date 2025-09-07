import { Entity, ManyToOne } from "typeorm";
import { BaseEntity } from "./common";
import { Post } from "./post";
import { User } from "./user";
@Entity("bookmarks")
export class Bookmark extends BaseEntity {
  @ManyToOne(() => User, (user) => user.bookmarks)
  user: User;
  @ManyToOne(() => Post, (post) => post.bookmarks)
  post: Post;
}
