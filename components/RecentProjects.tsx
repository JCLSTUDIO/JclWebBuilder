import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "Orbital Dashboard",
    tags: ["React", "Node", "Analytics"],
    category: "Technology",
    image: "/placeholder-dashboard.jpg",
  },
  {
    title: "FinEdge Mobile",
    tags: ["React Native", "Payments"],
    category: "Finance",
    image: "/placeholder-mobile.jpg",
  },
  {
    title: "Lumen Health Site",
    tags: ["Next.js", "Accessibility"],
    category: "Healthcare",
    image: "/placeholder-health.jpg",
  },
  {
    title: "Marketly Hub",
    tags: ["Vue", "Marketing"],
    category: "Technology",
    image: "/placeholder-marketing.jpg",
  },
];

export default function RecentProjects() {
  return (
    <section className="section-padding py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">Recent projects</h2>
            <p className="text-gray-600">Showcasing our latest work across industries</p>
          </div>
          <Link
            href="/portfolio"
            className="hidden md:flex items-center gap-2 text-black font-medium 
                     hover:text-yellow-600 transition-colors group"
          >
            View all
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl overflow-hidden card-hover cursor-pointer"
            >
              <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 
                            relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent 
                              opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 translate-y-full 
                              group-hover:translate-y-0 transition-transform duration-300">
                  <span className="inline-block px-3 py-1 bg-yellow-400 text-black text-sm 
                                 font-medium rounded-full">
                    View Project
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-yellow-600 transition-colors">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <Link href="/portfolio" className="btn-secondary inline-block">
            View all projects
          </Link>
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/portfolio"
            className="btn-primary inline-flex items-center gap-2"
          >
            Explore Full Portfolio
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}