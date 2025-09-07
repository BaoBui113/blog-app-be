import { z } from "zod";
import { UserRole } from "../interface/user";

export const RegisterDto = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  bio: z.string().nullable().optional(),
  avatar: z.string().url().nullable().optional(),
  role: z.enum(UserRole).optional().default(UserRole.USER),
});
export type RegisterInput = z.infer<typeof RegisterDto>;

export const LoginDto = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
export type LoginInput = z.infer<typeof LoginDto>;
