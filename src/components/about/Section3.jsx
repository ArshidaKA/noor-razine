import { motion } from "framer-motion";

const features = [
  "Specialized in automobile, engine, and marine spare parts",
  "Wide product range under one roof",
  "Strong supplier and sourcing network",
  "Quality-focused and standards-driven",
  "Enquiry-based competitive pricing",
  "Professional support and timely response",
];

export default function WhyChooseNoorRazine() {
  return (
    <section className="relative overflow-hidden py-20 px-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      
      {/* Decorative Blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Why Choose <br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Noor Razine
            </span>
          </h2>

          <p className="mt-6 text-gray-300 max-w-md">
            Delivering dependable spare parts solutions with expertise, quality,
            and strong global sourcing.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-sm font-semibold shadow-lg"
          >
            Get in Touch
          </motion.button>
        </motion.div>

        {/* Right Feature Cards */}
        <div className="grid sm:grid-cols-2 gap-5">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="group backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-5 shadow-lg"
            >
              <div className="flex items-start gap-4">
                
                {/* Icon */}
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-500">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>

                <p className="text-sm text-gray-200 group-hover:text-white transition">
                  {item}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
