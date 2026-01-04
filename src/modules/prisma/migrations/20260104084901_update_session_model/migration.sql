-- AlterTable
ALTER TABLE "sessions" ALTER COLUMN "invalidation_date" DROP NOT NULL,
ALTER COLUMN "invalidation_reason" DROP NOT NULL;
