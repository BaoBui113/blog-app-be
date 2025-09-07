import z from "zod";

export const CreateTagDto = {
  name: z.string().min(1).max(50),
};
