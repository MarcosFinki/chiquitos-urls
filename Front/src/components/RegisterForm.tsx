'use client';
import { useState } from 'react';
import { register } from '@/lib/auth';

export default function RegisterForm({ onSuccess }: { onSuccess?: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      await register(email, password);
      onSuccess?.();
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError(String(err));
      }
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
        className="w-full px-4 py-3 rounded-md bg-white border border-[#ABABAB] placeholder-[#9B9B9B] focus:outline-none"
      />
      <input
        type="password"
        placeholder="Create a password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        required
        className="w-full px-4 py-3 rounded-md bg-white border border-[#ABABAB] placeholder-[#9B9B9B] focus:outline-none"
      />
      <input
        type="password"
        placeholder="Confirm your password"
        value={confirm}
        onChange={e => setConfirm(e.target.value)}
        required
        className="w-full px-4 py-3 rounded-md bg-white border border-[#ABABAB] placeholder-[#9B9B9B] focus:outline-none"
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
      <button
        type="submit"
        className="w-full bg-[#46494C] text-white py-3 rounded-md font-semibold hover:bg-[#3a3b3d] transition"
      >
        Register
      </button>
    </form>
  );
}
