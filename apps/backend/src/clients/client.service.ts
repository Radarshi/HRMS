import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ClientService {
  constructor(private prisma: PrismaService) {}

  createClient(data: { name: string; code: string }) {
    return this.prisma.client.create({
      data,
    });
  }

  getClientById(id: string) {
    return this.prisma.client.findUnique({
      where: { id },
    });
  }

  listClients() {
    return this.prisma.client.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }
}
