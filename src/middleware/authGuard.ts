import { NextFunction, Request, Response } from "express";
import { JwtTokenService } from "../repository/JwtTokenService";
import { AuthRequest } from "../interface/common";
import { IUserPayload } from "../interface/user";

export const authGuard =
  (tokenService: JwtTokenService) =>
  (req: AuthRequest, res: Response, next: NextFunction) => {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer "))
      return res.status(401).json({ error: "Unauthorized" });
    const token = header.slice("Bearer ".length);
    try {
     

      const payload = tokenService.verify<{ sub: string }>(token);
      (req as AuthRequest).user = payload as unknown as IUserPayload;
      next();
    } catch {
      return res.status(401).json({ error: "Invalid token" });
    }
  };
