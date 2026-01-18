// src/lib/urls.ts
import { apiFetch } from './apiFetch';

export interface Url {
  id: number;
  longUrl: string;
  shortUrl: string;
  createdAt: string;
  expiresAt?: string;
}

export interface CreateUrlResponse {
  shortUrl: string;
  longUrl: string;
  expiresAt?: string;
}

export async function getUrls(): Promise<Url[]> {
  const data = await apiFetch('/urls', {
    method: 'GET',
  });
  return data.urls;
}

export async function createUrl(
  longUrl: string,
  customSlug?: string
): Promise<CreateUrlResponse> {
  const body: any = { longUrl };
  if (customSlug) body.customSlug = customSlug;

  const data = await apiFetch('/urls', {
    method: 'POST',
    body: JSON.stringify(body),
  });
  return {
    shortUrl: data.shortUrl,
    longUrl: data.longUrl,
    expiresAt: data.expiresAt,
  };
}
