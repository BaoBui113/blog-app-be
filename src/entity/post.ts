import { Column, Entity, ManyToOne, OneToMany } from "typeorm";
import { PostStatus } from "../interface/post";
import { BaseEntity } from "./common";

import { Bookmark } from "./bookmark";
import { Comment } from "./comment";
import { Like } from "./like";
import { PostTag } from "./postTag";
import { User } from "./user";

@Entity("posts")
export class Post extends BaseEntity {
  @Column()
  title: string;

  @Column()
  content: string;

  @Column({
    type: "enum",
    enum: PostStatus,
    default: PostStatus.ACTIVE,
  })
  status: PostStatus;

  @ManyToOne(() => User, (user) => user.posts)
  author: User;
  @OneToMany(() => PostTag, (postTag: PostTag) => postTag.post)
  postTags: PostTag[];
  @OneToMany(() => Comment, (comment) => comment.post)
  comments: Comment[];
  @OneToMany(() => Like, (like) => like.post)
  likes: Like[];
  @OneToMany(() => Bookmark, (bookmark) => bookmark.post)
  bookmarks: Bookmark[];
}
