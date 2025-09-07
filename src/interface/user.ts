import { RegisterInput } from "../dto/auth";

export enum UserRole {
  USER = "user",
  ADMIN = "admin",
}

export interface IUserPayload {
  id: string;
  email: string;
}

export interface IUser {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IUserRepository {
  findByEmail(email: string): Promise<IUser | null>;
  findById(id: string): Promise<IUser | null>;
  save(user: RegisterInput): Promise<IUser>;
  emailExists(email: string): Promise<boolean>;
}

export interface IPasswordHasher {
  hash(plain: string): Promise<string>;
  compare(plain: string, hash: string): Promise<boolean>;
}

export interface ITokenService {
  sign(payload: object, expiresIn?: string): string;
  verify<T>(token: string): T;
}
