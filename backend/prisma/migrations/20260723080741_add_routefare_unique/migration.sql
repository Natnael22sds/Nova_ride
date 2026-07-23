/*
  Warnings:

  - A unique constraint covering the columns `[pickupAddress,destinationAddress]` on the table `RouteFare` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "RouteFare_pickupAddress_destinationAddress_key" ON "RouteFare"("pickupAddress", "destinationAddress");
