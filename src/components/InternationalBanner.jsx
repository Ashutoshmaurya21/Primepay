import React from "react";
import {
  DollarSign,
  Euro,
  PoundSterling,
  JapaneseYen
} from "lucide-react";

export default function InternationalBanner() {
  return (
    <div className="w-full bg-[#f0dac3] py-3">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* TEXT SECTION */}
        <div className="flex items-center gap-3 flex-wrap md:flex-nowrap">

          {/* Left Heading */}
          <span className="text-lg md:text-2xl font-semibold text-gray-900">
            Accept <span className="text-orange-600">International Payments</span>
          </span>

          {/* Vertical Divider */}
          <span className="hidden md:block w-[0.5] h-6 bg-gray-300"></span>

          {/* Description */}
          <span className="text-gray-700 text-sm md:text-base">
            Global cards, Apple Pay, bank transfers. Low fees, local support.
          </span>

        </div>

        {/* SIGNUP BUTTON */}
        <button className="bg-white border border-gray-300 text-orange-600 px-4 py-2 rounded shadow-sm hover:bg-gray-100 transition">
          Sign Up Now
        </button>

        {/* CURRENCY ICONS */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-green-200 flex items-center justify-center">
            <PoundSterling size={20} />
          </div>
          <div className="w-10 h-10 rounded-full bg-blue-200 flex items-center justify-center">
            <Euro size={20} />
          </div>
          <div className="w-10 h-10 rounded-full bg-blue-300 flex items-center justify-center">
            <DollarSign size={20} />
          </div>
          <div className="w-10 h-10 rounded-full bg-blue-200 flex items-center justify-center">
            <JapaneseYen size={20} />
          </div>
          <div className="w-10 h-10 rounded-full bg-green-200 flex items-center justify-center font-bold">
            A$
          </div>
        </div>

      </div>
    </div>
  );
}
