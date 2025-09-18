import expres, { Router } from "express";
import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.ts";

const router: Router = expres.Router();

router.post("/", async (req: Request, res: Response) => {
  const { username, body } = req.body;
  if (!username || !body)
    return res.status(400).json({ error: "username and body is required!" });

  try {
    const user = await prisma.user.findUnique({ where: { username } });

    if (!user) {
      res.json({ error: "no such user exist!" });
    }

    const tweet = await prisma.tweet.create({
      data: {
        username,
        body,
      },
    });
    return res.status(201).json({ tweet, message: "tweet posted!" });
  } catch (error) {
    return res.json({ error });
  }
});

export default router;
