// components/Hero.tsx
// Uses a background image from the /public folder
// The dark overlay on top makes the white text easy to read

import Link from "next/link";
import Image from "next/image";
import { HERO } from "../constants/content";

export default function Hero() {
  return (
    // "relative" means child elements can be positioned on top of each other
    <section className="relative flex flex-col items-center justify-center text-center flex-1 px-6 py-24 overflow-hidden">

      {/* ── BACKGROUND IMAGE ── */}
      {/* fill = stretch to cover the whole section */}
      {/* object-cover = crop the image nicely without stretching */}
      {/* Replace "hero-bg.jpg" with your own image file placed in the /public folder */}
      {/* <Image
        src="/hero-bg.jpg"
        alt="Hero background"
        fill
        className="object-cover"
        priority
      /> */}

      {/* ── DARK OVERLAY ── */}
      {/* This sits on top of the image to darken it so text is readable */}
      {/* Change opacity-60 to opacity-40 for lighter or opacity-80 for darker */}
      <div className="absolute inset-0 bg-black opacity-60" />

      {/* ── CONTENT ── */}
      {/* "relative z-10" makes this sit ON TOP of the image and overlay */}
      <div className="relative z-10 flex flex-col items-center">

        <span className="text-xs bg-indigo-950 text-indigo-300 border border-indigo-800 px-3 py-1 rounded-full mb-6">
          {HERO.badge}
        </span>

        <h1 className="text-5xl font-extrabold leading-tight max-w-2xl mb-6">
          {HERO.headline}{" "}
          <span className="text-indigo-400">{HERO.headlineHighlight}</span>
        </h1>

        <p className="text-gray-300 text-lg max-w-xl mb-10">
          {HERO.subheading}
        </p>

        <div className="flex gap-4">
          <Link href="/login" className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-6 py-3 rounded-lg transition">
            {HERO.primaryButton}
          </Link>
          <Link href="#features" className="border border-gray-400 hover:border-white text-white px-6 py-3 rounded-lg transition">
            {HERO.secondaryButton}
          </Link>
        </div>

      </div>
    </section>
  );
}
