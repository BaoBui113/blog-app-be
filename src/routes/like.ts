import { Router } from "express";
import { LikeController } from "../controllers/like";
import { authGuard } from "../middleware/authGuard";
import { JwtTokenService } from "../repository/JwtTokenService";

export function buildLikeRouter(
  controller: LikeController,
  tokenService: JwtTokenService
) {
  const r = Router();
  r.post("/", authGuard(tokenService), controller.likeAndUnlike);
  r.get("/:postId", controller.countLikePost);
  return r;
}
