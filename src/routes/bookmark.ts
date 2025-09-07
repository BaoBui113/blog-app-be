import { Router } from "express";
import { BookmarkController } from "../controllers/bookmark";
import { authGuard } from "../middleware/authGuard";
import { JwtTokenService } from "../repository/JwtTokenService";

export function buildBookmarkRouter(
  controller: BookmarkController,
  tokenService: JwtTokenService
) {
  const r = Router();
  r.post("/", authGuard(tokenService), controller.bookmarkAndUnbookmark);
  r.get("/:postId", controller.countBookmarkPost);
  return r;
}


