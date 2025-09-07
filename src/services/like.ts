import { LikeRepository } from "../repository/like";

export class LikeService {  

  constructor(private likeRepo: LikeRepository) {
 
  }

  async likeAndUnlike(userId: string, postId: string) {
    try {
      return await this.likeRepo.likeAndUnlike(userId, postId);
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async countLikePost(postId: string): Promise<number> {
    return await this.likeRepo.countLikePost(postId);
  }
}
