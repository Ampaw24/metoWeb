// components/Footer.tsx
// Text comes from constants/content.ts

import { FOOTER } from "../constants/content";

export default function Footer() {
  return (
    <footer className="text-center text-gray-600 text-sm py-8 border-t border-gray-800">
      {FOOTER.text}
    </footer>
  );
}
