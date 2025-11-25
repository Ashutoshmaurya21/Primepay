import React from "react";

const testimonials = [
  {
    name: "Nischay AG",
    title: "Co-founder, Jar",
    message:
      "PrimePay works for most of our needs - be it our salaries, compliance, or payments to vendors. And the biggest headache of all — OTPs — went away.",
  },
  {
    name: "Aditya Shankar",
    title: "Co-founder, Doubtnut",
    message:
      "In a few hours we were able to set up the entire Payroll Management on PrimePay. We saved 500+ hours and achieved 40% cost reduction.",
  },
  {
    name: "Neha Tandon Sharma",
    title: "Founder, Isadora Life",
    message:
      "PrimePay's revolving Line of Credit simplifies financial management, helping in inventory planning during cash flow gaps.",
  },
];

const TestimonialCard = ({ name, title, message }) => {
  return (
    <div className="border border-orange-500 rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition-all duration-300">
      <p className="text-gray-800 text-lg leading-relaxed mb-4">"{message}"</p>

      <div className="mt-4">
        <h4 className="text-xl font-semibold text-gray-900">{name}</h4>
        <p className="text-sm text-gray-600">{title}</p>
      </div>
    </div>
  );
};

export default function PrimePayTestimonials() {
  return (
    <section className="w-full bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <h2 className="text-4xl font-bold text-gray-900 mb-2">
          PrimePay grows with you!
        </h2>
        <p className="text-orange-600 font-medium mb-10">
          1,50,000+ Businesses
        </p>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <TestimonialCard
              key={idx}
              name={t.name}
              title={t.title}
              message={t.message}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
