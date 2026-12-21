import { Body, Controller, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { IsString } from 'class-validator';
import { Request } from 'express';
import { AuthGuard } from '../common/guards/auth.guard';
import { Roles } from '../common/guards/roles.guard';
import { PrismaService } from '../prisma/prisma.service';

class SubmitMarketplaceDto {
  @IsString()
  slug: string;

  @IsString()
  name: string;

  @IsString()
  itemType: string;

  @IsString()
  compatibility: string;
}

class CreateReleaseDto {
  @IsString()
  productSlug: string;

  @IsString()
  version: string;

  @IsString()
  channel: string;

  @IsString()
  os: string;

  @IsString()
  filename: string;

  @IsString()
  sha256: string;
}

class SubmitComplaintDto {
  @IsString()
  claimant: string;

  @IsString()
  contact: string;

  @IsString()
  targetRef: string;

  @IsString()
  claimType: string;

  @IsString()
  details: string;
}

interface AuthedRequest extends Request {
  user: { sub: string };
}

@Controller('ecosystem')
export class EcosystemController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('releases')
  listReleases() {
    return this.prisma.releaseArtifact.findMany({ orderBy: { createdAt: 'desc' } });
  }

  @UseGuards(AuthGuard)
  @Roles('ADMIN', 'FOUNDER')
  @Post('releases')
  createRelease(@Body() dto: CreateReleaseDto) {
    return this.prisma.releaseArtifact.create({
      data: { ...dto, permissions: [], limitations: [] }
    });
  }

  @Get('marketplace')
  listMarketplace() {
    return this.prisma.marketplaceItem.findMany({
      where: { isDisabled: false, scanStatus: 'PASSED' },
      orderBy: { createdAt: 'desc' }
    });
  }

  @UseGuards(AuthGuard)
  @Post('marketplace')
  submitMarketplace(@Req() req: AuthedRequest, @Body() dto: SubmitMarketplaceDto) {
    return this.prisma.marketplaceItem.create({
      data: { ...dto, creatorId: req.user.sub, scanStatus: 'PENDING' }
    });
  }

  @UseGuards(AuthGuard)
  @Roles('ADMIN', 'MODERATOR', 'FOUNDER')
  @Patch('marketplace/:id/disable')
  disableMarketplaceItem(@Param('id') id: string) {
    return this.prisma.marketplaceItem.update({
      where: { id },
      data: { isDisabled: true, scanStatus: 'DISABLED' }
    });
  }

  @Post('legal/complaints')
  submitComplaint(@Body() dto: SubmitComplaintDto) {
    return this.prisma.ipComplaint.create({ data: dto });
  }
}
