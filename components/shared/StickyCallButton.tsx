"use client";

import { Phone } from "lucide-react";
import { COMPANY } from "@/lib/constants";

export default function StickyCallButton() {
  return (
    <a
      href={`tel:${COMPANY.phoneRaw}`}
      className="fixed bottom-6 right-6 z-50 md:hidden flex items-center justify-center w-14 h-14 bg-brand-green text-white rounded-full shadow-lg hover:bg-brand-green-dark transition-colors animate-pulse hover:animate-none"
      aria-label={`Call ${COMPANY.phone}`}
    >
      <Phone className="w-6 h-6" />
    </a>
  );
}
