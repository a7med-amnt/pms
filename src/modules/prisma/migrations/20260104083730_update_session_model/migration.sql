/*
  Warnings:

  - You are about to drop the column `hashed_token` on the `sessions` table. All the data in the column will be lost.
  - Added the required column `token` to the `sessions` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "sessions" DROP COLUMN "hashed_token",
ADD COLUMN     "token" VARCHAR(50) NOT NULL;
