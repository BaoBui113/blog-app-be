import { Router } from "express";

import { PostController } from "../controllers/post";
import { authGuard } from "../middleware/authGuard";
import { JwtTokenService } from "../repository/JwtTokenService";

export function buildPostRouter(
  controller: PostController,
  tokenService: JwtTokenService
) {
  const r = Router();
  r.get("/:id", authGuard(tokenService), controller.getPostById);
  r.get("/", authGuard(tokenService), controller.getAllPosts);
  r.post("/", authGuard(tokenService), controller.createPost);
  r.put("/:id", authGuard(tokenService), controller.updatePost);
  r.delete("/:id", authGuard(tokenService), controller.deletePost);
  return r;
}
