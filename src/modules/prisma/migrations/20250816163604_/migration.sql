/*
  Warnings:

  - You are about to drop the column `state` on the `invite_states` table. All the data in the column will be lost.
  - You are about to drop the column `role` on the `member_roles` table. All the data in the column will be lost.
  - You are about to drop the column `state` on the `task_states` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[value]` on the table `invite_states` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[value]` on the table `member_roles` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[value]` on the table `task_states` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `role_id` to the `users` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "UserRoleValue" AS ENUM ('USER', 'ROOT');

-- DropIndex
DROP INDEX "invite_states_state_key";

-- DropIndex
DROP INDEX "member_roles_role_key";

-- DropIndex
DROP INDEX "task_states_state_key";

-- AlterTable
ALTER TABLE "invite_states" DROP COLUMN "state",
ADD COLUMN     "value" "InviteStatesValue" NOT NULL DEFAULT 'WAIT';

-- AlterTable
ALTER TABLE "member_roles" DROP COLUMN "role",
ADD COLUMN     "value" "MemberRolesValues" NOT NULL DEFAULT 'EDITOR';

-- AlterTable
ALTER TABLE "task_states" DROP COLUMN "state",
ADD COLUMN     "value" "TaskStatesValues" NOT NULL DEFAULT 'WAIT';

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "role_id" UUID NOT NULL;

-- CreateTable
CREATE TABLE "UserRole" (
    "id" UUID NOT NULL,
    "name" VARCHAR(20) NOT NULL,
    "value" "UserRoleValue" NOT NULL DEFAULT 'USER',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserRole_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "UserRole_value_key" ON "UserRole"("value");

-- CreateIndex
CREATE UNIQUE INDEX "invite_states_value_key" ON "invite_states"("value");

-- CreateIndex
CREATE UNIQUE INDEX "member_roles_value_key" ON "member_roles"("value");

-- CreateIndex
CREATE UNIQUE INDEX "task_states_value_key" ON "task_states"("value");

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "UserRole"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
