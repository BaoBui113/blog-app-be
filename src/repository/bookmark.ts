import { Repository } from "typeorm";
import { AppDataSource } from "../config/data-source";
import { Bookmark } from "../entity/bookmark";
import { IBookmarkRepository } from "../interface/bookmark";
import { IPost } from "../interface/post";
import { IUser } from "../interface/user";

export class BookmarkRepository implements IBookmarkRepository {
  private repo: Repository<Bookmark>;
  constructor() {
    this.repo = AppDataSource.getRepository(Bookmark);
  }

  async bookmarkAndUnbookmark(userId: string, postId: string) {
    const bookmark = await this.repo.findOne({
      where: { user: { id: userId }, post: { id: postId } },
    });
    if (bookmark) {
      return await this.repo.remove(bookmark);
    }
    const newBookmark = this.repo.create({
      user: { id: userId } as IUser,
      post: { id: postId } as IPost,
    });
    return this.repo.save(newBookmark);
  }

  countBookmarkPost(postId: string): Promise<number> {
    return this.repo.count({
      where: { post: { id: postId } },
    });
  }
}


