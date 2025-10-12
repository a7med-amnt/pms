/*
  Warnings:

  - You are about to drop the column `hashed_Refresh_token` on the `sessions` table. All the data in the column will be lost.
  - Added the required column `hashed_token` to the `sessions` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "sessions" DROP COLUMN "hashed_Refresh_token",
ADD COLUMN     "hashed_token" TEXT NOT NULL;
