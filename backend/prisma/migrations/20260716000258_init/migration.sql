/*
  Warnings:

  - The values [ONLINE,STRIPE] on the enum `PaymentOption` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "PaymentOption_new" AS ENUM ('PAY_IN_CAR', 'CARD', 'PAYPAL');
ALTER TABLE "Booking" ALTER COLUMN "paymentOption" TYPE "PaymentOption_new" USING ("paymentOption"::text::"PaymentOption_new");
ALTER TYPE "PaymentOption" RENAME TO "PaymentOption_old";
ALTER TYPE "PaymentOption_new" RENAME TO "PaymentOption";
DROP TYPE "public"."PaymentOption_old";
COMMIT;
