import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

export default function OurCommitment() {
  return (
    <section className="relative py-28 px-6 overflow-hidden">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/813011/pexels-photo-813011.jpeg?cs=srgb&dl=pexels-matthew-barra-178916-813011.jpg&fm=jpg')",
        }}
      />

      {/* Light overlay for readability */}
      <div className="absolute inset-0 bg-white/20 " />

      <div className="relative max-w-5xl mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#071a26]">
            Our <span className="text-blue-600">Commitment</span>
          </h2>
        </motion.div>

        {/* Glass Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          whileHover={{ y: -6 }}
          className="relative backdrop-blur-xl bg-white/70 border border-white/60 rounded-3xl shadow-xl p-10 md:p-14"
        >
          {/* Gradient glow border */}
          <div className="absolute inset-0 rounded-3xl border border-transparent bg-gradient-to-br from-blue-300/30 via-cyan-300/20 to-transparent pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-start gap-8">
            
            {/* Icon */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="flex-shrink-0 p-4 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg"
            >
              <ShieldCheck size={30} strokeWidth={2} />
            </motion.div>

            {/* Content */}
            <div>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                At <span className="font-semibold text-[#071a26]">Noor Razine</span>, we are committed to
                supporting our clients with dependable spare parts and professional service.
              </p>

              <p className="text-gray-700 text-lg leading-relaxed">
                We understand the importance of operational reliability and work closely with our
                customers to ensure their requirements are met accurately and efficiently.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
