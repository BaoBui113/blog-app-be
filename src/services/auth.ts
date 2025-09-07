import { RegisterInput } from "../dto/auth";
import { IUser, UserRole } from "../interface/user";
import { BcryptPasswordHasher } from "../repository/BcryptPasswordHasher";
import { JwtTokenService } from "../repository/JwtTokenService";
import { UserRepository } from "../repository/user";

export class AuthService {
  constructor(
    private userRepository: UserRepository,
    private hasher: BcryptPasswordHasher,
    private token: JwtTokenService
  ) {}
  async register(data: RegisterInput) {
    const exists = await this.userRepository.emailExists(data.email);
    if (exists) {
      throw new Error("EMAIL_TAKEN");
    }
    const hashed = await this.hasher.hash(data.password);
    const user = await this.userRepository.save({
      email: data.email,
      password: hashed,
      name: data.name,
      avatar: data.avatar ?? "",
      bio: data.bio ?? "",
      role: UserRole.USER,
    });
    const accessToken = this.token.sign({ id: user.name, email: user.email });
    return { user: this.safeUser(user), accessToken };
  }

  async login(email: string, password: string) {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new Error("INVALID_CREDENTIALS");
    }
    const valid = await this.hasher.compare(password, user.password);
    if (!valid) {
      throw new Error("INVALID_CREDENTIALS");
    }
    const accessToken = this.token.sign(
      { id: user.id, email: user.email },
      "7d"
    );
    return { user: this.safeUser(user), accessToken };
  }

  async findById(id: string) {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error("USER_NOT_FOUND");
    }
    return this.safeUser(user);
  }

  private safeUser(u: IUser) {
    const { password, ...rest } = u;
    return rest;
  }
}
