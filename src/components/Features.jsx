import React from "react";
import { Globe, ArrowRight } from "lucide-react";

export default function Features() {
  return (
    <div className="w-full bg-[#F5F7FA] py-20">
      <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12">
        We have innovated at every instance, creating a disruption.
      </h2>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6 px-4">

        {/* LEFT CARD */}
        <div className="bg-white border border-orange-500 rounded-xl p-8 shadow-sm hover:shadow-md transition-all">
          <p className="text-sm text-gray-600 mb-3">MoneySaver Export Account</p>

          <h3 className="text-4xl font-bold text-orange-600 leading-snug mb-6">
            Open a virtual account in 200+ countries,
            save up to 50% on international bank transfer charges.
            Receive ACH/SWIFT/SEPA/BACS payments
          </h3>

          <p className="text-gray-600 mb-6">
            Receive international wire transfers with ease with a smart account
          </p>

          <div className="flex gap-4">
            <button className="bg-orange-600 text-white px-5 py-2 rounded-md flex items-center gap-2">
              Sign Up <ArrowRight size={16} />
            </button>
            <button className="text-orange-600 font-medium">
              Know More
            </button>
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className="bg-white border border-orange-500 rounded-xl p-8 shadow-sm hover:shadow-md transition-all">
          <p className="text-sm text-gray-600 mb-3 flex items-center justify-between">
            Turbo UPI
            <ArrowRight size={18} className="text-orange-600" />
          </p>

          <h3 className="text-xl font-semibold text-orange-600 leading-relaxed mb-6">
            Experience a 5X faster checkout, achieve a 10% success rate boost,
            all without any redirections to UPI apps.
          </h3>

          <p className="text-gray-600 mb-6">
            Get India's fastest one-step UPI payment solution for businesses
          </p>

          <div className="flex gap-4">
            <button className="bg-orange-600 text-white px-5 py-2 rounded-md flex items-center gap-2">
              Sign Up <ArrowRight size={16} />
            </button>
            <button className="text-orange-600 font-medium">
              Know More
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
