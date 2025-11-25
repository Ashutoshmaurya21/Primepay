import React from "react";
import heroImg from "../assets/herosection.png";

export default function Hero() {
  return (
    <section className="w-full bg-linear-to-br from-orange-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">

        {/* LEFT SIDE TEXT */}
        <div className="max-w-xl">
          <h1 className="text-5xl font-bold leading-tight text-gray-900">
           <span className="text-orange-600"> Automated Payroll</span><br />
            for India's boldest disruptors
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            Automated Payroll & Compliances | Built for Startups & Enterprises
          </p>

          {/* BUTTONS */}
          <div className="flex gap-4 mt-8">
            <button
              onClick={() => alert("Sign Up button working!")}
              className="bg-orange-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-orange-700 transition"
            >
              Sign Up Now →
            </button>

            <button
              onClick={() => alert("Know More clicked!")}
              className="text-orange-600 font-medium hover:underline"
            >
              Know More
            </button>
          </div>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="mt-10 md:mt-0">
          <img
            src={heroImg}
            alt="Hero Illustration"
            className="w-[480px] drop-shadow-xl rounded-xl"
          />
        </div>
      </div>
    </section>
  );
}
