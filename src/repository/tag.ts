import { Repository } from "typeorm";
import { AppDataSource } from "../config/data-source";
import { Tag } from "../entity/tag";
import { ITag, ITagRepository } from "../interface/tag";

export class TagRepository implements ITagRepository {
  private repo: Repository<Tag>;
  constructor() {
    this.repo = AppDataSource.getRepository(Tag);
  }
  async findAll(): Promise<ITag[]> {
    return await this.repo.find();
  }
  async findByName(name: string): Promise<ITag | null> {
    return await this.repo.findOne({ where: { name } });
  }
  async findById(id: string): Promise<ITag | null> {
    return await this.repo.findOne({ where: { id } });
  }
  async save(tag: { name: string }): Promise<ITag> {
    const newTag = this.repo.create(tag);
    return await this.repo.save(newTag);
  }
  async nameExists(name: string): Promise<boolean> {
    return (await this.repo.findOne({ where: { name } })) !== null;
  }
  async delete(id: string): Promise<void> {
    await this.repo.delete(id);
  }
  async update(id: string, name: string): Promise<ITag> {
    const tag = await this.repo.findOne({ where: { id } });
    if (!tag) throw new Error("Tag not found");
    tag.name = name;
    return this.repo.save(tag);
  }
}
