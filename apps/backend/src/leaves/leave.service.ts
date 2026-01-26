import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { LeaveStatus } from '@prisma/client';

@Injectable()
export class LeaveService {
  constructor(private prisma: PrismaService) {}

  async applyLeave(data: {
    employeeId: string;
    leaveTypeId: string;
    startDate: Date;
    endDate: Date;
  }) {
    return this.prisma.leaveRequest.create({
      data: {
        employeeId: data.employeeId,
        leaveTypeId: data.leaveTypeId,
        startDate: data.startDate,
        endDate: data.endDate,
        status: LeaveStatus.APPLIED,
      },
    });
  }

  listLeaves(employeeId: string) {
    return this.prisma.leaveRequest.findMany({
      where: { employeeId },
    });
  }
}
