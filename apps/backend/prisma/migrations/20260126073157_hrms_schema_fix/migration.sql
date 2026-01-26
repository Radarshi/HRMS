/*
  Warnings:

  - The values [PENDING,HALF_DAY] on the enum `AttendanceStatus` will be removed. If these variants are still used in the database, this will fail.
  - The values [CANCELLED,EXPIRED] on the enum `LeaveStatus` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `isLate` on the `AttendanceDay` table. All the data in the column will be lost.
  - You are about to drop the column `totalMinutes` on the `AttendanceDay` table. All the data in the column will be lost.
  - You are about to drop the column `isActive` on the `Client` table. All the data in the column will be lost.
  - You are about to drop the column `isActive` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `days` on the `LeaveRequest` table. All the data in the column will be lost.
  - You are about to drop the column `isActive` on the `User` table. All the data in the column will be lost.
  - You are about to drop the `ApprovalRequest` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `AttendanceCycle` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `AttendancePunch` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Holiday` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `HolidayCalendar` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `LeaveBalance` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `OvertimeRequest` table. If the table is not empty, all the data it contains will be lost.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "AttendanceStatus_new" AS ENUM ('PRESENT', 'ABSENT');
ALTER TABLE "AttendanceDay" ALTER COLUMN "status" TYPE "AttendanceStatus_new" USING ("status"::text::"AttendanceStatus_new");
ALTER TYPE "AttendanceStatus" RENAME TO "AttendanceStatus_old";
ALTER TYPE "AttendanceStatus_new" RENAME TO "AttendanceStatus";
DROP TYPE "AttendanceStatus_old";
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "LeaveStatus_new" AS ENUM ('APPLIED', 'APPROVED', 'REJECTED');
ALTER TABLE "LeaveRequest" ALTER COLUMN "status" TYPE "LeaveStatus_new" USING ("status"::text::"LeaveStatus_new");
ALTER TYPE "LeaveStatus" RENAME TO "LeaveStatus_old";
ALTER TYPE "LeaveStatus_new" RENAME TO "LeaveStatus";
DROP TYPE "LeaveStatus_old";
COMMIT;

-- AlterTable
ALTER TABLE "AttendanceDay" DROP COLUMN "isLate",
DROP COLUMN "totalMinutes";

-- AlterTable
ALTER TABLE "Client" DROP COLUMN "isActive";

-- AlterTable
ALTER TABLE "Employee" DROP COLUMN "isActive";

-- AlterTable
ALTER TABLE "LeaveRequest" DROP COLUMN "days",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "User" DROP COLUMN "isActive";

-- DropTable
DROP TABLE "ApprovalRequest";

-- DropTable
DROP TABLE "AttendanceCycle";

-- DropTable
DROP TABLE "AttendancePunch";

-- DropTable
DROP TABLE "Holiday";

-- DropTable
DROP TABLE "HolidayCalendar";

-- DropTable
DROP TABLE "LeaveBalance";

-- DropTable
DROP TABLE "OvertimeRequest";

-- DropEnum
DROP TYPE "ApprovalStatus";

-- DropEnum
DROP TYPE "ApprovalType";

-- DropEnum
DROP TYPE "LocationType";

-- AddForeignKey
ALTER TABLE "UserClient" ADD CONSTRAINT "UserClient_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserClient" ADD CONSTRAINT "UserClient_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Client"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Employee" ADD CONSTRAINT "Employee_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Client"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AttendanceDay" ADD CONSTRAINT "AttendanceDay_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "Employee"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LeaveType" ADD CONSTRAINT "LeaveType_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Client"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LeaveRequest" ADD CONSTRAINT "LeaveRequest_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "Employee"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LeaveRequest" ADD CONSTRAINT "LeaveRequest_leaveTypeId_fkey" FOREIGN KEY ("leaveTypeId") REFERENCES "LeaveType"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
