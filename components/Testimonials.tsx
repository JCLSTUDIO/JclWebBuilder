import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "JclWebbuilder delivered our app ahead of schedule. The launch went smoothly and adoption exceeded expectations.",
    author: "Mia Chen",
    role: "Product Manager",
    company: "Lumen Health",
    date: "Mar 2026",
    rating: 5,
  },
  {
    quote: "Pixel-perfect designs and a smooth dev handoff. Our conversion rate improved by 38% post-launch.",
    author: "Carlos Ramirez",
    role: "Head of Growth",
    company: "Marketly",
    date: "Jan 2026",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="section-padding py-20 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">What clients say</h2>
          <button className="text-black font-medium hover:text-yellow-600 transition-colors">
            See all
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-8 rounded-3xl bg-gradient-to-b from-gray-50 to-white 
                       border border-gray-100 hover:border-yellow-200 
                       hover:shadow-xl hover:shadow-yellow-500/5 transition-all duration-300"
            >
              <Quote className="w-10 h-10 text-yellow-400 mb-4 opacity-50" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-black">{testimonial.author}</p>
                  <p className="text-sm text-gray-500">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
                <span className="text-sm text-gray-400">{testimonial.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
