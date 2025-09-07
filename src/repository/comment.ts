import { Repository } from "typeorm";
import { AppDataSource } from "../config/data-source";
import { Comment } from "../entity/comment";
import { ICommentRepository } from "../interface/comment";
import { IPost } from "../interface/post";
import { IUser } from "../interface/user";

export class CommentRepository implements ICommentRepository {
  private repo: Repository<Comment>;
  constructor() {
    this.repo = AppDataSource.getRepository(Comment);
  }

  findById(id: string) {
    return this.repo.findOne({ where: { id } });
  }

  findByPostId(postId: string) {
    return this.repo.find({
      where: { post: { id: postId } },
      relations: { user: true, replies: true },
      order: { createdAt: "DESC" },
    });
  }

  async createComment(
    userId: string,
    postId: string,
    content: string,
    parentId?: string
  ) {
    const newComment = this.repo.create({
      content,
      user: { id: userId } as IUser,
      post: { id: postId } as IPost,
      parent: parentId ? ({ id: parentId } as Comment) : undefined,
    });
    return this.repo.save(newComment);
  }

  async updateComment(id: string, content: string) {
    const comment = await this.repo.findOne({ where: { id } });
    if (!comment) return null;
    comment.content = content;
    return this.repo.save(comment);
  }

  async deleteComment(id: string): Promise<boolean> {
    const res = await this.repo.delete({ id });
    return res.affected !== 0;
  }
}


