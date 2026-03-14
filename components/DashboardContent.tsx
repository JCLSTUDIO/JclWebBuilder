"use client";

import { 
  Plus, 
  LifeBuoy, // Fixed: Replaced 'Support' with 'LifeBuoy'
  FileText, 
  Calendar, 
  MessageSquare, 
  Settings,
  CreditCard,
  Bell,
  Users,
  Edit,
  Download,
  MoreVertical
} from "lucide-react";
import Link from "next/link";

const activeProjects = [
  {
    name: "Aperture Studio Website",
    description: "Brand refresh & portfolio site",
    due: "Apr 22",
    stage: 2,
    totalStages: 5,
    stages: ["Discovery", "Design", "Development", "QA", "Launch"],
    update: "Marcus: Need final assets",
    progress: 40,
  },
  {
    name: "MiraGoods Storefront",
    description: "Package & booking flow",
    status: "In QA",
    stage: 4,
    totalStages: 5,
    stages: ["Discovery", "Design", "Development", "QA", "Launch"],
    update: "Priya: QA checklist updated",
    progress: 80,
  },
];

const pastProjects = ["Bread & Co", "Luna Photo", "MiraGoods"];

const invoices = [
  { type: "Consultation", date: "Apr 8", person: "Marcus Lee", amount: 120, status: "pending" },
  { type: "Invoice #SB-4021", date: "Mar 28", due: "Apr 20", amount: 4800, status: "sent" },
];

const messages = [
  { from: "Ryan Gomez", message: "Got the new header variations — love them!", time: "2h" },
  { from: "Zoe Martin", message: "Pushed UI fixes to staging — please review.", time: "Mar 30" },
];

const teamMembers = [
  { name: "Alex Turner", role: "Project Editor" },
  { name: "Sabrina Li", role: "Billing Admin" },
];

export default function DashboardContent() {
  return (
    <div className="section-padding py-8">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Header */}
        <div className="bg-gradient-to-r from-black to-gray-900 rounded-3xl p-8 text-white mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/20 rounded-full blur-3xl" />
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <p className="text-gray-400 mb-1">Welcome back,</p>
              <h1 className="text-3xl font-bold mb-2">Emily Carter</h1>
              <p className="text-gray-400">Overview of your projects and recent activity</p>
            </div>
            <div className="flex gap-3">
              <Link href="/booking" className="btn-gold inline-flex items-center gap-2">
                <Plus className="w-4 h-4" />
                New Project
              </Link>
              <button className="px-4 py-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                <LifeBuoy className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-white/10 backdrop-blur rounded-2xl p-4">
              <p className="text-gray-400 text-sm mb-1">Active Projects</p>
              <p className="text-3xl font-bold">2</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-2xl p-4">
              <p className="text-gray-400 text-sm mb-1">Pending Invoices</p>
              <p className="text-3xl font-bold">1</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-2xl p-4">
              <p className="text-gray-400 text-sm mb-1">Completed</p>
              <p className="text-3xl font-bold">12</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-2xl p-4">
              <p className="text-gray-400 text-sm mb-1">Total Spent</p>
              <p className="text-3xl font-bold">$24k</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Active Projects */}
            <div className="bg-white rounded-3xl p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Active Projects</h2>
                <button className="text-yellow-600 font-medium hover:underline">View All</button>
              </div>

              <div className="space-y-6">
                {activeProjects.map((project, index) => (
                  <div key={index} className="border border-gray-100 rounded-2xl p-6 hover:border-yellow-400/50 transition-colors">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                      <div>
                        <h3 className="font-bold text-lg mb-1">{project.name}</h3>
                        <p className="text-gray-500 text-sm">{project.description}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500">Due {project.due || project.status}</span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between text-xs text-gray-500 mb-2">
                        {project.stages.map((stage, i) => (
                          <span 
                            key={stage} 
                            className={i < project.stage ? "text-yellow-600 font-medium" : ""}
                          >
                            {stage}
                          </span>
                        ))}
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full transition-all"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                      <p className="text-xs text-gray-400 mt-1 text-right">Stage {project.stage} of {project.totalStages}</p>
                    </div>

                    <p className="text-sm text-gray-600 mb-4 bg-gray-50 p-3 rounded-xl">
                      {project.update}
                    </p>

                    <div className="flex gap-3">
                      <button className="btn-primary text-sm py-2 px-4">Request Change</button>
                      <button className="px-4 py-2 rounded-full border border-gray-200 hover:bg-gray-50 text-sm font-medium transition-colors">
                        Invoice
                      </button>
                      <button className="px-4 py-2 rounded-full border border-gray-200 hover:bg-gray-50 text-sm font-medium transition-colors">
                        Schedule
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Past Projects */}
            <div className="bg-white rounded-3xl p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Past Projects</h2>
                <Link href="/portfolio" className="text-yellow-600 font-medium hover:underline">Portfolio</Link>
              </div>
              <div className="flex flex-wrap gap-3">
                {pastProjects.map((project) => (
                  <div key={project} className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700">
                    {project}
                  </div>
                ))}
              </div>
            </div>

            {/* Bookings & Invoices */}
            <div className="bg-white rounded-3xl p-6 border border-gray-200">
              <h2 className="text-xl font-bold mb-6">Bookings & Invoices</h2>
              <div className="space-y-4">
                {invoices.map((invoice, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                    <div>
                      <p className="font-medium">{invoice.type}</p>
                      <p className="text-sm text-gray-500">
                        {invoice.date} {invoice.due && `• Due ${invoice.due}`} {invoice.person && `• Booked with ${invoice.person}`}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-bold">${invoice.amount.toLocaleString()}</span>
                      <button className="text-yellow-600 hover:underline text-sm font-medium flex items-center gap-1">
                        {invoice.status === "sent" ? <><Download className="w-4 h-4" /> Download</> : "Pay Now"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Area - Messages & Team */}
          <div className="space-y-8">
             <div className="bg-white rounded-3xl p-6 border border-gray-200">
                <h2 className="text-lg font-bold mb-4">Messages</h2>
                <div className="space-y-4">
                   {messages.map((msg, i) => (
                     <div key={i} className="border-b border-gray-50 pb-4 last:border-0">
                        <div className="flex justify-between mb-1">
                           <span className="font-bold text-sm">{msg.from}</span>
                           <span className="text-xs text-gray-400">{msg.time}</span>
                        </div>
                        <p className="text-sm text-gray-600 line-clamp-2">{msg.message}</p>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}