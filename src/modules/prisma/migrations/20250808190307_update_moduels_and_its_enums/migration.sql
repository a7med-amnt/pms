/*
  Warnings:

  - You are about to drop the column `code` on the `invite_states` table. All the data in the column will be lost.
  - You are about to drop the column `code` on the `member_roles` table. All the data in the column will be lost.
  - You are about to drop the column `code` on the `task_states` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[state]` on the table `invite_states` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[role]` on the table `member_roles` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[state]` on the table `task_states` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateEnum
CREATE TYPE "MemberRolesValues" AS ENUM ('MANAGER', 'EDITOR');

-- CreateEnum
CREATE TYPE "TaskStatesValues" AS ENUM ('WAIT', 'PROGRESS', 'DONE');

-- CreateEnum
CREATE TYPE "InviteStatesValue" AS ENUM ('WAIT', 'REJECT', 'SUCCESS');

-- DropIndex
DROP INDEX "invite_states_code_key";

-- DropIndex
DROP INDEX "member_roles_code_key";

-- DropIndex
DROP INDEX "task_states_code_key";

-- AlterTable
ALTER TABLE "invite_states" DROP COLUMN "code",
ADD COLUMN     "state" "InviteStatesValue" NOT NULL DEFAULT 'WAIT';

-- AlterTable
ALTER TABLE "member_roles" DROP COLUMN "code",
ADD COLUMN     "role" "MemberRolesValues" NOT NULL DEFAULT 'EDITOR';

-- AlterTable
ALTER TABLE "task_states" DROP COLUMN "code",
ADD COLUMN     "state" "TaskStatesValues" NOT NULL DEFAULT 'WAIT';

-- CreateIndex
CREATE UNIQUE INDEX "invite_states_state_key" ON "invite_states"("state");

-- CreateIndex
CREATE UNIQUE INDEX "member_roles_role_key" ON "member_roles"("role");

-- CreateIndex
CREATE UNIQUE INDEX "task_states_state_key" ON "task_states"("state");
