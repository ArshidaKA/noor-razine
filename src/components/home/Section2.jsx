"use client";

import { motion } from "framer-motion";

const AboutHero = () => {
  return (
    <section className="relative bg-[#f7f9fc] overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_#dbeafe,_transparent_40%)]" />

      <div className="relative max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm uppercase tracking-widest text-blue-600 mb-4">
            About Us
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 text-gray-900">
            Trusted Marine <br />
            <span className="text-blue-600">
              Spare Parts Supplier
            </span>
          </h1>

          <p className="text-gray-600 max-w-xl mb-8 leading-relaxed">
            We specialize in supplying high-quality spare parts and
            equipment for ships, boats, and marine engines. With years
            of industry expertise, we support commercial vessels,
            yachts, and offshore operations worldwide.
          </p>

          <div className="flex flex-wrap gap-4">
        <button className="rounded-full bg-blue-600 px-8 py-3 text-white font-medium hover:bg-blue-700 transition">
know more            </button> 
           
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-xl">
            <img
              src="https://www.wenzelmarine.com/fileadmin/_processed_/d/4/csm_Produkte-Einspritztechnik-Wenzel-Marine_5f7ab42b88.jpg"
              alt="Marine Industry"
              className="h-full w-full object-cover"
            />
          </div>

        
        </motion.div>

      </div>
    </section>
  );
};

export default AboutHero;
