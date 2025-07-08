'use client';

import { useState } from 'react';
import { Menu } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-[#E2E2E2] border-b border-[#46494C] shadow-sm h-[110px]">
      <div className="max-w-7xl mx-auto px-4 py-4 h-full flex items-center justify-between relative">
        

        {/* Título centrado */}
        <h1 className="absolute left-1/2 transform -translate-x-1/2 text-[#ABABAB] text-[36px] font-semibold whitespace-nowrap">
          Chiquito&apos;s Urls
        </h1>

        {/* Menú hamburguesa */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="ml-auto text-[#46494C] p-2 z-10"
        >
          <Menu size={28} />
        </button>

        {/* Menú desplegable */}
        {menuOpen && (
          <div className="absolute top-full right-4 mt-2 bg-white shadow-lg rounded-md w-40 p-2 z-50">
            <ul className="space-y-2">
              <li>
                <Link href="/login" className="block text-sm text-[#46494C] hover:underline">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/register" className="block text-sm text-[#46494C] hover:underline">
                  Register
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}