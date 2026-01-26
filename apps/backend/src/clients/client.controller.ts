import { Controller, Post, Get, Body, UseGuards } from '@nestjs/common';
import { ClientService } from './client.service';
import { Role } from '@prisma/client';
import { Roles } from '../common/roles.decorator';
import { RolesGuard } from '../common/roles.guard';
import { JwtAuthGuard } from '../common/jwt-auth.guard';

@Controller('clients')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ClientController {
  constructor(private clientService: ClientService) {}

  @Post()
  @Roles(Role.SUPER_ADMIN)
  createClient(
    @Body() body: { name: string; code: string },
  ) {
    return this.clientService.createClient(body);
  }

  @Get()
  @Roles(Role.SUPER_ADMIN)
  listClients() {
    return this.clientService.listClients();
  }
}
