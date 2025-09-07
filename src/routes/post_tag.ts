import { Router } from "express";

import { PostTagController } from "../controllers/post_tag";

export function buildPostTagRouter(controller: PostTagController) {
  const r = Router();
  r.post("/", controller.createPostTag);
  r.get("/", controller.getListPostTag);
  return r;
}
