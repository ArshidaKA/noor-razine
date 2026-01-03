import { motion } from "framer-motion";
import { Target, Lightbulb, Heart } from "lucide-react";

const data = [
  {
    icon: <Target size={28} />,
    title: "Our Mission",
    color: "bg-orange-400",
    description:
      "To supply reliable, high-quality automobile and marine spare parts while building long-term relationships through transparency, professionalism, and consistent service excellence.",
  },
  {
    icon: <Lightbulb size={28} />,
    title: "Our Vision",
    color: "bg-blue-400",
    description:
      "To become a trusted and recognized spare parts trading partner in the automotive and marine industry, known for product quality, timely support, and customer-focused solutions.",
  },
  {
    icon: <Heart size={28} />,
    title: "Our Values",
    color: "bg-green-400",
    description: [
      "Integrity and Transparency in All Dealings",
      "Customer-Centric Approach to Service",
     ,
    ],
  },
];

export default function MissionVisionValues() {
  return (
    <section className="relative py-24 px-6 bg-[#071a26] overflow-hidden">
      
      {/* Soft background glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/20 blur-3xl rounded-full" />

      <div className="relative max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        {data.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-xl flex flex-col gap-6 group"
          >
            {/* Icon */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className={`${item.color} w-16 h-16 rounded-xl flex items-center justify-center text-white shadow-lg`}
            >
              {item.icon}
            </motion.div>

            {/* Title */}
            <h3 className="text-xl font-bold text-white">{item.title}</h3>

            {/* Content */}
            {Array.isArray(item.description) ? (
              <ul className="space-y-3 text-gray-200 list-none">
                {item.description.map((val, i) => (
                  <motion.li
                    key={i}
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <span className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-400 text-white">
                      ✓
                    </span>
                    <span>{val}</span>
                  </motion.li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-200">{item.description}</p>
            )}

            {/* Hover Glow */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/10 via-cyan-300/10 to-transparent opacity-0 group-hover:opacity-50 transition duration-500 pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
