// src/url/url.service.ts
import { Injectable, NotFoundException, ForbiddenException, ConflictException, GoneException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUrlDto } from './dto/create-url.dto';
import { customAlphabet, nanoid } from 'nanoid';
import { Request } from 'express';


@Injectable()
export class UrlService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateUrlDto, userId: number) {
    const slug = dto.customSlug || nanoid(6);

    const existing = await this.prisma.url.findUnique({ where: { slug } });
    if (existing) throw new ConflictException('El slug ya está en uso');

    const url = await this.prisma.url.create({
      data: {
        slug,
        longUrl: dto.longUrl,
        ownerId: userId,
      },
    });

    return {
      slug: url.slug,
      shortUrl: `https://chiquitos.dev/${url.slug}`,
    };
  }

   async generateUniqueSlug(): Promise<string> {
    const nanoid = customAlphabet('abcdefghijklmnopqrstuvwxyz0123456789', 6);
    let slug: string;
    let exists: boolean;

    do {
      slug = nanoid();
      const existing = await this.prisma.url.findUnique({ where: { slug } });
      exists = !!existing;
    } while (exists);

    return slug;
  }
  

   async createNoLogin(dto: CreateUrlDto) {
    const slug = dto.customSlug || nanoid(6);

    const existing = await this.prisma.url.findUnique({ where: { slug } });
    if (existing) throw new ConflictException('El slug ya está en uso');

    const url = await this.prisma.url.create({
      data: {
        slug,
        longUrl: dto.longUrl,
        expiresAt: new Date(Date.now() + 3 * 60 * 60 * 1000), // Expira en 3 horas
      },
    });

    return {
      slug: url.slug,
      shortUrl: `https://chiquitos.dev/${url.slug}`,
    };
  }

  async findMine(userId: number) {
    return this.prisma.url.findMany({
      where: { ownerId: userId },
      orderBy: { createdAt: 'desc' },
    });
  }


// Dentro de redirect()
async redirect(slug: string, req: Request) {
  const url = await this.prisma.url.findUnique({ where: { slug } });
  if (!url) throw new NotFoundException('URL no encontrada');

  if (url.expiresAt && new Date() > url.expiresAt) {
    throw new GoneException('URL expirada');
  }

  await this.prisma.url.update({
    where: { slug },
    data: { clickCount: { increment: 1 } },
  });

  await this.prisma.click.create({
    data: {
      urlId: url.id,
      ip: req.ip ?? '',
    },
  });

  return { longUrl: url.longUrl };
}

    async getClicks(slug: string, userId: number) {
    const url = await this.prisma.url.findUnique({
        where: { slug },
        include: { clicks: true },
    });
    if (!url) throw new NotFoundException('URL no encontrada');
    if (url.ownerId !== userId) throw new ForbiddenException('No autorizado');
    return url.clicks;
    }

    async getClickSummary(slug: string, userId: number) {
    const url = await this.prisma.url.findUnique({
        where: { slug },
        select: {
        slug: true,
        longUrl: true,
        createdAt: true,
        clickCount: true,
        },
    });
    if (!url) throw new NotFoundException('URL no encontrada');

    const ownerCheck = await this.prisma.url.findFirst({
        where: { slug, ownerId: userId },
    });
    if (!ownerCheck) throw new ForbiddenException('No autorizado');

    return {
        slug: url.slug,
        longUrl: url.longUrl,
        createdAt: url.createdAt,
        totalClicks: url.clickCount,
    };
    }




  async delete(slug: string, userId: number) {
    const url = await this.prisma.url.findUnique({ where: { slug } });
    if (!url) throw new NotFoundException('URL no encontrada');
    if (url.ownerId !== userId) throw new ForbiddenException('No autorizado');

    await this.prisma.url.delete({ where: { slug } });
    return { message: 'URL eliminada' };
  }
}