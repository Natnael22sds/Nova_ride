/*
  Warnings:

  - You are about to drop the column `destinationLatitude` on the `Booking` table. All the data in the column will be lost.
  - You are about to drop the column `destinationLongitude` on the `Booking` table. All the data in the column will be lost.
  - You are about to drop the column `pickupLatitude` on the `Booking` table. All the data in the column will be lost.
  - You are about to drop the column `pickupLongitude` on the `Booking` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Booking" DROP COLUMN "destinationLatitude",
DROP COLUMN "destinationLongitude",
DROP COLUMN "pickupLatitude",
DROP COLUMN "pickupLongitude";
