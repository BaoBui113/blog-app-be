export interface ICommentRepository {
  findById(id: string);
  findByPostId(postId: string);
  createComment(userId: string, postId: string, content: string, parentId?: string);
  updateComment(id: string, content: string);
  deleteComment(id: string): Promise<boolean>;
}


