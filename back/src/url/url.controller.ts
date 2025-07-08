// src/url/url.controller.ts
import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Delete,
  UseGuards,
  Req,
} from '@nestjs/common';
import { UrlService } from './url.service';
import { CreateUrlDto } from './dto/create-url.dto';
import { AuthGuard } from '../auth/guards/auth.guard';
import { Public } from '../auth/decorators/public.decorator';
import { Request } from 'express';

@Controller('urls')
export class UrlController {
  constructor(private readonly urlService: UrlService) {}

  @Public()
  @Post()
  create(@Body() dto: CreateUrlDto, @Req() req: Request) {
    const userId = req.user?.['sub'];
    if (!userId) {
      return this.urlService.createNoLogin(dto);
    }
    return this.urlService.create(dto, userId);
  }

  @Public()
  @Post('preview')
  async generatePreview(@Body() body: { longUrl: string }) {
    const slug = await this.urlService.generateUniqueSlug();
    return { previewSlug: slug };
  }

  @UseGuards(AuthGuard)
  @Get('me')
  findMine(@Req() req: Request) {
    const userId = req.user?.['sub'];
    if (!userId) {
      throw new Error('User not authenticated');
    }
    return this.urlService.findMine(userId);
  }


    @UseGuards(AuthGuard)
    @Get('/:slug/clicks')
    getClicks(@Param('slug') slug: string, @Req() req: Request) {
        const userId = req.user?.['sub'];
        if (!userId) {
            throw new Error('User not authenticated');
        }
        return this.urlService.getClicks(slug, userId);
    }

    @UseGuards(AuthGuard)
    @Get('/:slug/summary')
    getClickSummary(@Param('slug') slug: string, @Req() req: Request) {
        const userId = req.user?.['sub'];
        if (!userId) {
            throw new Error('User not authenticated');
        }
        return this.urlService.getClickSummary(slug, userId);
    }




  @UseGuards(AuthGuard)
  @Delete('/:slug')
  delete(@Param('slug') slug: string, @Req() req: Request) {
    const userId = req.user?.['sub'];
    if (!userId) {
      throw new Error('User not authenticated');
    }
    return this.urlService.delete(slug, userId);
  }
}