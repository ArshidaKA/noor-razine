import { motion } from "framer-motion";

export default function AboutHero() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-[#071a26] overflow-hidden">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center filter brightness-50"
        style={{
          backgroundImage: "url('https://t3.ftcdn.net/jpg/17/19/77/96/360_F_1719779642_DnX063pHTbfhoXkpyot5fT9vsd4V5JrN.jpg')",
        }}
        aria-hidden="true"
      />

      {/* Background Accent Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-72 h-72 bg-[#5fb3d6]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#5fb3d6]/10 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          {/* Breadcrumb */}
          <p className="text-sm uppercase tracking-widest text-[#5fb3d6] mb-4">
            Home / About Us
          </p>

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            Building Trust in
            <span className="block text-[#5fb3d6]">
              Marine & Industrial Solutions
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 text-lg text-gray-300 max-w-2xl">
            NOOR RAZINE SHIPS & BOATS SPARE PARTS & COMPONENTS TRADING L.L.C S.O.C
            is committed to delivering high-quality marine and industrial spare
            parts with reliability, precision, and long-term partnerships.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
