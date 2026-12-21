import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { AdminController } from './admin/admin.controller';
import { AuthModule } from './auth/auth.module';
import { RateLimitGuard } from './common/guards/rate-limit.guard';
import { RolesGuard } from './common/guards/roles.guard';
import { ConsentModule } from './consent/consent.module';
import { EcosystemController } from './ecosystem/ecosystem.controller';
import { HealthController } from './health/health.controller';
import { HubController } from './hub/hub.controller';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, AuthModule, ConsentModule],
  controllers: [HealthController, HubController, EcosystemController, AdminController],
  providers: [
    { provide: APP_GUARD, useClass: RateLimitGuard },
    { provide: APP_GUARD, useClass: RolesGuard }
  ]
})
export class AppModule {}
