import { Request } from "express";
import { IUserPayload } from "./user";

export interface AuthRequest extends Request {
  user: IUserPayload;
}
