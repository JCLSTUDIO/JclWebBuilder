import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTABar() {
  return (
    <section className="section-padding py-12 bg-black text-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 
                      p-8 md:p-12 rounded-3xl bg-gradient-to-r from-gray-900 to-black 
                      border border-yellow-500/20">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-2">
              Build your project estimate
            </h3>
            <p className="text-gray-400">
              Create a tailored quote in 5 minutes
            </p>
          </div>
          <Link
            href="/booking"
            className="btn-gold inline-flex items-center gap-2 whitespace-nowrap"
          >
            Start Booking
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
