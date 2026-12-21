import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { IsString } from 'class-validator';
import { AuthGuard } from '../common/guards/auth.guard';
import { Roles } from '../common/guards/roles.guard';
import { PrismaService } from '../prisma/prisma.service';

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

  @Post('legal/complaints')
  submitComplaint(@Body() dto: SubmitComplaintDto) {
    return this.prisma.ipComplaint.create({ data: dto });
  }
}
