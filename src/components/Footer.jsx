import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-10">

        {/* LOGO + ABOUT */}
        <div className="col-span-2">
          <h2 className="text-2xl font-bold text-white">PrimePay</h2>
          <p className="mt-4 text-sm text-gray-400 leading-6">
            PrimePay is India’s smartest platform for automated payroll,
            payments, compliance and business banking solutions.
            Helping startups & enterprises simplify financial operations.
          </p>
        </div>

        {/* PRODUCTS */}
        <div>
          <h3 className="font-semibold text-white mb-4">Products</h3>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white cursor-pointer">Accept Payments</li>
            <li className="hover:text-white cursor-pointer">Make Payouts</li>
            <li className="hover:text-white cursor-pointer">Automate Payroll</li>
            <li className="hover:text-white cursor-pointer">Business Banking</li>
          </ul>
        </div>

        {/* COMPANY */}
        <div>
          <h3 className="font-semibold text-white mb-4">Company</h3>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white cursor-pointer">About Us</li>
            <li className="hover:text-white cursor-pointer">Careers</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
            <li className="hover:text-white cursor-pointer">Press</li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div>
          <h3 className="font-semibold text-white mb-4">Support</h3>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white cursor-pointer">Help Center</li>
            <li className="hover:text-white cursor-pointer">API Docs</li>
            <li className="hover:text-white cursor-pointer">FAQ</li>
            <li className="hover:text-white cursor-pointer">System Status</li>
          </ul>
        </div>

        {/* LEGAL */}
        <div>
          <h3 className="font-semibold text-white mb-4">Legal</h3>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
            <li className="hover:text-white cursor-pointer">Terms of Service</li>
            <li className="hover:text-white cursor-pointer">Refund Policy</li>
            <li className="hover:text-white cursor-pointer">Security</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} PrimePay — All rights reserved.</p>

          <div className="flex gap-5 mt-4 md:mt-0">
            <span className="hover:text-white cursor-pointer">LinkedIn</span>
            <span className="hover:text-white cursor-pointer">Twitter</span>
            <span className="hover:text-white cursor-pointer">Instagram</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
