import { BookmarkRepository } from "../repository/bookmark";

export class BookmarkService {
  private bookmarkRepo: BookmarkRepository;

  constructor(bookmarkRepo: BookmarkRepository) {
    this.bookmarkRepo = bookmarkRepo;
  }

  async bookmarkAndUnbookmark(userId: string, postId: string) {
    return await this.bookmarkRepo.bookmarkAndUnbookmark(userId, postId);
  }

  async countBookmarkPost(postId: string): Promise<number> {
    return await this.bookmarkRepo.countBookmarkPost(postId);
  }
}


