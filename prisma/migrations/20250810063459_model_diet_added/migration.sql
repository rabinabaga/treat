-- CreateEnum
CREATE TYPE "public"."FOOD_UNIT" AS ENUM ('parts', 'portion', 'piece', 'ml', 'glass', 'liter');

-- CreateEnum
CREATE TYPE "public"."FOOD_CATEGORY" AS ENUM ('junk_food', 'fiber');

-- CreateTable
CREATE TABLE "public"."Diet" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "quantity" DOUBLE PRECISION NOT NULL,
    "unit" "public"."FOOD_UNIT" NOT NULL,
    "parentCategory" "public"."FOOD_CATEGORY",

    CONSTRAINT "Diet_pkey" PRIMARY KEY ("id")
);
