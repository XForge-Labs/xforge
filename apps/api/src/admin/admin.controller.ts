import { Body, Controller, Get, Param, Patch, UseGuards } from '@nestjs/common';
import { IsBoolean, IsString } from 'class-validator';
import { AuthGuard } from '../common/guards/auth.guard';
import { Roles } from '../common/guards/roles.guard';
import { PrismaService } from '../prisma/prisma.service';

class ToggleFlagDto {
  @IsBoolean()
  enabled: boolean;

  @IsString()
  description: string;
}

@Controller('admin')
@UseGuards(AuthGuard)
@Roles('ADMIN', 'FOUNDER', 'MODERATOR')
export class AdminController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('overview')
  async overview() {
    const [users, reports, complaints, marketplaceItems, flags] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.contentReport.count({ where: { status: 'OPEN' } }),
      this.prisma.ipComplaint.count({ where: { status: 'SUBMITTED' } }),
      this.prisma.marketplaceItem.count(),
      this.prisma.featureFlag.findMany({ orderBy: { key: 'asc' } })
    ]);
    return { users, openReports: reports, openComplaints: complaints, marketplaceItems, flags };
  }

  @Get('audit-logs')
  auditLogs() {
    return this.prisma.auditLog.findMany({ orderBy: { createdAt: 'desc' }, take: 100 });
  }

  @Get('complaints')
  complaints() {
    return this.prisma.ipComplaint.findMany({ orderBy: { createdAt: 'desc' } });
  }

  @Patch('flags/:key')
  upsertFlag(@Param('key') key: string, @Body() dto: ToggleFlagDto) {
    return this.prisma.featureFlag.upsert({
      where: { key },
      update: { enabled: dto.enabled, description: dto.description },
      create: { key, enabled: dto.enabled, description: dto.description }
    });
  }
}
