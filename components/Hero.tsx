import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-yellow-50/30 to-white">
      {/* Background Decoration - Fixed layering with -z-10 */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-yellow-600/10 rounded-full blur-3xl -z-10" />

      <div className="section-padding relative z-10">
        <div className="max-w-7xl mx-auto pt-16 pb-16 lg:pt-32 lg:pb-24">
          <div className="max-w-4xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-100 rounded-full 
                          text-yellow-800 text-sm font-medium mb-8 border border-yellow-200">
              <Sparkles className="w-4 h-4" />
              <span>Premium Web & App Solutions</span>
            </div>

            {/* Title - Added mobile-first text scaling (text-4xl to text-7xl) */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold leading-[1.1] mb-6 tracking-tight">
              We build beautiful{" "}
              <span className="bg-gradient-to-r from-yellow-600 to-yellow-400 bg-clip-text text-transparent">
                websites
              </span>{" "}
              & apps
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl">
              Product-focused design and reliable engineering to launch your digital 
              experiences faster. We craft high-end products that drive results.
            </p>

            {/* Buttons - Paths changed to lowercase to prevent 404s */}
            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <Link href="/portfolio" className="btn-primary inline-flex items-center justify-center gap-2 group">
                Explore Portfolio
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/booking" className="btn-secondary inline-flex items-center justify-center">
                Get a Quote
              </Link>
            </div>

            {/* Trust Indicators - Cleaned up spacing for mobile */}
            <div className="flex flex-wrap items-center gap-6 md:gap-12 pt-8 border-t border-gray-100">
              <div className="flex flex-col gap-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Trusted by brands</p>
                <div className="flex gap-4 opacity-40 grayscale">
                  <div className="w-16 h-6 bg-gray-400 rounded-md" aria-hidden="true" /> 
                  <div className="w-16 h-6 bg-gray-400 rounded-md" aria-hidden="true" />
                  <div className="w-16 h-6 bg-gray-400 rounded-md" aria-hidden="true" />
                </div>
              </div>
              
              <div className="hidden md:block h-10 w-px bg-gray-200" />
              
              <div className="flex gap-8">
                <div>
                  <p className="text-2xl md:text-3xl font-bold text-black">120+</p>
                  <p className="text-xs md:text-sm text-gray-500">Projects</p>
                </div>
                <div>
                  <p className="text-2xl md:text-3xl font-bold text-black">98%</p>
                  <p className="text-xs md:text-sm text-gray-500">Satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}