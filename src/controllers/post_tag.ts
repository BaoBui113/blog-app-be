import { Request, Response } from "express";
import { PostTagService } from "../services/post_tag";

export class PostTagController {
  constructor(private postTagService: PostTagService) {}
  createPostTag = async (req: Request, res: Response) => {
    try {
      const { postId, tagId } = req.body;
      const postTag = await this.postTagService.createPostTag(postId, tagId);
      res.status(201).json(postTag);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  };

  getListPostTag = async (req: Request, res: Response) => {
    try {
      const postTags = await this.postTagService.getListPostTag();
      res.json(postTags);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  };
}
