import React from "react";
import { Clock, Headphones, ShieldCheck } from "lucide-react";

function Header() {
  return (
    // --- Header Component ---
    <div className="relative bg-[#013B6B] text-white text-[11px] font-semibold tracking-[0.04em] px-4 sm:px-6 py-2 border-b border-white/15">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <ShieldCheck size={15} className="text-[#FBA71C] shrink-0" />
          <span className="text-white">
            Authorized Ethio Telecom Master Agent | 800+ Nationwide Branches
            Across Ethiopia
          </span>
        </div>
        <div className="hidden md:flex items-center gap-4 text-white">
          <span className="flex items-center gap-1.5">
            <Headphones size={14} className="text-[#FBA71C]" />
            8520 /+251 114 45 57 11
          </span>
          <span className="h-3 w-px bg-white/25" />
          <span className="flex items-center gap-1.5">
            <Clock size={14} className="text-[#FBA71C]" />
            Mon - Fri: 8:00 AM - 5:00 PM || Sat: 8:00 AM - 12:00 PM
          </span>
        </div>
      </div>
    </div>
  );
}

export default Header;