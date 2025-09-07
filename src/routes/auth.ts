import { Router } from "express";
import { AuthController } from "../controllers/auth";
import { authGuard } from "../middleware/authGuard";
import { JwtTokenService } from "../repository/JwtTokenService";

export function buildAuthRouter(
  controller: AuthController,
  tokenService: JwtTokenService
) {
  const r = Router();
  r.post("/register", controller.register);
  r.post("/login", controller.login);
  r.get("/me", authGuard(tokenService), controller.me);
  return r;
}
