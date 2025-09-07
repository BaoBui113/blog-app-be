import { AuthController } from "../controllers/auth";
import { LikeController } from "../controllers/like";
import { CommentController } from "../controllers/comment";
import { SeedController } from "../controllers/seed";
import { BookmarkController } from "../controllers/bookmark";
import { PostController } from "../controllers/post";
import { PostTagController } from "../controllers/post_tag";
import { TagController } from "../controllers/tag";
import { BcryptPasswordHasher } from "../repository/BcryptPasswordHasher";
import { JwtTokenService } from "../repository/JwtTokenService";
import { LikeRepository } from "../repository/like";
import { CommentRepository } from "../repository/comment";
import { BookmarkRepository } from "../repository/bookmark";
import { PostRepository } from "../repository/post";
import { PostTagRepository } from "../repository/postTag";
import { TagRepository } from "../repository/tag";
import { UserRepository } from "../repository/user";
import { AuthService } from "../services/auth";
import { LikeService } from "../services/like";
import { CommentService } from "../services/comment";
import { SeedService } from "../services/seed";
import { BookmarkService } from "../services/bookmark";
import { PostService } from "../services/post";
import { PostTagService } from "../services/post_tag";
import { TagService } from "../services/tag";

export class BuildContainer {
  private token = new JwtTokenService("asdasdasweqwe", "7d");

  async publicToken() {
    return this.token;
  }

  async buildPostContainer() {
    const postRepo = new PostRepository();
    const postService = new PostService(postRepo);
    const postController = new PostController(postService);
    return { postController };
  }

  async buildAuthContainer() {
    const userRepo = new UserRepository();
    const hasher = new BcryptPasswordHasher(10);
    const authService = new AuthService(userRepo, hasher, this.token);
    const authController = new AuthController(authService);
    return { authController };
  }

  async buildTagContainer() {
    const tagRepo = new TagRepository();
    const tagService = new TagService(tagRepo);
    const tagController = new TagController(tagService);
    return { tagController };
  }

  async buildPostTagContainer() {
    const postRepo = new PostRepository();
    const postService = new PostService(postRepo);
    const tagRepo = new TagRepository();
    const tagService = new TagService(tagRepo);
    const postTagRepo = new PostTagRepository(postService, tagService);
    const postTagService = new PostTagService(postTagRepo);
    const postTagController = new PostTagController(postTagService);
    return { postTagController };
  }

  async buildLikeContainer() {
    const likeRepo = new LikeRepository();
    const likeService = new LikeService(likeRepo);
    const likeController = new LikeController(likeService);
    return { likeController };
  }

  async buildBookmarkContainer() {
    const bookmarkRepo = new BookmarkRepository();
    const bookmarkService = new BookmarkService(bookmarkRepo);
    const bookmarkController = new BookmarkController(bookmarkService);
    return { bookmarkController };
  }

  async buildCommentContainer() {
    const commentRepo = new CommentRepository();
    const commentService = new CommentService(commentRepo);
    const commentController = new CommentController(commentService);
    return { commentController };
  }

  async buildSeedContainer() {
    const seedService = new SeedService();
    const seedController = new SeedController(seedService);
    return { seedController };
  }
}
