import { Request, Response } from "express";
import { AuthRequest } from "../interface/common";
import { BookmarkService } from "../services/bookmark";

export class BookmarkController {
  constructor(private bookmarkService: BookmarkService) {}
  bookmarkAndUnbookmark = async (req: AuthRequest, res: Response) => {
    try {
      const { id } = req.user;
      const { postId } = req.body;
      const result = await this.bookmarkService.bookmarkAndUnbookmark(
        id,
        postId
      );
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  };
  countBookmarkPost = async (req: Request, res: Response) => {
    try {
      const { postId } = req.params;
      const result = await this.bookmarkService.countBookmarkPost(postId);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  };
}


