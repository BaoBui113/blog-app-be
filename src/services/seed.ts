import { AppDataSource } from "../config/data-source";
import { Bookmark } from "../entity/bookmark";
import { Comment } from "../entity/comment";
import { Like } from "../entity/like";
import { Post } from "../entity/post";
import { PostTag } from "../entity/postTag";
import { Tag } from "../entity/tag";
import { User } from "../entity/user";
import { BcryptPasswordHasher } from "../repository/BcryptPasswordHasher";
import { BookmarkRepository } from "../repository/bookmark";
import { LikeRepository } from "../repository/like";
import { CommentRepository } from "../repository/comment";

type SeedParams = {
  users?: number;
  posts?: number;
  tags?: number;
  minTagsPerPost?: number;
  maxTagsPerPost?: number;
  maxCommentsPerPost?: number;
  likeChance?: number; // 0..1
  bookmarkChance?: number; // 0..1
};

export class SeedService {
  async run(params: SeedParams = {}) {
    const {
      users = 5,
      posts = 20,
      tags = 8,
      minTagsPerPost = 1,
      maxTagsPerPost = 3,
      maxCommentsPerPost = 3,
      likeChance = 0.6,
      bookmarkChance = 0.3,
    } = params;

    const userRepo = AppDataSource.getRepository(User);
    const postRepo = AppDataSource.getRepository(Post);
    const tagRepo = AppDataSource.getRepository(Tag);
    const postTagRepo = AppDataSource.getRepository(PostTag);
    const hasher = new BcryptPasswordHasher(10);
    const likeRepo = new LikeRepository();
    const bookmarkRepo = new BookmarkRepository();
    const commentRepo = new CommentRepository();

    // Seed Tags
    const tagEntities: Tag[] = [];
    for (let i = 0; i < tags; i++) {
      const t = tagRepo.create({ name: `tag_${i + 1}` });
      tagEntities.push(t);
    }
    await tagRepo.save(tagEntities);

    // Seed Users
    const userEntities: User[] = [];
    for (let i = 0; i < users; i++) {
      const u = userRepo.create({
        name: `User ${i + 1}`,
        email: `user${i + 1}@gmail.com`,
        password: await hasher.hash("123456"),
        bio: `Bio of user ${i + 1}`,
        avatar: "",
      });
      userEntities.push(u);
    }
    await userRepo.save(userEntities);

    // Seed Posts
    const postEntities: Post[] = [];
    for (let i = 0; i < posts; i++) {
      const author = userEntities[i % userEntities.length];
      const p = postRepo.create({
        title: `Post Title ${i + 1}`,
        content: `This is the content of post number ${i + 1}. Lorem ipsum dolor sit amet.`,
        author: { id: author.id } as any,
      });
      postEntities.push(p);
    }
    await postRepo.save(postEntities);

    // Seed PostTags
    const randInt = (min: number, max: number) =>
      Math.floor(Math.random() * (max - min + 1)) + min;
    for (const post of postEntities) {
      const numTags = randInt(minTagsPerPost, Math.min(maxTagsPerPost, tagEntities.length));
      const shuffled = [...tagEntities].sort(() => Math.random() - 0.5);
      const chosen = shuffled.slice(0, numTags);
      const links = chosen.map((t) =>
        postTagRepo.create({ post: { id: post.id } as any, tag: { id: t.id } as any })
      );
      await postTagRepo.save(links);
    }

    // Seed Likes & Bookmarks
    let likeCount = 0;
    let bookmarkCount = 0;
    for (const post of postEntities) {
      for (const user of userEntities) {
        if (Math.random() < likeChance) {
          await likeRepo.likeAndUnlike(user.id, post.id); // toggles -> first call creates
          likeCount++;
        }
        if (Math.random() < bookmarkChance) {
          await bookmarkRepo.bookmarkAndUnbookmark(user.id, post.id);
          bookmarkCount++;
        }
      }
    }

    // Seed Comments
    let commentCount = 0;
    for (const post of postEntities) {
      const numComments = randInt(0, maxCommentsPerPost);
      for (let i = 0; i < numComments; i++) {
        const by = userEntities[randInt(0, userEntities.length - 1)];
        await commentRepo.createComment(by.id, post.id, `Comment ${i + 1} on ${post.title}`);
        commentCount++;
      }
    }

    // Summaries
    return {
      users: userEntities.length,
      posts: postEntities.length,
      tags: tagEntities.length,
      likes: likeCount,
      bookmarks: bookmarkCount,
      comments: commentCount,
    };
  }
}


