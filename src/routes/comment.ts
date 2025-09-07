import { Router } from "express";
import { CommentController } from "../controllers/comment";
import { authGuard } from "../middleware/authGuard";
import { JwtTokenService } from "../repository/JwtTokenService";

export function buildCommentRouter(
  controller: CommentController,
  tokenService: JwtTokenService
) {
  const r = Router();
  r.get("/:postId", authGuard(tokenService), controller.getCommentsByPost);
  r.post("/", authGuard(tokenService), controller.createComment);
  r.put("/:id", authGuard(tokenService), controller.updateComment);
  r.delete("/:id", authGuard(tokenService), controller.deleteComment);
  return r;
}


