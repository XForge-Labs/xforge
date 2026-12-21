import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { IsBoolean, IsOptional, IsString, MinLength } from 'class-validator';
import { Request } from 'express';
import { AuthGuard } from '../common/guards/auth.guard';
import { Roles } from '../common/guards/roles.guard';
import { PrismaService } from '../prisma/prisma.service';

class CreateCategoryDto {
  @IsString()
  slug: string;

  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsBoolean()
  isGameSpecific?: boolean;
}

class CreatePostDto {
  @IsString()
  categoryId: string;

  @IsString()
  @MinLength(3)
  title: string;

  @IsString()
  @MinLength(5)
  body: string;
}

class CreateReportDto {
  @IsString()
  targetType: string;

  @IsString()
  targetId: string;

  @IsString()
  reason: string;
}

interface AuthedRequest extends Request {
  user: { sub: string; role: string };
}

@Controller('hub')
export class HubController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('categories')
  listCategories() {
    return this.prisma.communityCategory.findMany({ orderBy: { name: 'asc' } });
  }

  @UseGuards(AuthGuard)
  @Roles('ADMIN', 'COMMUNITY_MANAGER', 'FOUNDER')
  @Post('categories')
  createCategory(@Body() dto: CreateCategoryDto) {
    return this.prisma.communityCategory.create({ data: dto });
  }

  @Get('posts')
  listPosts() {
    return this.prisma.communityPost.findMany({
      include: { category: true },
      orderBy: { createdAt: 'desc' },
      take: 50
    });
  }

  @UseGuards(AuthGuard)
  @Post('posts')
  createPost(@Req() req: AuthedRequest, @Body() dto: CreatePostDto) {
    return this.prisma.communityPost.create({
      data: { ...dto, authorId: req.user.sub }
    });
  }

  @UseGuards(AuthGuard)
  @Post('posts/:id/comments')
  addComment(@Req() req: AuthedRequest, @Param('id') postId: string, @Body('body') body: string) {
    return this.prisma.communityComment.create({
      data: { postId, authorId: req.user.sub, body }
    });
  }

  @UseGuards(AuthGuard)
  @Post('reports')
  reportContent(@Req() req: AuthedRequest, @Body() dto: CreateReportDto) {
    return this.prisma.contentReport.create({
      data: { ...dto, reporterId: req.user.sub }
    });
  }
}
