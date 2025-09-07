import { Repository } from "typeorm";
import { AppDataSource } from "../config/data-source";
import { RegisterInput } from "../dto/auth";
import { User } from "../entity/user";
import { IUser, IUserRepository } from "../interface/user";

export class UserRepository implements IUserRepository {
  private repo: Repository<User>;
  constructor() {
    this.repo = AppDataSource.getRepository(User);
  }
  async findByEmail(email: string): Promise<IUser | null> {
    return await this.repo.findOne({ where: { email } });
  }
  async findById(id: string): Promise<IUser | null> {
    return await this.repo.findOne({ where: { id } });
  }
  async save(user: RegisterInput): Promise<IUser> {
    const newUser = this.repo.create(user);
    return await this.repo.save(newUser);
  }
  async emailExists(email: string): Promise<boolean> {
    const count = await this.repo.count({ where: { email } });
    return count > 0;
  }
}
