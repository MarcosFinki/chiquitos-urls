'use client';

import { useState, useEffect, FormEvent } from 'react';
import { createUrl } from '@/lib/urls';
import { apiFetch } from '@/lib/apiFetch'; // solo para preview
import { useRouter } from 'next/navigation';

export default function UrlForm() {
  const [longUrl, setLongUrl] = useState('');
  const [useCustomSlug, setUseCustomSlug] = useState(false);
  const [preview, setPreview] = useState('');
  const [message, setMessage] = useState('');
  const router = useRouter();

  const baseUrl = 'https://chiquitos.dev/';

  // Preview automático si no hay slug personalizado
  useEffect(() => {
    if (!longUrl || useCustomSlug) return;

    const fetchPreviewSlug = async () => {
      try {
        const res = await apiFetch('/urls/preview', {
          method: 'POST',
          body: JSON.stringify({ longUrl }),
        });
        setPreview(res.previewSlug);
      } catch {
        setPreview('error');
      }
    };

    fetchPreviewSlug();
  }, [longUrl, useCustomSlug]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage('');

    try {
      const res = await createUrl(longUrl, useCustomSlug ? preview : undefined);

      // Si el usuario no está logueado → trial de 3h
      const isLoggedIn = typeof window !== 'undefined' && !!localStorage.getItem('token');
      const prefix = isLoggedIn
        ? 'Short URL: '
        : 'Trial version (valid 3 h): ';

      setMessage(`${prefix}${baseUrl}${res.shortUrl}`);

      // Limpio formulario
      setLongUrl('');
      setPreview('');
      setUseCustomSlug(false);
    } catch (err: unknown) {
      const text = err instanceof Error ? err.message : String(err);
      setMessage(`Error: ${text}`);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 w-full max-w-3xl">
      <input
        type="url"
        placeholder="Insert URL"
        value={longUrl}
        onChange={e => setLongUrl(e.target.value)}
        required
        className="w-full px-4 py-3 rounded-md bg-white text-[#46494C] placeholder-[#9B9B9B] focus:outline-none"
      />

      <div className="flex items-center gap-4 flex-wrap">
        <button
          type="submit"
          className="bg-[#46494C] text-white font-semibold px-4 py-3 rounded-md w-[20%] min-w-[100px] whitespace-nowrap"
        >
          Create
        </button>

        <div className="flex-1 flex items-center gap-2">
          <span className="text-[#46494C]">{baseUrl}</span>
          <input
            type="text"
            placeholder="slug"
            value={preview}
            onChange={e => setPreview(e.target.value)}
            disabled={!useCustomSlug}
            className="flex-1 min-w-[150px] px-4 py-3 rounded-md bg-white text-[#46494C] placeholder-[#9B9B9B] border border-[#ABABAB] focus:outline-none"
          />
        </div>

        <label className="flex items-center gap-2 text-[#46494C] ml-2">
          <input
            type="checkbox"
            checked={useCustomSlug}
            onChange={() => setUseCustomSlug(!useCustomSlug)}
          />
          <span className="ml-1">Custom slug</span>
        </label>
      </div>

      {message && (
        <p className="text-center text-[#46494C] mt-4">
          {message}
        </p>
      )}
    </form>
  );
}
