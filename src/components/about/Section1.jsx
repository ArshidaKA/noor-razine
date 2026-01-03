import { motion } from "framer-motion";
import { Car, Settings, Anchor } from "lucide-react";
import { Check } from "lucide-react";


export default function AboutContent() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* WHO WE ARE */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center mb-24">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-[#071a26] mb-6">
              Who We Are
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              We are a professionally managed spare parts trading company focused
              on delivering high-quality components that meet industry standards
              and operational requirements.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              Our product portfolio covers automobile systems, engine parts,
              body components, fluids, electrical systems, and marine equipment.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed">
              By maintaining strong supplier relationships and an efficient
              sourcing process, we ensure consistent availability and dependable
              solutions for our clients.
            </p>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://5.imimg.com/data5/SELLER/Default/2020/8/GF/JZ/HE/68634089/ship-spare-parts-500x500.jpg"
              alt="About Us"
              className="rounded-3xl shadow-xl object-cover w-full h-[420px]"
            />
            <div className="absolute inset-0 rounded-3xl bg-[#071a26]/10" />
          </motion.div>
        </div>

        {/* WHAT WE DO */}
        {/* WHAT WE DO */}
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7 }}
  viewport={{ once: true }}
  className="relative"
>
  <h3 className="text-3xl font-bold text-[#071a26] mb-4 text-center">
    What We Do
  </h3>

  <p className="text-gray-600 text-lg text-center max-w-3xl mx-auto mb-16">
    We supply high-quality automobile, engine, and marine spare parts,
    carefully sourced to meet performance and safety standards.
  </p>

  {/* Decorative vertical line */}
  <div className="absolute left-1/2 -top-10 h-full w-px bg-gradient-to-b from-transparent via-[#5fb3d6]/40 to-transparent hidden lg:block" />

  <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative z-10">
    <CreativeInfoCard
      delay={0}
      icon={<Car size={28} />}
      title="Automobile Spare Parts"
      items={[
        "Engine Parts",
        "Brake System Parts",
        "Suspension & Steering Parts",
        "Electrical & Lighting Parts",
        "Filters & Lubricants",
        "Transmission Parts",
        "Body & Exterior Parts",
      ]}
    />

    <CreativeInfoCard
      delay={0.1}
      icon={<Settings size={28} />}
      title="Engine Parts & Components"
      items={[
        "Engine Parts",
        "Engine Fluids",
        "Body Parts",
        "Lighting Parts",
      ]}
    />

    <CreativeInfoCard
      delay={0.2}
      icon={<Anchor size={28} />}
      title="Marine & Ship Spare Parts"
      items={[
        "Marine Engine Parts",
        "Propellers & Shafts",
        "Navigation & Electrical Systems",
        "Cooling & Exhaust Systems",
        "Pumps & Valves",
        "Deck & Hull Equipment",
        "Safety & Marine Accessories",
      ]}
    />
  </div>
</motion.div>


        {/* CLOSING */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 max-w-4xl"
        >
          <p className="text-gray-600 text-lg leading-relaxed">
            All our products are supplied through an enquiry-based model,
            allowing us to understand customer requirements and deliver the
            right solution efficiently.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

const CreativeInfoCard = ({ icon, title, items, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    viewport={{ once: true }}
    whileHover={{ y: -8 }}
    className="relative bg-[#071a26] rounded-3xl p-8 shadow-xl overflow-hidden group"
  >
    {/* Animated glow */}
    <div className="absolute inset-0 bg-gradient-to-br from-[#5fb3d6]/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />

    {/* Header */}
    <div className="flex items-center gap-4 mb-6 relative z-10">
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        className="p-3 rounded-xl bg-white/10 text-[#5fb3d6]"
      >
        {icon}
      </motion.div>

      <h4 className="text-xl font-semibold text-white">
        {title}
      </h4>
    </div>

    {/* List */}
   <ul className="space-y-3 relative z-10">
  {items.map((item, index) => (
    <motion.li
      key={index}
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      viewport={{ once: true }}
      className="flex items-start gap-3 text-gray-300"
    >
      <span className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#5fb3d6]/15 text-[#5fb3d6]">
        <Check size={14} strokeWidth={2.5} />
      </span>

      <span>{item}</span>
    </motion.li>
  ))}
</ul>

  </motion.div>
);
