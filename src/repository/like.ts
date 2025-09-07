import { Repository } from "typeorm";
import { AppDataSource } from "../config/data-source";
import { Like } from "../entity/like";
import { ILikeRepository } from "../interface/like";
import { IPost } from "../interface/post";
import { IUser } from "../interface/user";

export class LikeRepository implements ILikeRepository {
  private repo: Repository<Like>;
  constructor() {
    this.repo = AppDataSource.getRepository(Like);
  }

  async likeAndUnlike(userId: string, postId: string) {
    try {
      const like = await this.repo.findOne({
        where: { user: { id: userId }, post: { id: postId } },
      });
      if (like) {
        return await this.repo.remove(like);
      }
      const newLike = this.repo.create({
        user: { id: userId } as IUser,
        post: { id: postId } as IPost,
      });
      return this.repo.save(newLike); 
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  countLikePost(postId: string): Promise<number> {
    return this.repo.count({
      where: { post: { id: postId } },
    });
  }
}
