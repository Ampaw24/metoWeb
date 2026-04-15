// app/login/page.tsx
// Text comes from constants/content.ts

import Link from "next/link";
import { APP_NAME, LOGIN } from "../constants/content";

export default function Login() {
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 w-full max-w-md">

        <div className="text-center mb-8">
          <span className="text-2xl font-bold text-indigo-400">{APP_NAME}</span>
          <h1 className="text-xl font-semibold mt-2">{LOGIN.title}</h1>
          <p className="text-gray-400 text-sm mt-1">{LOGIN.subtitle}</p>
        </div>

        <form className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm text-gray-400">{LOGIN.emailLabel}</label>
            <input
              type="email"
              placeholder={LOGIN.emailPlaceholder}
              className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm text-gray-400">{LOGIN.passwordLabel}</label>
            <input
              type="password"
              placeholder="••••••••"
              className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-lg transition mt-2"
          >
            {LOGIN.submitButton}
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-6">
          {LOGIN.noAccount}{" "}
          <Link href="/" className="text-indigo-400 hover:underline">
            {LOGIN.backHome}
          </Link>
        </p>

      </div>
    </div>
  );
}
