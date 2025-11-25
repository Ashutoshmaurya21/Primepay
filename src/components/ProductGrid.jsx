import React, { useState } from "react";
import {
  CreditCard,
  ShoppingCart,
  Link,
  Terminal,
  Activity,
  Users,
  FileText,
  DollarSign,
} from "lucide-react";

// All products categorized by tab
const productsData = {
  "Top Products": [
    {
      title: "Payment Gateway",
      description: "Offer a seamless payment experience on your website or app.",
      icon: CreditCard,
    },
    {
      title: "Payment Button",
      description: "Add a Pay Now button anywhere without writing code.",
      icon: ShoppingCart,
    },
    {
      title: "Payment Links",
      description: "Share links via email or SMS to collect payments instantly.",
      icon: Link,
    },
    {
      title: "PrimePay POS",
      description: "Accept secure payments in-store using PrimePay’s smart POS.",
      icon: Terminal,
    },
  ],
  "On Website/App": [
    {
      title: "Payment Gateway",
      description: "Seamless payment integration for your website or app.",
      icon: CreditCard,
    },
    {
      title: "Payment Button",
      description: "Embed Pay Now buttons directly in your website or app.",
      icon: ShoppingCart,
    },
  ],
  Plugins: [
    {
      title: "E-commerce Plugins",
      description: "Connect PrimePay to popular platforms like Shopify, WooCommerce, etc.",
      icon: ShoppingCart,
    },
  ],
  "On Social Media": [
    {
      title: "Payment Links",
      description: "Share payment links via WhatsApp, Instagram, and other platforms.",
      icon: Link,
    },
  ],
  "In-Store": [
    {
      title: "PrimePay POS",
      description: "Accept payments in your store using our smart POS devices.",
      icon: Terminal,
    },
  ],
  "Cross-Border": [
    {
      title: "International Payments",
      description: "Accept payments globally in multiple currencies.",
      icon: DollarSign,
    },
  ],
  "Smart Add-Ons": [
    {
      title: "API & Bulk Payouts",
      description: "Automate payouts and other advanced payment features.",
      icon: Activity,
    },
    {
      title: "Source to Pay",
      description: "Manage vendor payments, onboarding, and payouts easily.",
      icon: Users,
    },
  ],
};

const Card = ({ title, description, Icon }) => (
  <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:shadow-lg transition-all duration-300 flex flex-col items-start">
    <Icon className="w-10 h-10 text-orange-500 mb-4" />
    <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600 text-sm">{description}</p>
  </div>
);

export default function ProductsGrid() {
  const tabs = Object.keys(productsData);
  const [activeTab, setActiveTab] = useState("Top Products");

  return (
    <div className="w-full bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Accept Payments</h2>

        {/* Tabs */}
        <div className="flex gap-6 text-sm font-medium text-gray-600 border-b pb-3 mb-8 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-2 transition-colors duration-200 ${
                activeTab === tab
                  ? "text-orange-600 font-semibold border-b-2 border-orange-600"
                  : "hover:text-orange-500"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {productsData[activeTab].map((product) => (
            <Card
              key={product.title}
              title={product.title}
              description={product.description}
              Icon={product.icon}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
