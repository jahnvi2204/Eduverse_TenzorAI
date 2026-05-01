-- CreateTable
CREATE TABLE "University" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "program" TEXT NOT NULL,
    "annualFeeInr" INTEGER NOT NULL,
    "admitScore" REAL NOT NULL,
    "roiIndex" REAL NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "StudentProfile" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "firstName" TEXT NOT NULL,
    "email" TEXT,
    "goal" TEXT NOT NULL,
    "targetCountries" TEXT NOT NULL,
    "cgpa" REAL NOT NULL,
    "intake" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "LoanApplication" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "profileId" TEXT,
    "principalInr" INTEGER NOT NULL,
    "ratePct" REAL NOT NULL,
    "tenureMonths" INTEGER NOT NULL,
    "emiInr" INTEGER NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'indicative',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE INDEX "University_country_idx" ON "University"("country");

-- CreateIndex
CREATE INDEX "University_admitScore_idx" ON "University"("admitScore");
