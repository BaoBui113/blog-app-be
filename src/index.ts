import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { AppDataSource } from "./config/data-source";
import { BuildContainer } from "./helper";
import { buildAuthRouter } from "./routes/auth";
import { buildLikeRouter } from "./routes/like";
import { buildBookmarkRouter } from "./routes/bookmark";
import { buildCommentRouter } from "./routes/comment";
import { buildSeedRouter } from "./routes/seed";
import { buildPostRouter } from "./routes/post";
import { buildPostTagRouter } from "./routes/post_tag";
import { buildTagRouter } from "./routes/tag";
dotenv.config();
const app = express();

AppDataSource.initialize()
  .then(async () => {
    console.log("📦 Database connected");
    app.use(express.json());
    app.use(cors());
    app.use(express.json());
    const buildContainer = new BuildContainer();
    const token = await buildContainer.publicToken();
    const { postController } = await buildContainer.buildPostContainer();
    const { authController } = await buildContainer.buildAuthContainer();
    const { tagController } = await buildContainer.buildTagContainer();
    const { postTagController } = await buildContainer.buildPostTagContainer();
    const { likeController } = await buildContainer.buildLikeContainer();
    const { bookmarkController } = await buildContainer.buildBookmarkContainer();
    const { commentController } = await buildContainer.buildCommentContainer();
    const { seedController } = await buildContainer.buildSeedContainer();
    app.use("/api/auth", buildAuthRouter(authController, token));
    app.use("/api/posts", buildPostRouter(postController, token));
    app.use("/api/tags", buildTagRouter(tagController));
    app.use("/api/post_tags", buildPostTagRouter(postTagController));
    app.use("/api/likes", buildLikeRouter(likeController, token));
    app.use("/api/bookmarks", buildBookmarkRouter(bookmarkController, token));
    app.use("/api/comments", buildCommentRouter(commentController, token));
    app.use("/api/seed", buildSeedRouter(seedController, token));
    app.get("/", (req, res) => {
      res.send("Hello 3 Express + TypeORM + PostgreSQL!");
    });

    app.listen(process.env.PORT || 3000, () => {
      console.log(
        `🚀 Server running at http://localhost:${process.env.PORT || 3000}`
      );
    });
  })
  .catch((error) => console.log("❌ DB connection error:", error));
