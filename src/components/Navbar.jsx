import React, { useState } from "react";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-2">

        {/* Logo */}
        <div className="flex items-center">
          <img src={logo} alt="PrimePay Logo" className="w-28" />
        </div>

        {/* Mobile Right Buttons */}
        <div className="flex items-center md:hidden gap-3">

          {/* Mobile Login */}
          <button className="border border-orange-300 text-orange-700 px-3 py-1 rounded">
            Login
          </button>

          {/* Hamburger (stays same always) */}
          <button
            className="text-3xl"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8 text-[16px] font-medium text-gray-700">
          <li><a href="#" className="hover:text-orange-600">Payments</a></li>
          <li><a href="#" className="hover:text-orange-600">Banking</a></li>
          <li><a href="#" className="hover:text-orange-600">Payroll</a></li>
          <li><a href="#" className="hover:text-orange-600">Support</a></li>
          <li><a href="#" className="hover:text-orange-600">Pricing</a></li>
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="border border-orange-300 text-orange-700 px-4 py-1.5 rounded hover:bg-gray-100">
            Login
          </button>
          <button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-1.5 rounded">
            Sign Up
          </button>
        </div>
      </div>

      {/* Mobile Dropdown (Razorpay style) */}
      <div
        className={`md:hidden bg-white overflow-hidden transition-all duration-300 shadow-inner
        ${open ? "max-h-[350px] py-4 px-6" : "max-h-0 py-0 px-6"}
        `}
      >
        <div className="flex flex-col gap-4">
          <a href="#" className="text-gray-700">Payments</a>
          <a href="#" className="text-gray-700">Banking</a>
          <a href="#" className="text-gray-700">Payroll</a>
          <a href="#" className="text-gray-700">Support</a>
          <a href="#" className="text-gray-700">Pricing</a>

          {/* Signup button same as Razorpay mobile */}
          <button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded w-full mt-2">
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
}
