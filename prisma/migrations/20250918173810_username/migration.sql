/*
  Warnings:

  - You are about to drop the column `user_id` on the `Tweet` table. All the data in the column will be lost.
  - Added the required column `username` to the `Tweet` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."Tweet" DROP CONSTRAINT "Tweet_user_id_fkey";

-- DropIndex
DROP INDEX "public"."Tweet_user_id_created_at_idx";

-- AlterTable
ALTER TABLE "public"."Tweet" DROP COLUMN "user_id",
ADD COLUMN     "username" TEXT NOT NULL;

-- CreateIndex
CREATE INDEX "Tweet_username_created_at_idx" ON "public"."Tweet"("username", "created_at");

-- AddForeignKey
ALTER TABLE "public"."Tweet" ADD CONSTRAINT "Tweet_username_fkey" FOREIGN KEY ("username") REFERENCES "public"."User"("username") ON DELETE RESTRICT ON UPDATE CASCADE;
