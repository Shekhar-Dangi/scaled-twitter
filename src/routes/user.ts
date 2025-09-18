import expres, { Router } from "express";
import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.ts";

const router: Router = expres.Router();

router.post("/create", async (req: Request, res: Response) => {
  const { username } = req.body;
  if (!username) {
    return res.status(400).json({ error: "username is required!" });
  }

  const user = await prisma.user.findUnique({ where: { username } });
  if (user) {
    return res.status(400).json({ error: "username is already available!" });
  }

  try {
    const user = await prisma.user.create({
      data: {
        username,
      },
    });
    return res.status(201).json({ user, message: "user created" });
  } catch (error) {
    res.json({ error });
  }
});

router.get("/:username", async (req: Request, res: Response) => {
  const { username } = req.params;

  if (!username) {
    return res.status(400).json({ error: "username is required" });
  }

  try {
    const user = await prisma.user.findUnique({
      where: {
        username,
      },
    });
    if (user) return res.status(201).json({ user, message: "user created" });
    else return res.status(404).json({ user, message: "user not found" });
  } catch (error) {
    res.json({ error });
  }
});

router.post("/follow", async (req: Request, res: Response) => {
  const { initiator, target } = req.body;

  try {
    const follow = await prisma.follows.findUnique({
      where: {
        follower_username_following_username: {
          follower_username: initiator,
          following_username: target,
        },
      },
    });

    if (follow) return res.status(400).json({ error: "user already follows!" });
    const realInitiator = await prisma.user.findUnique({
      where: { username: initiator },
    });

    if (!realInitiator)
      return res.status(400).json({ error: "initiator doesn't exist!" });

    const realTarget = await prisma.user.findUnique({
      where: { username: target },
    });

    if (!realTarget)
      return res.status(400).json({ error: "target doesn't exist" });

    await prisma.follows.create({
      data: { follower_username: initiator, following_username: target },
    });

    return res.status(201).json({ message: "follower added" });
  } catch (error) {
    res.status(500).json({ error });
  }
});

export default router;
