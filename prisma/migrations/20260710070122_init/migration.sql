/*
  Warnings:

  - You are about to drop the column `balance` on the `Master` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `Master` DROP COLUMN `balance`,
    ADD COLUMN `subscriptionExpiresAt` DATETIME(3) NULL;
