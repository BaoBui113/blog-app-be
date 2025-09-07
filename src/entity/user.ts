import { Column, Entity, OneToMany } from "typeorm";
import { UserRole } from "../interface/user";
import { Bookmark } from "./bookmark";
import { Comment } from "./comment";
import { BaseEntity } from "./common";
import { Like } from "./like";
import { Post } from "./post";

@Entity("users")
export class User extends BaseEntity {
  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({
    default: UserRole.USER,
    enum: UserRole,
  })
  role: UserRole;

  @Column({ nullable: true })
  avatar: string;

  @Column({ nullable: true })
  bio: string;

  @OneToMany(() => Post, (post) => post.author)
  posts: Post[];

  @OneToMany(() => Comment, (comment) => comment.user)
  comments: Comment[];

  @OneToMany(() => Like, (like) => like.user)
  likes: Like[];

  @OneToMany(() => Bookmark, (bookmark) => bookmark.user)
  bookmarks: Bookmark[];
}
