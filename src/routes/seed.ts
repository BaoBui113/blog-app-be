import { Router } from "express";
import { SeedController } from "../controllers/seed";
import { authGuard } from "../middleware/authGuard";
import { JwtTokenService } from "../repository/JwtTokenService";

export function buildSeedRouter(controller: SeedController, token: JwtTokenService) {
  const r = Router();
  // Protect seeding by auth; could add role check if needed
  r.post("/", authGuard(token), controller.run);
  return r;
}


