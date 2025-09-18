/*
  Warnings:

  - The primary key for the `Follows` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `follower_id` on the `Follows` table. All the data in the column will be lost.
  - You are about to drop the column `following_id` on the `Follows` table. All the data in the column will be lost.
  - Added the required column `follower_username` to the `Follows` table without a default value. This is not possible if the table is not empty.
  - Added the required column `following_username` to the `Follows` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."Follows" DROP CONSTRAINT "Follows_follower_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."Follows" DROP CONSTRAINT "Follows_following_id_fkey";

-- DropIndex
DROP INDEX "public"."Follows_follower_id_idx";

-- DropIndex
DROP INDEX "public"."Follows_following_id_idx";

-- AlterTable
ALTER TABLE "public"."Follows" DROP CONSTRAINT "Follows_pkey",
DROP COLUMN "follower_id",
DROP COLUMN "following_id",
ADD COLUMN     "follower_username" TEXT NOT NULL,
ADD COLUMN     "following_username" TEXT NOT NULL,
ADD CONSTRAINT "Follows_pkey" PRIMARY KEY ("follower_username", "following_username");

-- CreateIndex
CREATE INDEX "Follows_follower_username_idx" ON "public"."Follows"("follower_username");

-- CreateIndex
CREATE INDEX "Follows_following_username_idx" ON "public"."Follows"("following_username");

-- CreateIndex
CREATE INDEX "User_username_idx" ON "public"."User"("username");

-- AddForeignKey
ALTER TABLE "public"."Follows" ADD CONSTRAINT "Follows_follower_username_fkey" FOREIGN KEY ("follower_username") REFERENCES "public"."User"("username") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Follows" ADD CONSTRAINT "Follows_following_username_fkey" FOREIGN KEY ("following_username") REFERENCES "public"."User"("username") ON DELETE RESTRICT ON UPDATE CASCADE;
