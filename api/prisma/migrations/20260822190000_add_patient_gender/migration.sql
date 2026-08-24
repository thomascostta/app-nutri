-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('F', 'M');

-- AlterTable
ALTER TABLE "Patient" ADD COLUMN "gender" "Gender" NOT NULL DEFAULT 'F';

-- Drop default after backfill (new rows must set gender explicitly via app)
ALTER TABLE "Patient" ALTER COLUMN "gender" DROP DEFAULT;
