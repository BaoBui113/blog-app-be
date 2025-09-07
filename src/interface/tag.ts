export interface ITag {
  id: string;
  name: string;
}
export interface ITagRepository {
  findAll(): Promise<ITag[]>;
  findByName(name: string): Promise<ITag | null>;
  findById(id: string): Promise<ITag | null>;
  save(tag: { name: string }): Promise<ITag>;
  nameExists(name: string): Promise<boolean>;
  delete(id: string): Promise<void>;
  update(id: string, name: string): Promise<ITag>;
}
