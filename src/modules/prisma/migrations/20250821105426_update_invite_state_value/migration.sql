/*
  Warnings:

  - The values [SUCCESS] on the enum `InviteStatesValue` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "InviteStatesValue_new" AS ENUM ('WAIT', 'REJECT', 'ACCEPT');
ALTER TABLE "invite_states" ALTER COLUMN "value" DROP DEFAULT;
ALTER TABLE "invite_states" ALTER COLUMN "value" TYPE "InviteStatesValue_new" USING ("value"::text::"InviteStatesValue_new");
ALTER TYPE "InviteStatesValue" RENAME TO "InviteStatesValue_old";
ALTER TYPE "InviteStatesValue_new" RENAME TO "InviteStatesValue";
DROP TYPE "InviteStatesValue_old";
ALTER TABLE "invite_states" ALTER COLUMN "value" SET DEFAULT 'WAIT';
COMMIT;
