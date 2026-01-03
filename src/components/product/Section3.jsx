import { motion } from "framer-motion";

export default function ConnectSectionLight() {
  return (
    <section className="relative bg-white py-28 px-6">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1581091215360-71215a93c504?auto=format&fit=crop&w=1950&q=80"
          alt="Background"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-white/70"></div>
      </div>

      {/* Content */}
      <div className="relative max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
        >
          Connect with us for inquiries and quotes!
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gray-700 text-lg md:text-xl mb-8 leading-relaxed"
        >
          Don’t hesitate to get in touch – we’re eager to assist you and ensure
          you have a seamless experience with our products.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          viewport={{ once: true }}
          href="#contact"
          className="inline-block px-10 py-4 bg-blue-500 hover:bg-blue-400 text-white rounded-2xl font-semibold text-lg shadow-lg transition-transform hover:scale-105"
        >
          Contact Us
        </motion.a>
      </div>
    </section>
  );
}
