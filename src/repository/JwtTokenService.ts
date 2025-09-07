import jwt, { SignOptions } from "jsonwebtoken";
import { ITokenService, IUserPayload } from "../interface/user";

export class JwtTokenService implements ITokenService {
  constructor(
    private readonly secret: string,
    private readonly defaultExp = "7d"
  ) {}

  sign(payload: IUserPayload, expiresIn?: string): string {
    const options: SignOptions = {
      expiresIn: (expiresIn ?? this.defaultExp) as jwt.SignOptions["expiresIn"],
    };

    return jwt.sign(payload, this.secret, options);
  }

  verify<T>(token: string): T {
    return jwt.verify(token, this.secret) as T;
  }
}
