import { Router } from "express";
import { TagController } from "../controllers/tag";

export function buildTagRouter(tagController: TagController) {
  const router = Router();

  router.get("/", tagController.getAllTags);
  router.get("/:id", tagController.getTagById);
  router.post("/", tagController.createTag);
  router.delete("/:id", tagController.deleteTag);
  router.put("/:id", tagController.updateTag);

  return router;
}
