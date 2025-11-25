import React from "react";
import { FaPlug, FaCode, FaBell } from "react-icons/fa";

export default function DeveloperSection() {
  return (
    <section className="w-full bg-[#0B2A36] text-white py-20">
      {/* LANG TABS */}
      <div className="w-full bg-orange-600 text-white text-sm py-2 flex items-center justify-center gap-6">
        <span className="cursor-pointer">CURL</span>
        <span className="cursor-pointer">JAVA</span>
        <span className="cursor-pointer">PYTHON</span>
        <span className="cursor-pointer">PHP</span>
        <span className="cursor-pointer">NODE JS</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16">
        {/* TITLE */}
        <h1 className="text-4xl font-bold">
          PrimePay is built
          <br />
          <span className="text-orange-400">&lt;for developers by developers&gt;</span>
        </h1>

        {/* FEATURES */}
        <div className="grid md:grid-cols-3 gap-10 mt-14">
          {/* Integrations */}
          <div>
            <FaPlug className="text-3xl text-orange-400 mb-4" />
            <h3 className="font-semibold text-lg mb-2">Integrations</h3>
            <p className="text-gray-300 text-sm mb-3">
              Find all platform SDKs, plugins, and integrations in our Dev Stack.
            </p>
            <button className="text-orange-400 text-sm hover:underline">
              View Docs →
            </button>
          </div>

          {/* API Reference */}
          <div>
            <FaCode className="text-3xl text-orange-400 mb-4" />
            <h3 className="font-semibold text-lg mb-2">API Reference</h3>
            <p className="text-gray-300 text-sm mb-3">
              Access all API endpoints with detailed request & response schema.
            </p>
            <button className="text-orange-400 text-sm hover:underline">
              View Docs →
            </button>
          </div>

          {/* Webhooks */}
          <div>
            <FaBell className="text-3xl text-orange-400 mb-4" />
            <h3 className="font-semibold text-lg mb-2">Webhooks</h3>
            <p className="text-gray-300 text-sm mb-3">
              Receive real-time notifications for payments & events.
            </p>
            <button className="text-orange-400 text-sm hover:underline">
              View Docs →
            </button>
          </div>
        </div>

        {/* TRY IT OUT SECTION */}
        <div className="grid md:grid-cols-2 gap-10 mt-20 items-center">
          <div>
            <h2 className="text-2xl font-semibold">Try it out</h2>
            <p className="text-lg text-gray-300 flex items-center gap-2">
              for yourself <span className="font-bold">→</span>
            </p>
          </div>

          {/* CODE BLOCK */}
          <div className="bg-[#092129] p-6 rounded-lg text-sm font-mono overflow-x-auto">
            <pre className="text-gray-300">
{`curl -X POST https://api.primepay.com/v1/orders
-u [YOUR_KEY_ID]:[YOUR_KEY_SECRET]
-H 'content-type:application/json'
-d '{
  "amount": 500,
  "currency": "INR",
  "receipt": "qwsaq1",
  "partial_payment": true,
  "first_payment_min_amount": 230
}'`}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
