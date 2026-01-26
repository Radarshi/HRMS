import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { LeaveService } from './leave.service';

@Controller('leaves')
export class LeaveController {
  constructor(private leaveService: LeaveService) {}

  @Post()
  applyLeave(@Body() body: {
    employeeId: string;
    leaveTypeId: string;
    startDate: string;
    endDate: string;
  }) {
    return this.leaveService.applyLeave({
      employeeId: body.employeeId,
      leaveTypeId: body.leaveTypeId,
      startDate: new Date(body.startDate),
      endDate: new Date(body.endDate),
    });
  }

  @Get(':employeeId')
  listLeaves(@Param('employeeId') employeeId: string) {
    return this.leaveService.listLeaves(employeeId);
  }
}
