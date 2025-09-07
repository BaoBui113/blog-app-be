import { Request, Response } from "express";
import { AuthRequest } from "../interface/common";
import { CommentService } from "../services/comment";

export class CommentController {
  constructor(private commentService: CommentService) {}

  getCommentsByPost = async (req: Request, res: Response) => {
    try {
      const { postId } = req.params;
      const comments = await this.commentService.getCommentsByPost(postId);
      res.json(comments);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  };

  createComment = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user.id;
      const { postId, content, parentId } = req.body;
      const comment = await this.commentService.createComment(
        userId,
        postId,
        content,
        parentId
      );
      res.status(201).json(comment);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  };

  updateComment = async (req: AuthRequest, res: Response) => {
    try {
      const { id } = req.params;
      const { content } = req.body;
      const updated = await this.commentService.updateComment(id, content);
      if (!updated) return res.status(404).json({ error: "Comment not found" });
      res.json(updated);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  };

  deleteComment = async (req: AuthRequest, res: Response) => {
    try {
      const { id } = req.params;
      const ok = await this.commentService.deleteComment(id);
      if (!ok) return res.status(404).json({ error: "Comment not found" });
      res.status(204).send();
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  };
}


