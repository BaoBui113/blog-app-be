import z from "zod";
import { PostStatus } from "../interface/post";

export const CreatePostDto = z.object({
  title: z.string().min(1).max(255),
  content: z.string().min(1),

  status: z.enum(PostStatus).default(PostStatus.ACTIVE),
});
export type CreatePostInput = z.infer<typeof CreatePostDto>;

export const UpdatePostDto = z.object({
  title: z.string().min(1).max(255).optional(),
  content: z.string().min(1).optional(),
  status: z.enum(PostStatus).optional(),
});
export type UpdatePostInput = z.infer<typeof UpdatePostDto>;

export const PostFilterDto = z.object({
  authorId: z.string().uuid().optional(),
  status: z.enum(PostStatus).optional(),
  search: z.string().min(1).max(255).optional(),
});
export type PostFilterInput = z.infer<typeof PostFilterDto>;
