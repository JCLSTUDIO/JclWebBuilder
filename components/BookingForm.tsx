"use client";

import { useState } from "react";
import { Upload, Calendar, Info, Check } from "lucide-react";

const services = [
  { name: "Starter Portfolio", desc: "Up to 5 pages • Basic SEO", price: 799 },
  { name: "E-commerce Launch", desc: "Product catalog • Payments", price: 2499 },
  { name: "Custom Package", desc: "Tailored features & timeline", price: null },
];

const pageOptions = [5, 10, 20];
const timelineOptions = ["2 weeks", "4 weeks", "8+ weeks"];
const budgetOptions = ["$2k", "$5k", "$10k"];

export default function BookingForm() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState("");
  const [formData, setFormData] = useState({
    businessName: "",
    goals: "",
    audience: "",
    pages: 5,
    ecommerce: false,
    userAccounts: false,
    integrations: {
      stripe: false,
      mailchimp: false,
      googleAnalytics: false,
      zapier: false,
    },
    timeline: "",
    budget: "",
    customBudget: "",
    contactName: "",
    email: "",
    phone: "",
    bookingType: "guest",
  });

  const [estimate, setEstimate] = useState({
    design: 1800,
    development: 2200,
    integrations: 400,
    management: 200,
    discount: 460,
  });

  const total = estimate.design + estimate.development + estimate.integrations + estimate.management;
  const finalTotal = total - estimate.discount;

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="section-padding py-12">
      <div className="max-w-4xl mx-auto">
        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-4">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold
                  ${step >= s 
                    ? "bg-black text-white" 
                    : "bg-gray-200 text-gray-500"
                  }`}
              >
                {s}
              </div>
              {s < 3 && (
                <div className={`w-16 h-1 rounded-full ${step > s ? "bg-black" : "bg-gray-200"}`} />
              )}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-xl shadow-black/5 border border-gray-100">
          <h1 className="text-3xl font-bold mb-2">Project Booking</h1>
          <p className="text-gray-600 mb-8">Build your quote — choose services, features and timeline</p>

          {/* Step 1: Service Selection */}
          {step === 1 && (
            <div className="space-y-8">
              <div>
                <h3 className="font-bold text-lg mb-4">Choose a Service or Package</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {services.map((service) => (
                    <button
                      key={service.name}
                      onClick={() => setSelectedService(service.name)}
                      className={`p-6 rounded-2xl border-2 text-left transition-all
                        ${selectedService === service.name
                          ? "border-yellow-500 bg-yellow-50"
                          : "border-gray-200 hover:border-yellow-400/50"
                        }`}
                    >
                      <h4 className="font-bold mb-1">{service.name}</h4>
                      <p className="text-sm text-gray-600 mb-3">{service.desc}</p>
                      {service.price && (
                        <p className="text-yellow-600 font-bold">${service.price}</p>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  disabled={!selectedService}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Project Details */}
          {step === 2 && (
            <div className="space-y-8">
              <div>
                <h3 className="font-bold text-lg mb-4">Project Details</h3>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Business name (e.g., Aurora Crafts Co.)"
                    value={formData.businessName}
                    onChange={(e) => handleInputChange("businessName", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 
                             focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Primary goals (e.g., increase online sales by 30%)"
                    value={formData.goals}
                    onChange={(e) => handleInputChange("goals", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 
                             focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Target audience (e.g., creative hobbyists, 25-45 yo)"
                    value={formData.audience}
                    onChange={(e) => handleInputChange("audience", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 
                             focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 outline-none"
                  />
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-4">Select Features</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Number of Pages</label>
                    <div className="flex gap-2">
                      {pageOptions.map((num) => (
                        <button
                          key={num}
                          onClick={() => handleInputChange("pages", num)}
                          className={`px-6 py-2 rounded-full border-2 transition-all
                            ${formData.pages === num
                              ? "border-black bg-black text-white"
                              : "border-gray-200 hover:border-yellow-400"
                            }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.ecommerce}
                        onChange={(e) => handleInputChange("ecommerce", e.target.checked)}
                        className="w-5 h-5 rounded border-gray-300 accent-yellow-500"
                      />
                      <span>E-commerce</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.userAccounts}
                        onChange={(e) => handleInputChange("userAccounts", e.target.checked)}
                        className="w-5 h-5 rounded border-gray-300 accent-yellow-500"
                      />
                      <span>User Accounts</span>
                    </label>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Integrations</label>
                    <div className="grid grid-cols-2 gap-3">
                      {Object.entries(formData.integrations).map(([key, value]) => (
                        <label key={key} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={value}
                            onChange={(e) => 
                              handleInputChange("integrations", {
                                ...formData.integrations,
                                [key]: e.target.checked
                              })
                            }
                            className="w-5 h-5 rounded border-gray-300 accent-yellow-500"
                          />
                          <span className="capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="btn-secondary"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="btn-primary"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Timeline, Budget & Contact */}
          {step === 3 && (
            <div className="space-y-8">
              <div>
                <h3 className="font-bold text-lg mb-4">Timeline & Budget</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Preferred delivery</label>
                    <div className="flex gap-2 flex-wrap">
                      {timelineOptions.map((time) => (
                        <button
                          key={time}
                          onClick={() => handleInputChange("timeline", time)}
                          className={`px-6 py-2 rounded-full border-2 transition-all
                            ${formData.timeline === time
                              ? "border-black bg-black text-white"
                              : "border-gray-200 hover:border-yellow-400"
                            }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Budget</label>
                    <div className="flex gap-2 flex-wrap mb-3">
                      {budgetOptions.map((budget) => (
                        <button
                          key={budget}
                          onClick={() => handleInputChange("budget", budget)}
                          className={`px-6 py-2 rounded-full border-2 transition-all
                            ${formData.budget === budget
                              ? "border-black bg-black text-white"
                              : "border-gray-200 hover:border-yellow-400"
                            }`}
                        >
                          {budget}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      placeholder="Custom budget amount"
                      value={formData.customBudget}
                      onChange={(e) => handleInputChange("customBudget", e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 
                               focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-4">Contact & Scheduling</h3>
                <div className="space-y-4">
                  <div className="flex gap-4 mb-4">
                    <button
                      onClick={() => handleInputChange("bookingType", "guest")}
                      className={`flex-1 py-3 rounded-xl border-2 transition-all
                        ${formData.bookingType === "guest"
                          ? "border-yellow-500 bg-yellow-50"
                          : "border-gray-200"
                        }`}
                    >
                      Guest Booking
                    </button>
                    <button
                      onClick={() => handleInputChange("bookingType", "account")}
                      className={`flex-1 py-3 rounded-xl border-2 transition-all
                        ${formData.bookingType === "account"
                          ? "border-yellow-500 bg-yellow-50"
                          : "border-gray-200"
                        }`}
                    >
                      Sign in (Account)
                    </button>
                  </div>

                  <input
                    type="text"
                    placeholder="Contact name"
                    value={formData.contactName}
                    onChange={(e) => handleInputChange("contactName", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 
                             focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 outline-none"
                  />
                  <input
                    type="email"
                    placeholder="Email address"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 
                             focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 outline-none"
                  />
                  <input
                    type="tel"
                    placeholder="Phone (optional)"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 
                             focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 outline-none"
                  />

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <p className="font-medium">Schedule Discovery Call</p>
                      <p className="text-sm text-gray-500">30-min intro meeting</p>
                    </div>
                    <button className="btn-primary">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      Pick a time
                    </button>
                  </div>
                </div>
              </div>

              {/* Promo Code */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Promo code"
                  className="flex-1 px-4 py-3 rounded-xl border border-gray-200 
                           focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 outline-none"
                />
                <button className="btn-secondary">Apply</button>
              </div>
              <p className="text-sm text-gray-500">
                Have a referral code or special offer? Enter it above to apply discounts to your estimate.
              </p>

              {/* Live Estimate */}
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold">Live Estimate</h4>
                  <span className="text-2xl font-bold text-yellow-600">${finalTotal.toLocaleString()}</span>
                </div>
                <p className="text-sm text-gray-500 mb-4">Updated as you choose features</p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Design & UX</span>
                    <span>${estimate.design.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Development</span>
                    <span>${estimate.development.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Integrations</span>
                    <span>${estimate.integrations.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Project Management</span>
                    <span>${estimate.management.toLocaleString()}</span>
                  </div>
                  <div className="border-t border-gray-200 my-2 pt-2 flex justify-between font-medium">
                    <span>Subtotal</span>
                    <span>${total.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-green-600">
                    <span>Promo discount</span>
                    <span>-${estimate.discount.toLocaleString()}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-2 flex justify-between text-lg font-bold">
                    <span>Estimated Total</span>
                    <span className="text-yellow-600">${finalTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <button className="text-gray-500 hover:text-black transition-colors">
                  Save Draft
                </button>
                <div className="flex gap-4">
                  <button
                    onClick={() => setStep(2)}
                    className="btn-secondary"
                  >
                    Back
                  </button>
                  <button className="btn-gold">
                    Submit Booking
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}