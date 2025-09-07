export interface ILikeRepository {
  likeAndUnlike(userId: string, postId: string);

  countLikePost(postId: string): Promise<number>;
}
