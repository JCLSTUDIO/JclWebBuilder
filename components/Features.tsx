import { Zap, PenTool, BadgeDollarSign } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Sprints aligned to milestones with weekly progress updates",
    color: "from-yellow-400 to-yellow-600",
  },
  {
    icon: PenTool,
    title: "Pixel-Perfect",
    description: "Design systems & prototypes that match your vision exactly",
    color: "from-yellow-500 to-yellow-700",
  },
  {
    icon: BadgeDollarSign,
    title: "Transparent Pricing",
    description: "Clear estimates, no surprises. Know exactly what you're paying for",
    color: "from-yellow-600 to-yellow-800",
  },
];

export default function Features() {
  return (
    <section className="section-padding py-20 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-3xl bg-gray-50 hover:bg-gradient-to-b 
                       hover:from-white hover:to-yellow-50 border border-transparent 
                       hover:border-yellow-200 transition-all duration-500"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} 
                            flex items-center justify-center mb-6 shadow-lg 
                            group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
