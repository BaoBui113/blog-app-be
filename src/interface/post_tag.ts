import { IPost } from "./post";
import { ITag } from "./tag";

export interface IPostTag {
  postId: string;
  tagId: string;
}

export interface IPostTagRepository {
  create(postTag: IPostTag): Promise<IPostTag>;
  findAll(): Promise<IPostTag[]>;
  delete(postId: string, tagId: string): Promise<boolean>;
  findByPostId(postId: string): Promise<IPost | null>;
  findByTagId(tagId: string): Promise<ITag | null>;
  findByPostAndTagId(postId: string, tagId: string): Promise<IPostTag | null>;
}
