/*
  Warnings:

  - A unique constraint covering the columns `[completeToken]` on the table `Booking` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Booking" ADD COLUMN     "completeToken" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Booking_completeToken_key" ON "Booking"("completeToken");
