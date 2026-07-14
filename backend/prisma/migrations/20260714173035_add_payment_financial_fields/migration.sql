/*
  Warnings:

  - You are about to drop the column `paypalFee` on the `Payment` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Payment" DROP COLUMN "paypalFee",
ADD COLUMN     "gatewayFee" DECIMAL(65,30),
ADD COLUMN     "netAmount" DECIMAL(65,30);
