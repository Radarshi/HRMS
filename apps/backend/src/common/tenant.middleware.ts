import { Injectable, NestMiddleware, ForbiddenException, BadRequestException } from '@nestjs/common';

@Injectable()
export class TenantMiddleware implements NestMiddleware {
  use(req: any, res: any, next: () => void) {
    const clientId = req.headers['x-client-id'];
    if (!clientId) throw new BadRequestException('x-client-id required');
    req.clientId = clientId;
    next();
  }
}
