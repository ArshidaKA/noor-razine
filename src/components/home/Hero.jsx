import { motion } from "framer-motion";
import { Users, Package } from "lucide-react";

const MarineHero = () => {
  return (
    <section className="relative min-h-screen w-full bg-[#0b1f2a] overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage:
            "url('https://s1.1zoom.me/b5554/950/Sea_Ships_Cruise_liner_522613_1366x768.jpg')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b1f2a] via-[#0b1f2a]/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-28">
        
        {/* HERO CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <p className="uppercase tracking-widest text-sm text-blue-300 mb-4">
            Marine Supply Solutions
          </p>

          <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold leading-tight mb-6 text-white">
            Ship & Boat <br />
            <span className="text-blue-400">Spare Parts</span> Supply
          </h1>

          <p className="text-gray-300 max-w-xl mb-8">
            We provide high-quality spare parts and equipment for ships,
            boats, and marine engines. Trusted solutions for commercial
            vessels, yachts, and offshore operations worldwide.
          </p>

          {/* CTA */}
          <div className="flex flex-wrap gap-4 mb-16">
            <button className="rounded-full bg-blue-500 px-8 py-3 font-medium text-white hover:bg-blue-600 transition">
              View Products
            </button>
            <button className="rounded-full border border-white/40 px-8 py-3 font-medium text-white hover:bg-white hover:text-[#0b1f2a] transition">
              Contact Us
            </button>
          </div>
        </motion.div>

        {/* FEATURE STRIP */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative bg-white rounded-3xl shadow-2xl overflow-hidden"
        >
          {/* Yellow Accent */}
          <div className="absolute right-0 top-0 h-full w-3 bg-yellow-400" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-8 py-10">
            
            {/* ITEM 1 */}
            <motion.div
              whileHover={{ y: -4 }}
              className="flex items-start gap-4"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-yellow-100">
                <Users className="text-yellow-500" size={28} />
              </div>
              <p className="text-gray-800 font-medium leading-relaxed">
                Team with <strong>20+ years</strong> of marine & auto
                spare parts industry experience
              </p>
            </motion.div>

            {/* ITEM 2 */}
            <motion.div
              whileHover={{ y: -4 }}
              className="flex items-start gap-4"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-yellow-100">
                <Package className="text-yellow-500" size={28} />
              </div>
              <p className="text-gray-800 font-medium leading-relaxed">
                Re-export, wholesale and retail of
                ship & boat spare parts worldwide
              </p>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default MarineHero;
