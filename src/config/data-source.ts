import dotenv from "dotenv";
import "reflect-metadata";
import { DataSource } from "typeorm";

import { Bookmark } from "../entity/bookmark";
import { Comment } from "../entity/comment";
import { Like } from "../entity/like";
import { Post } from "../entity/post";
import { PostTag } from "../entity/postTag";
import { Tag } from "../entity/tag";
import { User } from "../entity/user";
dotenv.config();
export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER || "postgres",
  password: process.env.DB_PASS || "password",
  database: process.env.DB_NAME || "mydb",
  synchronize: true, // ⚠️ chỉ nên dùng cho dev
  logging: false,
  entities: [User, Post, Tag, PostTag, Comment, Like, Bookmark],
  migrations: [],
  subscribers: [],
  ssl: {
    rejectUnauthorized: false, // bỏ check chứng chỉ khi dev/test
  },
});
