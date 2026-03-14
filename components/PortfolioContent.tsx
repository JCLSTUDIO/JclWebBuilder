// components/PortfolioContent.tsx
"use client";

import { useState } from "react";
import { Search, Filter, X } from "lucide-react";
import Image from "next/image";

const categories = ["All", "Technology", "E-commerce", "Healthcare", "Schools", "Restaurants", "Finance"];
const types = ["Website", "App", "Both"];

const projects = [
  {
    title: "PixelCart",
    description: "A mobile-first online storefront with quick checkout and inventory sync.",
    type: "Website",
    industry: "E-commerce",
    tech: ["React", "Stripe"],
    price: 18000,
  },
  {
    title: "MediQuick",
    description: "Cross-platform booking app for clinics with secure patient data flows.",
    type: "App",
    industry: "Healthcare",
    tech: ["Flutter", "Firebase"],
    price: 25000,
  },
  {
    title: "EduSmart Portal",
    description: "Comprehensive school management system with parent-teacher dashboards.",
    type: "Both",
    industry: "Schools",
    tech: ["Next.js", "PostgreSQL"],
    price: 22000,
  },
  {
    title: "TasteHub",
    description: "Restaurant ordering platform with table reservation and menu management.",
    type: "Website",
    industry: "Restaurants",
    tech: ["Vue", "Node.js"],
    price: 15000,
  },
  {
    title: "LendWise",
    description: "Investor-facing site with KYC flows and secure dashboard integration.",
    type: "Website",
    industry: "Finance",
    tech: ["Next.js", "Postgres"],
    price: 28000,
  },
  {
    title: "InsightPulse",
    description: "PWA analytics dashboard optimized for field teams and offline use.",
    type: "App",
    industry: "Technology",
    tech: ["Vue", "PWA"],
    price: 20000,
  },
];

export default function PortfolioContent() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedType, setSelectedType] = useState("Website");
  const [budgetRange, setBudgetRange] = useState([5000, 75000]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = activeCategory === "All" || project.industry === activeCategory;
    const matchesType = selectedType === "Both" || project.type === selectedType || selectedType === "Both";
    const matchesBudget = project.price >= budgetRange[0] && project.price <= budgetRange[1];
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.tech.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesType && matchesBudget && matchesSearch;
  });

  return (
    <div className="section-padding py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Our Portfolio</h1>
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search projects, tech, clients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-full border border-gray-200 
                       focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 
                       outline-none transition-all"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all whitespace-nowrap
                ${activeCategory === category
                  ? "bg-black text-white"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-3xl border border-gray-200 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  Filters
                </h3>
                <span className="text-sm text-gray-500">3 applied</span>
              </div>

              {/* Type Filter */}
              <div className="mb-6">
                <div className="flex gap-2 mb-4">
                  {types.map((type) => (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all
                        ${selectedType === type
                          ? "bg-black text-white"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Industry Checkboxes */}
              <div className="mb-6 space-y-3">
                {["Technology", "E-commerce", "Healthcare", "Schools", "Restaurants", "Finance"].map((industry) => (
                  <label key={industry} className="flex items-center gap-3 cursor-pointer group">
                    <div className="w-5 h-5 rounded border-2 border-gray-300 
                                  group-hover:border-yellow-500 transition-colors" />
                    <span className="text-gray-600 group-hover:text-black transition-colors">
                      {industry}
                    </span>
                  </label>
                ))}
              </div>

              {/* Budget Slider */}
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-medium">Budget</span>
                  <span className="text-yellow-600 font-bold">
                    ${budgetRange[0]/1000}k - ${budgetRange[1]/1000}k
                  </span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="75000"
                  value={budgetRange[1]}
                  onChange={(e) => setBudgetRange([5000, parseInt(e.target.value)])}
                  className="w-full h-2 bg-gray-200 rounded-full appearance-none 
                           accent-yellow-500 cursor-pointer"
                />
                <div className="flex justify-between mt-2 text-sm text-gray-500">
                  <span>5,000</span>
                  <span>75,000</span>
                </div>
              </div>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="lg:col-span-3 space-y-6">
            {filteredProjects.map((project, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-3xl border border-gray-200 
                         hover:border-yellow-400/50 hover:shadow-xl 
                         hover:shadow-yellow-500/5 transition-all duration-300 group"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="w-full md:w-48 h-32 bg-gradient-to-br from-gray-100 to-gray-200 
                                rounded-2xl flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-bold group-hover:text-yellow-600 transition-colors">
                        {project.title}
                      </h3>
                      <span className="px-3 py-1 bg-black text-white text-sm rounded-full">
                        {project.type}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-sm rounded-full font-medium">
                        {project.industry}
                      </span>
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <button className="w-full py-4 rounded-full border-2 border-gray-200 
                           text-gray-600 font-medium hover:border-yellow-500 
                           hover:text-yellow-600 transition-all">
              Load more
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}