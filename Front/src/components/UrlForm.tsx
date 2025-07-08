'use client';

import { useState, useEffect } from 'react';
import { apiFetch } from '@/lib/apiFetch';
import { useRouter } from 'next/navigation';

export default function UrlForm() {
  const [longUrl, setLongUrl] = useState('');
  const [useCustomSlug, setUseCustomSlug] = useState(false);
  const [preview, setPreview] = useState('');
  const [message, setMessage] = useState('');
  const router = useRouter();

  const baseUrl = 'https://chiquitos.dev/';

  // 🔁 Pide al backend un slug real cuando cambia la URL
  useEffect(() => {
    const fetchPreviewSlug = async () => {
      if (longUrl && !useCustomSlug) {
        try {
          const res = await apiFetch('/urls/preview', {
            method: 'POST',
            body: JSON.stringify({ longUrl }),
          });
          setPreview(res.previewSlug);
        } catch (err: any) {
          setPreview('error');
        }
      }
    };

    fetchPreviewSlug();
  }, [longUrl, useCustomSlug]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const data = await apiFetch('/urls', {
        method: 'POST',
        body: JSON.stringify({
          longUrl,
          customSlug: useCustomSlug ? preview : undefined,
        }),
      });

      const finalSlug = data.slug || preview;

      if (localStorage.getItem('token')) {
        setMessage(`Short URL: ${baseUrl}${finalSlug}`);
      } else {
        setMessage(`Trial version (valid 3h): ${baseUrl}${finalSlug}`);
      }

      setLongUrl('');
      setPreview('');
    } catch (err: any) {
      setMessage(`Error: ${err.message}`);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 w-full max-w-3xl">
      {/* URL input */}
      <input
        type="url"
        placeholder="Insert URL"
        value={longUrl}
        onChange={e => setLongUrl(e.target.value)}
        required
        className="w-full px-4 py-3 rounded-md bg-white text-[#46494C] placeholder-[#9B9B9B] focus:outline-none"
      />

      {/* Buttons and custom slug */}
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

      {/* Message display */}
      {message && (
        <p className="text-center text-[#46494C] mt-4">
          {message}
        </p>
      )}
    </form>
  );
}
