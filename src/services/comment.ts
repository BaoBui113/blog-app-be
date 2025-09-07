import { CommentRepository } from "../repository/comment";

export class CommentService {
  constructor(private commentRepo: CommentRepository) {}

  async getCommentsByPost(postId: string) {
    return this.commentRepo.findByPostId(postId);
  }

  async createComment(
    userId: string,
    postId: string,
    content: string,
    parentId?: string
  ) {
    return this.commentRepo.createComment(userId, postId, content, parentId);
  }

  async updateComment(id: string, content: string) {
    return this.commentRepo.updateComment(id, content);
  }

  async deleteComment(id: string) {
    return this.commentRepo.deleteComment(id);
  }
}


