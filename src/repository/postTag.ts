import { Repository } from "typeorm";
import { AppDataSource } from "../config/data-source";
import { PostTag } from "../entity/postTag";
import { IPost } from "../interface/post";
import { IPostTag, IPostTagRepository } from "../interface/post_tag";
import { ITag } from "../interface/tag";
import { PostService } from "../services/post";
import { TagService } from "../services/tag";

export class PostTagRepository implements IPostTagRepository {
  private repo: Repository<PostTag>;
  private postService: PostService;
  private tagService: TagService;

  constructor(postService: PostService, tagService: TagService) {
    this.repo = AppDataSource.getRepository(PostTag);
    this.postService = postService;
    this.tagService = tagService;
  }
  async create(postTag: IPostTag): Promise<IPostTag> {
    const newPostTag = this.repo.create({
      post: { id: postTag.postId } as IPost,
      tag: { id: postTag.tagId } as ITag,
    });
    const savedPostTag = await this.repo.save(newPostTag);
    return {
      postId: savedPostTag.post.id,
      tagId: savedPostTag.tag.id,
    };
  }
  delete(postId: string, tagId: string): Promise<boolean> {
    throw new Error("Method not implemented.");
  }
  async findByPostId(postId: string): Promise<IPost | null> {
    const post = await this.postService.getPostById(postId);
    return post || null;
  }
  async findByTagId(tagId: string): Promise<ITag | null> {
    const tag = await this.tagService.getTagById(tagId);
    return tag || null;
  }
  async findByPostAndTagId(
    postId: string,
    tagId: string
  ): Promise<IPostTag | null> {
    const postTag = await this.repo.findOne({
      where: { post: { id: postId }, tag: { id: tagId } },
      relations: ["post", "tag"],
    });
    if (!postTag) return null;
    return {
      postId: postTag.post.id,
      tagId: postTag.tag.id,
    };
  }

  async findAll(): Promise<IPostTag[]> {
    const postTags = await this.repo.find({ relations: ["post", "tag"] });
    return postTags.map((postTag) => ({
      postId: postTag.post.id,
      tagId: postTag.tag.id,
    }));
  }
}
