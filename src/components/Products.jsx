import React from "react";
import { FaMoneyBillWave, FaUserTie, FaWallet, FaUniversity } from "react-icons/fa";

export default function Products() {
  const items = [
    {
      title: "Accept Payments",
      desc: "Accept online payments from customers via UPI, Cards, Wallets & more.",
      icon: <FaMoneyBillWave size={28} />,
    },
    {
      title: "Make Payouts",
      desc: "Automate vendor payouts, salaries, refunds & bulk transfers instantly.",
      icon: <FaWallet size={28} />,
    },
    {
      title: "Automate Payroll",
      desc: "Run payroll, handle compliance & manage employee reimbursements.",
      icon: <FaUserTie size={28} />,
    },
    {
      title: "Business Banking",
      desc: "Smart banking tools to manage funds, create accounts & track money flow.",
      icon: <FaUniversity size={28} />,
    },
  ];

  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-gray-900 mb-10">
          Explore PrimePay Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 border border-gray-200 rounded-2xl shadow-sm hover:shadow-xl 
                         transition-all cursor-pointer hover:-translate-y-2"
            >
              <div className="text-orange-600 mb-4">{item.icon}</div>

              <h3 className="text-xl font-semibold text-gray-900">
                {item.title}
              </h3>

              <p className="text-gray-600 text-sm mt-2 leading-6">
                {item.desc}
              </p>

              <button className="mt-4 text-orange-600 font-medium hover:underline">
                Learn More →
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
