import { motion } from "framer-motion";

const industries = [
  {
    title: "Automobile Garages & Workshops",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2020/8/GF/JZ/HE/68634089/ship-spare-parts-500x500.jpg",
  },
  {
    title: "Spare Parts Dealers & Distributors",
    image:
      "https://images.pexels.com/photos/813011/pexels-photo-813011.jpeg?cs=srgb&dl=pexels-matthew-barra-178916-813011.jpg&fm=jpg",
  },
  {
    title: "Fleet Operators",
    image:
      "https://media.istockphoto.com/id/1034954168/photo/boat-propellerl-gears-and-ropes.jpg?s=612x612&w=0&k=20&c=-Cm7NwoSnmTA05T0-lv1klcln34U9kSKH4-e-WTfx8U=",
  },
  {
    title: "Marine Workshops & Repair Centers",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3Vn4eywvlDT1ZYBUaTmRv2NL1HBQqdT-qkA&s",
  },
  {
    title: "Ship & Boat Owners",
    image:
      "https://images.unsplash.com/photo-1523731407965-2430cd12f5e4",
  },
  {
    title: "Marine & Offshore Companies",
    image:
      "https://images.unsplash.com/photo-1565373677928-90e963765eac",
  },
];

export default function IndustriesWeServe() {
  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
            Industries <span className="text-blue-600">We Serve</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-xl mx-auto">
            Supporting automotive and marine industries with reliable spare parts solutions
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden border border-gray-100"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-800">
                  {item.title}
                </h3>

                <motion.div
                  whileHover={{ x: 6 }}
                  className="mt-3 inline-flex items-center text-blue-600 text-sm font-medium"
                >
                  Explore Industry
                  <span className="ml-2">→</span>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
