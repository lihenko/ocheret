/*
  Warnings:

  - A unique constraint covering the columns `[telegramId]` on the table `Master` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX `Master_telegramId_region_key` ON `Master`;

-- AlterTable
ALTER TABLE `Master` ADD COLUMN `balance` INTEGER NOT NULL DEFAULT 0;

-- CreateIndex
CREATE UNIQUE INDEX `Master_telegramId_key` ON `Master`(`telegramId`);
