import { IsDateString, IsNotEmpty, IsOptional, IsUrl, Matches } from 'class-validator';

export class CreateUrlDto {
  @IsUrl()
  longUrl: string;

  @IsOptional()
  @Matches(/^[a-zA-Z0-9-_]{4,20}$/, { message: 'Slug inválido' })
  customSlug?: string;

  @IsOptional()
  @IsDateString()
  expiresAt?: string;

}
