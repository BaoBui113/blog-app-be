import { Entity, ManyToOne } from "typeorm";
import { BaseEntity } from "./common";
import { Post } from "./post";
import { Tag } from "./tag";

@Entity("post_tags")
export class PostTag extends BaseEntity {
  @ManyToOne(() => Post, (post: Post) => post.postTags, { onDelete: "CASCADE" })
  post: Post;

  @ManyToOne(() => Tag, (tag: Tag) => tag.postTags, { onDelete: "CASCADE" })
  tag: Tag;
}
