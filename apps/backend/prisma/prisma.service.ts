import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { AsyncContext } from '../../backend/src/common/async-context';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy {

  async onModuleInit() {
    await this.$connect();

    this.$use(async (params, next) => {
      const clientId = AsyncContext.getClientId();

      const tenantModels = [
        'Employee',
        'Attendance',
        'Leave',
        'Shift',
        'Holiday',
      ];

      if (clientId && tenantModels.includes(params.model ?? '')) {
        if (params.action === 'findMany') {
          params.args.where = {
            ...params.args.where,
            clientId,
          };
        }

        if (params.action === 'create') {
          params.args.data = {
            ...params.args.data,
            clientId,
          };
        }
      }

      return next(params);
    });
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
