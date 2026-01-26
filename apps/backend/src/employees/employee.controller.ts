import { Controller, Post, Body, Get } from '@nestjs/common';
import { EmployeeService } from './employee.service';

@Controller('employees')
export class EmployeeController {
  constructor(private employeeService: EmployeeService) {}

  @Post()
  createEmployee(@Body() body: { name: string; code: string; clientId: string }) {
    return this.employeeService.createEmployee(body);
  }

  @Get()
  listEmployees() {
    return this.employeeService.listEmployees();
  }
}
