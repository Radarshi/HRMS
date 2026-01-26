import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class EmployeeService {
  constructor(private prisma: PrismaService) {}

  createEmployee(data: { name: string; code: string; clientId: string }) {
    return this.prisma.employee.create({ data });
  }

  listEmployees() {
    return this.prisma.employee.findMany();
  }
}
