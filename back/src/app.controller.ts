import { Controller, Get, Param, Req, Res } from '@nestjs/common';
import { Request, Response } from 'express';
import { AppService } from './app.service';
import { Public } from './auth/decorators/public.decorator';
import { UrlService } from './url/url.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly urlService: UrlService
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Public()
  @Get('/:slug')
  async redirect(@Param('slug') slug: string, @Res() res: Response, @Req() req: Request) {
    const result = await this.urlService.redirect(slug, req);
    return res.redirect(result.longUrl);
  }

}
