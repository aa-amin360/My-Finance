/*
  Warnings:

  - You are about to alter the column `settledAmount` on the `Obligation` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `Decimal(14,2)`.

*/
-- AlterTable
ALTER TABLE "public"."Obligation" ALTER COLUMN "settledAmount" SET DATA TYPE DECIMAL(14,2);
