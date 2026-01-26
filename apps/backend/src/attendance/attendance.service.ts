import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { AttendanceStatus } from '@prisma/client';

@Injectable()
export class AttendanceService {
  constructor(private prisma: PrismaService) {}

  async markAttendance(employeeId: string, date: Date) {
    return this.prisma.attendanceDay.upsert({
      where: {
        employeeId_date: {
          employeeId,
          date,
        },
      },
      update: {
        status: AttendanceStatus.PRESENT,
      },
      create: {
        employeeId,
        date,
        status: AttendanceStatus.PRESENT,
      },
    });
  }

  async listAttendance(employeeId: string) {
    return this.prisma.attendanceDay.findMany({
      where: { employeeId },
    });
  }
}
