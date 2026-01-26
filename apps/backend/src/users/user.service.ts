import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  createUser(data: { email: string; password: string }) {
    return this.prisma.user.create({ data });
  }

  listUsers() {
    return this.prisma.user.findMany();
  }
}
