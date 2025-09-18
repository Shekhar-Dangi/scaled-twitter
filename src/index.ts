import express from "express";
import type { Request, Response } from "express";
import type { Express } from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRouter from "./routes/user.ts";
import tweetRouter from "./routes/tweet.ts";

export const app: Express = express();

app.use(cors());
app.use(express.json());
dotenv.config();

app.get("/health", (req: Request, res: Response) => {
  res.json({ status: 1 });
});

app.use("/user", userRouter);
app.use("/tweet", tweetRouter);

export const PORT = process.env.PORT || 3000;

app.listen(PORT);
