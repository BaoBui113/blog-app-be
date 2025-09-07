import { TagRepository } from "../repository/tag";

export class TagService {
  constructor(private tagRepository: TagRepository) {}
  async getAllTags() {
    return await this.tagRepository.findAll();
  }
  async getTagById(id: string) {
    return await this.tagRepository.findById(id);
  }
  async createTag(name: string) {
    if (await this.tagRepository.nameExists(name)) {
      throw new Error("Tag name already exists");
    }
    return await this.tagRepository.save({ name });
  }
  async deleteTag(id: string) {
    const tag = await this.tagRepository.findById(id);
    if (!tag) throw new Error("Tag not found");
    await this.tagRepository.delete(id);
  }
  async updateTag(id: string, name: string) {
    const tag = await this.tagRepository.findById(id);
    if (!tag) throw new Error("Tag not found");
    return await this.tagRepository.update(id, name);
  }
}
