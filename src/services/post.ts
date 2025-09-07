import { CreatePostInput, UpdatePostInput } from "../dto/post";
import { PaginatedPosts, PostListParams } from "../interface/post";
import { PostRepository } from "../repository/post";

export class PostService {
  constructor(private postRepository: PostRepository) {}
  async getPostById(id: string) {
    const post = await this.postRepository.findById(id);
    if (!post) {
      throw new Error("POST_NOT_FOUND");
    }
    return post;
  }

  async getAllPosts(params: PostListParams): Promise<PaginatedPosts> {
    return await this.postRepository.findAll(params);
  }

  async createPost(data: CreatePostInput, authorId: string) {
    return await this.postRepository.create(data, authorId);
  }

  async updatePost(id: string, data: UpdatePostInput) {
    const post = await this.postRepository.findById(id);
    if (!post) {
      throw new Error("POST_NOT_FOUND");
    }
    const updatedPost = { ...post, ...data };
    return await this.postRepository.update(id, updatedPost);
  }

  async deletePost(id: string) {
    const post = await this.postRepository.findById(id);
    if (!post) {
      throw new Error("POST_NOT_FOUND");
    }
    return await this.postRepository.delete(id);
  }
}
