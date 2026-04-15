// components/Navbar.tsx
// Text comes from constants/content.ts — edit wording there, not here

import Link from "next/link";
import { APP_NAME, NAV } from "../constants/content";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5 border-b border-gray-800">
      <span className="text-xl font-bold text-indigo-400">{APP_NAME}</span>

      <div className="flex items-center gap-8 text-sm text-gray-400">
        <Link href="#features" className="hover:text-white transition">{NAV.features}</Link>
        <Link href="#pricing" className="hover:text-white transition">{NAV.pricing}</Link>
        <Link href="/login" className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg transition">
          {NAV.login}
        </Link>
      </div>
    </nav>
  );
}
