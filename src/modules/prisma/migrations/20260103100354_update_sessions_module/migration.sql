/*
  Warnings:

  - You are about to drop the column `rotation` on the `sessions` table. All the data in the column will be lost.
  - You are about to drop the column `ttl` on the `sessions` table. All the data in the column will be lost.
  - Added the required column `expired_at` to the `sessions` table without a default value. This is not possible if the table is not empty.
  - Added the required column `invalidation_date` to the `sessions` table without a default value. This is not possible if the table is not empty.
  - Added the required column `invalidation_reason` to the `sessions` table without a default value. This is not possible if the table is not empty.
  - Added the required column `status` to the `sessions` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "sessions" DROP COLUMN "rotation",
DROP COLUMN "ttl",
ADD COLUMN     "expired_at" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "invalidation_date" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "invalidation_reason" VARCHAR(50) NOT NULL,
ADD COLUMN     "status" BOOLEAN NOT NULL;
