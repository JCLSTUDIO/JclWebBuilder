"use client";

import { useState } from "react";
import { Check, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";

const packages = [
  {
    name: "Basic Website",
    price: 799,
    description: "3-page marketing site ideal for small businesses",
    includes: ["Home", "About", "Contact"],
    features: ["Responsive", "SEO basics"],
    timeline: "2-3 weeks",
    popular: false,
  },
  {
    name: "E-commerce Store",
    price: 2499,
    description: "Product catalog, cart, and secure checkout",
    includes: ["Product Listings", "Payment Integration", "Inventory Sync"],
    features: [],
    timeline: "4-6 weeks",
    popular: true,
  },
  {
    name: "Mobile App",
    price: 6500,
    description: "Native-style app with core flows and analytics",
    includes: ["iOS & Android", "Push Notifications", "Analytics"],
    features: [],
    timeline: "8-12 weeks",
    popular: false,
  },
  {
    name: "Custom Build",
    price: 12000,
    description: "Tailored solutions: complex workflows and integrations",
    includes: ["Architecture & API", "Scalable", "Dedicated PM"],
    features: [],
    timeline: "12+ weeks",
    popular: false,
    note: "From",
  },
];

const faqs = [
  {
    question: "What is your project process?",
    answer: "Our process starts with discovery (requirements & goals), followed by design sprints producing wireframes and high-fidelity mockups, then development iterations and QA. Typical handoffs include design files, style guide, and deployment support.",
  },
  {
    question: "How long does a typical project take?",
    answer: "Timelines vary by scope: Basic Website 2-3 weeks, E-commerce 4-6 weeks, Mobile App 8-12 weeks, Custom Builds 12+ weeks. We provide milestone schedules at proposal time and weekly updates during development.",
  },
  {
    question: "How many design revisions are included?",
    answer: "Packages include 2 rounds of design revisions for core pages. Additional revisions are available as part of an hourly maintenance package or added to the scope. Every change request is tracked via tickets.",
  },
  {
    question: "What maintenance options do you offer?",
    answer: "We offer monthly maintenance plans starting at $79/month covering security updates, backups, minor content changes, and priority support. Custom SLAs are available for enterprise clients.",
  },
  {
    question: "How does booking and payment work?",
    answer: "To book, select a package (or request a custom quote), then complete a short form. We require a 30% deposit to start, milestone payments during the project, and final payment on delivery. We accept card, ACH, and wire transfers.",
  },
];

export default function PricingContent() {
  const [selectedForCompare, setSelectedForCompare] = useState<string[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleCompare = (name: string) => {
    setSelectedForCompare(prev =>
      prev.includes(name)
        ? prev.filter(n => n !== name)
        : [...prev, name]
    );
  };

  return (
    <div className="section-padding py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Simple, transparent <span className="text-yellow-600">pricing</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Choose the perfect package for your needs. All plans include dedicated support 
            and our signature pixel-perfect quality.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-12">
          {["All Services", "Timeline", "Price"].map((tab, index) => (
            <button
              key={tab}
              className={`px-6 py-2 rounded-full font-medium transition-all
                ${index === 0 
                  ? "bg-black text-white" 
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative p-6 rounded-3xl border-2 transition-all duration-300
                ${pkg.popular 
                  ? "border-yellow-400 bg-gradient-to-b from-yellow-50 to-white shadow-xl shadow-yellow-500/10" 
                  : "border-gray-200 hover:border-yellow-400/50 bg-white"
                }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 bg-yellow-500 text-black text-sm font-bold rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{pkg.description}</p>
                <div className="flex items-baseline gap-1">
                  {pkg.note && <span className="text-gray-500">{pkg.note}</span>}
                  <span className="text-4xl font-bold">${pkg.price.toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-2 mb-6">
                {pkg.includes.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm">
                    <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full" />
                    {item}
                  </div>
                ))}
              </div>

              {pkg.features.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {pkg.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              )}

              <div className="text-sm text-gray-500 mb-6">
                Timeline: <span className="font-medium text-black">{pkg.timeline}</span>
              </div>

              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedForCompare.includes(pkg.name)}
                    onChange={() => toggleCompare(pkg.name)}
                    className="w-5 h-5 rounded border-gray-300 text-yellow-500 
                             focus:ring-yellow-500 accent-yellow-500"
                  />
                  <span className="text-sm text-gray-600">Compare</span>
                </label>
              </div>

              <Link
                href="/booking"
                className={`block w-full text-center py-3 rounded-full font-medium mt-4 transition-all
                  ${pkg.popular
                    ? "bg-black text-white hover:bg-gray-800"
                    : "bg-gray-100 text-black hover:bg-gray-200"
                  }`}
              >
                Book This Package
              </Link>
            </div>
          ))}
        </div>

        {/* Comparison Bar */}
        {selectedForCompare.length > 0 && (
          <div className="sticky bottom-6 bg-black text-white p-4 rounded-2xl 
                        flex items-center justify-between shadow-2xl mb-12">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-yellow-400" />
                <span className="font-medium">{selectedForCompare.length} selected for compare</span>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="px-6 py-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors">
                Compare
              </button>
              <Link
                href="/booking"
                className="px-6 py-2 rounded-full bg-yellow-500 text-black font-medium 
                         hover:bg-yellow-400 transition-colors"
              >
                Start Booking
              </Link>
            </div>
          </div>
        )}

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Frequently Asked <span className="text-yellow-600">Questions</span>
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-2xl overflow-hidden 
                         hover:border-yellow-400/50 transition-colors"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left 
                           hover:bg-gray-50 transition-colors"
                >
                  <span className="font-medium text-lg">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-yellow-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}