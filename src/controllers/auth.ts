import { Request, Response } from "express";
import { RegisterDto } from "../dto/auth";
import { AuthRequest } from "../interface/common";
import { AuthService } from "../services/auth";

export class AuthController {
  constructor(private readonly auth: AuthService) {}
  register = async (req: Request, res: Response) => {
    try {
      const parsed = RegisterDto.parse(req.body);
      const result = await this.auth.register(parsed);
      res.status(201).json(result);
    } catch (err: any) {
      this.handleError(err, res);
    }
  };

  login = async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      const result = await this.auth.login(email, password);
      res.status(200).json(result);
    } catch (error) {
      this.handleError(error, res);
    }
  };

  me = async (req: AuthRequest, res: Response) => {
    try {
      const user = await this.auth.findById(req.user.id);
      res.json({ user });
    } catch (err: any) {
      this.handleError(err, res);
    }
  };

  private handleError(err: any, res: Response) {
    if (err.name === "ZodError")
      return res.status(400).json({ error: err.errors });
    if (err.message === "EMAIL_TAKEN")
      return res.status(409).json({ error: "Email already in use" });
    if (err.message === "INVALID_CREDENTIALS")
      return res.status(401).json({ error: "Invalid email or password" });
    if (err.message === "NOT_FOUND")
      return res.status(404).json({ error: "User not found" });
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
