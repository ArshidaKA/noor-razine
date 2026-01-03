import { motion } from "framer-motion";
import { Car, Anchor, Settings } from "lucide-react";

const highlights = [
  {
    icon: <Car size={28} />,
    title: "Automobile Spare Parts",
    description: "Engine, brakes, suspension, and body parts for all vehicles.",
    color: "from-blue-500 to-cyan-400",
  },
  {
    icon: <Anchor size={28} />,
    title: "Marine Equipment",
    description: "Propellers, pumps, navigation, and safety equipment.",
    color: "from-teal-400 to-blue-300",
  },
  {
    icon: <Settings size={28} />,
    title: "Engine Components",
    description: "High-quality, tested, and reliable engine parts.",
    color: "from-orange-400 to-yellow-300",
  },
];

export default function ProductHighlights() {
  return (
    <section className="relative py-24 px-6 bg-gray-50 overflow-hidden">
      {/* Background abstract glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-200/20 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-200/20 blur-3xl rounded-full" />

      <div className="relative max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        {highlights.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="relative bg-white/70 backdrop-blur-xl border border-gray-200 rounded-3xl p-8 flex flex-col gap-6 shadow-lg group"
          >
            {/* Icon */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className={`w-16 h-16 rounded-xl flex items-center justify-center text-white shadow-lg bg-gradient-to-br ${item.color}`}
            >
              {item.icon}
            </motion.div>

            {/* Title */}
            <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>

            {/* Description */}
            <p className="text-gray-700">{item.description}</p>

            {/* Subtle Hover Glow */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-300/10 via-cyan-200/10 to-transparent opacity-0 group-hover:opacity-50 transition duration-500 pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
