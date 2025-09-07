import { Column, Entity, OneToMany } from "typeorm";
import { BaseEntity } from "../entity/common";
import { PostTag } from "./postTag";

@Entity("tags")
export class Tag extends BaseEntity {
  @Column()
  name: string;
  @OneToMany(() => PostTag, (postTag: PostTag) => postTag.tag)
  postTags: PostTag[];
}
