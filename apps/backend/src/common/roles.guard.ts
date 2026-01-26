import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PrismaService } from '../../prisma/prisma.service';
import { ROLES_KEY } from './roles.decorator';
import { AsyncContext } from './async-context';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const roles = this.reflector.getAllAndOverride(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!roles) return true;

    const request = context.switchToHttp().getRequest();
    const user = request.user;
    const clientId = AsyncContext.getClientId();

    if (!user || !clientId) return false;

    const mapping = await this.prisma.userClient.findUnique({
      where: {
        userId_clientId: {
          userId: user.id,
          clientId,
        },
      },
    });

    return !!mapping && roles.includes(mapping.role);
  }
}
