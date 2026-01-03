import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Settings,
  Cpu,
  Toolbox,
  Droplet,
  BatteryCharging,
  Package,
  Disc,
  Wrench,
  PlugZap,
  Square,
  Truck,
} from "lucide-react";

const productsData = [
  {
    id: "engine-parts",
    title: "Engine Parts",
    icon: Cpu,
    spareParts: [
      { name: "Oil Filter", brand: "888, OSAKA" },
      { name: "Air Filter", brand: "888, OSAKA" },
      { name: "Cabin Filter", brand: "MAHLE" },
      { name: "Automatic Gear Filter", brand: "-" },
      { name: "Fuel Filter", brand: "888" },
    ],
  },
  {
    id: "body-parts",
    title: "Body Parts",
    icon: Package,
    spareParts: [],
  },
  {
    id: "automotive-tools",
    title: "Automotive Tools",
    icon: Toolbox,
    spareParts: [],
  },
  {
    id: "adhesive",
    title: "Adhesive",
    icon: Wrench,
    spareParts: [],
  },
  {
    id: "gasket-silicon",
    title: "Gasket Silicon",
    icon: Square,
    spareParts: [],
  },
  {
    id: "brake-fluid",
    title: "Brake Fluid",
    icon: Droplet,
    spareParts: [],
  },
  {
    id: "grease",
    title: "Grease",
    icon: Droplet,
    spareParts: [],
  },
  {
    id: "lubricants",
    title: "Lubricants",
    icon: Droplet,
    spareParts: [],
  },
  {
    id: "battery",
    title: "Battery",
    icon: BatteryCharging,
    spareParts: [],
  },
  {
    id: "tire",
    title: "Tire",
    icon: Disc,
    spareParts: [],
  },
  {
    id: "engine-electrical",
    title: "Engine Electrical",
    icon: PlugZap,
    spareParts: [],
  },
  {
    id: "transmission-parts",
    title: "Transmission Parts",
    icon: Truck,
    spareParts: [],
  },
  {
    id: "brake-parts",
    title: "Brake Parts",
    icon: Disc,
    spareParts: [],
  },
];

export default function ProductsAccordion() {
  const [openId, setOpenId] = useState(null);

  function toggle(id) {
    setOpenId(openId === id ? null : id);
  }

  return (
    <section className="bg-[#0B1F3F] min-h-screen p-8">
      <h2 className="text-4xl font-bold text-white mb-12 text-center">
        Our Products
      </h2>
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
        {productsData.map(({ id, title, icon: Icon, spareParts }) => {
          const isOpen = id === openId;
          return (
            <div
              key={id}
              className={`relative bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 cursor-pointer transition-all ${
                isOpen ? "ring-2 ring-blue-400 shadow-xl" : "hover:shadow-xl"
              }`}
              onClick={() => toggle(id)}
              aria-expanded={isOpen}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") toggle(id);
              }}
            >
              {/* Header */}
              <div className="flex items-center gap-4 p-6">
                <div
                  className={`flex items-center justify-center w-12 h-12 rounded-xl transition-colors ${
                    isOpen
                      ? "bg-blue-400 text-white shadow-lg"
                      : "bg-white/20 text-white"
                  }`}
                >
                  <Icon size={24} />
                </div>
                <h3
                  className={`text-lg font-semibold flex-1 transition-colors ${
                    isOpen ? "text-blue-300" : "text-white"
                  }`}
                >
                  {title}
                </h3>
                <svg
                  className={`w-6 h-6 text-white transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>

              {/* Content */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial="collapsed"
                    animate="open"
                    exit="collapsed"
                    variants={{
                      open: { opacity: 1, height: "auto" },
                      collapsed: { opacity: 0, height: 0 },
                    }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="overflow-hidden px-6 pb-6"
                  >
                    {spareParts.length > 0 ? (
                      <table className="w-full text-left border-collapse border border-white/20 rounded-lg overflow-hidden">
                        <thead className="bg-white/10">
                          <tr>
                            <th className="py-2 px-3 border border-white/20 font-semibold text-white">
                              Spare Parts
                            </th>
                            <th className="py-2 px-3 border border-white/20 font-semibold text-white">
                              Brands
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {spareParts.map(({ name, brand }, idx) => (
                            <tr
                              key={idx}
                              className={
                                idx % 2 === 0
                                  ? "bg-white/10 text-white"
                                  : "bg-white/5 text-white/80"
                              }
                            >
                              <td className="py-2 px-3 border border-white/20">
                                {name}
                              </td>
                              <td className="py-2 px-3 border border-white/20">
                                {brand}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <p className="text-white/80 py-4">No details available.</p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
