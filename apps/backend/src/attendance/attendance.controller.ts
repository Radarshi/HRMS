import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { AttendanceService } from './attendance.service';

@Controller('attendance')
export class AttendanceController {
  constructor(private service: AttendanceService) {}

  @Post()
  mark(@Body() body: { employeeId: string; date: string }) {
    return this.service.markAttendance(body.employeeId, new Date(body.date));
  }

  @Get(':employeeId')
  list(@Param('employeeId') employeeId: string) {
    return this.service.listAttendance(employeeId);
  }
}
