import { CreatePostInput, UpdatePostInput } from "../dto/post";

export enum PostStatus {
  DRAFT = "draft",
  PUBLISHED = "published",
  ACTIVE = "active",
}
export interface IPost {
  id: string;
  title: string;
  content: string;
  status: PostStatus;
  author: { id: string; name: string; email: string };
  likesCount?: number;
}

export interface IPostRepository {
  findById(id: string): Promise<IPost | null>;
  findAll(params?: PostListParams): Promise<PaginatedPosts>;
  create(post: CreatePostInput, authorId: string): Promise<IPost>;
  update(id: string, post: UpdatePostInput): Promise<IPost | null>;
  delete(id: string): Promise<boolean>;
}

export interface PostListParams {
  page?: number;
  limit?: number;
  search?: string; 
}

export interface PaginatedPosts {
  data: IPost[];
  page: number;
  limit: number;
  total: number;
}
