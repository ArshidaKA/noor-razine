import { motion } from "framer-motion";

export default function ProductHero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{
          backgroundImage:
            "url('https://s1.1zoom.me/b5554/950/Sea_Ships_Cruise_liner_522613_1366x768.jpg')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 z-10" />

      {/* Floating highlights (optional abstract shapes) */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-blue-400/20 blur-3xl rounded-full" />
      <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-orange-400/20 blur-3xl rounded-full" />

      {/* Hero Content */}
      <div className="relative z-20 max-w-6xl text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
        >
          Premium Spare Parts <br className="hidden md:block" /> for Automobiles & Marine
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-200 mb-8 max-w-3xl mx-auto"
        >
          High-quality, reliable spare parts for engines, automobiles, and marine equipment. 
          Ensuring operational excellence and peace of mind for every client.
        </motion.p>

        {/* Call-to-Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col md:flex-row justify-center gap-4"
        >
          <a
            href="#products"
            className="px-8 py-3 rounded-2xl bg-blue-500 text-white font-semibold hover:bg-blue-600 transition"
          >
            Explore Products
          </a>
          <a
            href="#contact"
            className="px-8 py-3 rounded-2xl border border-white text-white font-semibold hover:bg-white hover:text-[#071a26] transition"
          >
            Get a Quote
          </a>
        </motion.div>

       
      </div>
    </section>
  );
}
