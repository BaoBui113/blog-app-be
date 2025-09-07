import { Request, Response } from "express";
import { SeedService } from "../services/seed";

export class SeedController {
  constructor(private seedService: SeedService) {}

  run = async (req: Request, res: Response) => {
    try {
      const result = await this.seedService.run(req.body || {});
      res.json({ message: "Seeded successfully", ...result });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  };
}


