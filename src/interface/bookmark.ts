export interface IBookmarkRepository {
  bookmarkAndUnbookmark(userId: string, postId: string);

  countBookmarkPost(postId: string): Promise<number>;
}


