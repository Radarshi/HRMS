import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { ClientModule } from './clients/client.module';
import { UserModule } from './users/user.module';
import { TenantMiddleware } from './common/tenant.middleware';
import { EmployeeModule } from './employees/employee.module'; 
import { AttendanceModule } from './attendance/attendance.module';
import { LeaveModule } from './leaves/leave.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    ClientModule,
    UserModule,
    TenantMiddleware,
    EmployeeModule,
    AttendanceModule,
    LeaveModule,
  ],
})

export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(TenantMiddleware).forRoutes('*');
  }
}
