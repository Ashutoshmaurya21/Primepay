import React from "react";
import { LinkIcon, FileText, BadgeCheck, ArrowRight } from "lucide-react";

export default function Nocodeproduct() {
  return (
    <div className="w-full bg-[#F5F7FA] py-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <p className="text-sm text-gray-500 mb-2">&lt;what html?/&gt;</p>

        <h2 className="text-3xl md:text-4xl font-bold text-green-600">
          Not a developer?
        </h2>
        <h3 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-12">
          Our No-Code products have you covered
        </h3>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-6">

          {/* Card 1 */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-orange-500 hover:shadow-md transition">
            <div className="flex justify-between mb-4 text-gray-800 font-medium">
              Payment Links
              <LinkIcon size={18} className="text-orange-600" />
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              Accept payments instantly:
              <span className="text-orange-600 font-medium"> Share links </span>
              via email, text, or social.
            </p>

            <div className="flex items-center gap-4">
              <button className="text-orange-600 flex items-center gap-1">
                Sign Up <ArrowRight size={15} />
              </button>
              <button className="text-orange-600 flex items-center gap-1">
                Know More <ArrowRight size={15} />
              </button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-orange-500 hover:shadow-md transition">
            <div className="flex justify-between mb-4 text-gray-800 font-medium">
              Payment Pages
              <FileText size={18} className="text-orange-600" />
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              Accept payments without coding
              on a <span className="text-orange-600 font-medium">custom-branded store</span>.
            </p>

            <div className="flex items-center gap-4">
              <button className="text-orange-600 flex items-center gap-1">
                Sign Up <ArrowRight size={15} />
              </button>
              <button className="text-orange-600 flex items-center gap-1">
                Know More <ArrowRight size={15} />
              </button>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-orange-500 hover:shadow-md transition">
            <div className="flex justify-between mb-4 text-gray-800 font-medium">
              Payment Buttons
              <BadgeCheck size={18} className="text-orange-600" />
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              Effortlessly
              <span className="text-orange-600 font-medium">
                {" "}add a Pay Now button{" "}
              </span>
              without any coding knowledge.
            </p>

            <div className="flex items-center gap-4">
              <button className="text-orange-600 flex items-center gap-1">
                Sign Up <ArrowRight size={15} />
              </button>
              <button className="text-orange-600 flex items-center gap-1">
                Know More <ArrowRight size={15} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
