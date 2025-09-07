import { Response } from "express";
import { AuthRequest } from "../interface/common";
import { PostService } from "../services/post";

export class PostController {
  constructor(private postService: PostService) {}
  getPostById = async (req: AuthRequest, res: Response) => {
    try {
      const post = await this.postService.getPostById(req.params.id);
      res.json(post);
    } catch (err: any) {
      res.status(404).json({ error: err.message });
    }
  };

  getAllPosts = async (req: AuthRequest, res: Response) => {
    try {
      const { page, limit, search } = req.query as any;
      const result = await this.postService.getAllPosts({
        page: page ? Number(page) : undefined,
        limit: limit ? Number(limit) : undefined,
        search: search ? String(search) : undefined,
      });
      res.json(result);
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  };

  createPost = async (req: AuthRequest, res: Response) => {
    try {
      const authorId = req.user.id;
      const post = await this.postService.createPost(req.body, authorId);
      res.status(201).json(post);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  };

  updatePost = async (req: AuthRequest, res: Response) => {
    try {
      const post = await this.postService.updatePost(req.params.id, req.body);
      res.json(post);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  };

  deletePost = async (req: AuthRequest, res: Response) => {
    try {
      const post = await this.postService.deletePost(req.params.id);
      res.json(post);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  };
}
