import { Request, Response } from "express";
import { TagService } from "../services/tag";

export class TagController {
  constructor(private tagService: TagService) {}
  getAllTags = async (req: Request, res: Response) => {
    try {
      const tags = await this.tagService.getAllTags();
      res.json(tags);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
  getTagById = async (req: Request, res: Response) => {
    try {
      const tag = await this.tagService.getTagById(req.params.id);
      if (!tag) {
        return res.status(404).json({ error: "Tag not found" });
      }
      res.json(tag);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
  createTag = async (req: Request, res: Response) => {
    try {
      const tag = await this.tagService.createTag(req.body.name);
      res.status(201).json(tag);
    } catch (error) {
      console.log("error", error);

      res.status(500).json({ error: error.message });
    }
  };
  deleteTag = async (req: Request, res: Response) => {
    try {
      await this.tagService.deleteTag(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
  updateTag = async (req: Request, res: Response) => {
    try {
      const tag = await this.tagService.updateTag(req.params.id, req.body.name);
      if (!tag) {
        return res.status(404).json({ error: "Tag not found" });
      }
      res.json(tag);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
}
