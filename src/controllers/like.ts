import { Request, Response } from "express";
import { AuthRequest } from "../interface/common";
import { LikeService } from "../services/like";

export class LikeController {
  constructor(private likeService: LikeService) {}
  likeAndUnlike = async (req: AuthRequest, res: Response) => {
    try {
      const { id } = req.user;
      const { postId } = req.body;
      const result = await this.likeService.likeAndUnlike(id, postId);
      res.json(result);
    } catch (error) {
      console.log(error);
      res.status(500).json({ error: "Internal server error" });
    }
  };
  countLikePost = async (req: Request, res: Response) => {
    try {
      const { postId } = req.params;
      const result = await this.likeService.countLikePost(postId);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  };
}
