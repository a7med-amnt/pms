-- CreateTable
CREATE TABLE "sessions" (
    "id" UUID NOT NULL,
    "hashed_Refresh_token" TEXT NOT NULL,
    "user_id" UUID NOT NULL,
    "rotation" TIMESTAMP(3) NOT NULL,
    "ttl" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "sessions_id_key" ON "sessions"("id");

-- AddForeignKey
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
