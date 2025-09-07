import { IPostTag } from "../interface/post_tag";
import { PostTagRepository } from "../repository/postTag";

export class PostTagService {
  constructor(private postTagRepository: PostTagRepository) {}

  async createPostTag(postId: string, tagId: string): Promise<IPostTag> {
    try {
      const findPost = await this.postTagRepository.findByPostId(postId);
      if (!findPost) {
        throw new Error("POST_NOT_FOUND");
      }
      const findTag = await this.postTagRepository.findByTagId(tagId);
      if (!findTag) {
        throw new Error("TAG_NOT_FOUND");
      }
      const findExisting = await this.postTagRepository.findByPostAndTagId(
        postId,
        tagId
      );
      if (findExisting) {
        throw new Error("POST_TAG_ALREADY_EXISTS");
      }
      return this.postTagRepository.create({ postId, tagId });
    } catch (error) {
      console.log("error", error);
      throw error;
    }
  }

  getListPostTag = async () => {
    return await this.postTagRepository.findAll();
  };
}
