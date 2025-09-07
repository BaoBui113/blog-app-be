import { Repository } from "typeorm";
import { AppDataSource } from "../config/data-source";
import { CreatePostInput } from "../dto/post";
import { Post } from "../entity/post";
import {
  IPost,
  IPostRepository,
  PaginatedPosts,
  PostListParams,
  PostStatus,
} from "../interface/post";

export class PostRepository implements IPostRepository {
  private repo: Repository<Post>;
  constructor() {
    this.repo = AppDataSource.getRepository(Post);
  }
  async findById(id: string): Promise<IPost | null> {
    return (await this.repo
      .createQueryBuilder("post")
      .leftJoinAndSelect("post.author", "author")
      .leftJoinAndSelect("post.postTags", "postTags")
      .leftJoinAndSelect("postTags.tag", "tag")
      .select([
        "post.id",
        "post.title",
        "post.content",
        "post.status",
        "post.createdAt",
        "post.updatedAt",
        "author.id",
        "author.name",
        "author.email",
        "author.avatar",
        "author.bio",
        "postTags.id",
        "tag.id",
        "tag.name",
      ])
      .loadRelationCountAndMap("post.likesCount", "post.likes")
      .where("post.id = :id", { id })
      .getOne());
  }
  async findAll(params: PostListParams = {}): Promise<PaginatedPosts> {
    const page = Math.max(1, Number(params.page) || 1);
    const limit = Math.max(1, Math.min(100, Number(params.limit) || 10));
    const offset = (page - 1) * limit;
    const search = (params.search || "").trim();

    const qb = this.repo
      .createQueryBuilder("post")
      .leftJoinAndSelect("post.author", "author")
      .leftJoinAndSelect("post.postTags", "postTags")
      .leftJoinAndSelect("postTags.tag", "tag")
      .select([
        "post.id",
        "post.title",
        "post.content",
        "post.status",
        "post.createdAt",
        "post.updatedAt",
        "author.id",
        "author.name",
        "author.email",
        "author.avatar",
        "author.bio",
        "postTags.id",
        "tag.id",
        "tag.name",
      ])
      .loadRelationCountAndMap("post.likesCount", "post.likes")
      .where("post.status = :status", { status: PostStatus.ACTIVE });

    if (search) {
      qb.andWhere(
        "(LOWER(post.title) LIKE :kw OR LOWER(author.name) LIKE :kw OR LOWER(tag.name) LIKE :kw)",
        { kw: `%${search.toLowerCase()}%` }
      );
    }

    const [data, total] = await qb
      .orderBy("post.createdAt", "DESC")
      .skip(offset)
      .take(limit)
      .getManyAndCount();

    return { data, page, limit, total };
  }
  async create(post: CreatePostInput, authorId: string): Promise<IPost> {
    const newPost = this.repo.create({ ...post, author: { id: authorId } });
    return await this.repo.save(newPost);
  }
  async update(id: string, post: IPost): Promise<IPost | null> {
    return await this.repo.save({ ...post, id });
  }
  async delete(id: string): Promise<boolean> {
    const res = await this.repo.update({ id }, { status: PostStatus.DRAFT });
    return res.affected !== 0;
  }
}
