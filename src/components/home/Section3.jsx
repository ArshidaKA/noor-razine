"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const slides = [
  {
    title: "New Generation Marine Engines",
    desc: "Improved efficiency, durability and performance for modern vessels.",
    image: "https://spares-pazari.com/iot-v2/img/new/supply1.png",
  },
  {
    title: "Advanced Navigation Systems",
    desc: "Precision technology ensuring safety and control at sea.",
    image: "https://media.istockphoto.com/id/1307995466/photo/mechanical-engineer-at-work.jpg?s=612x612&w=0&k=20&c=QW1bQk3uVkpx9I4RxxL03LE7yn9inl1er02nfua2aLE=",
  },
  {
    title: "Heavy Duty Ship Components",
    desc: "Engineered for extreme marine environments.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDuL0oPZw6LEOirn9h8z3oGY0jLY03dhUOsw&s",
  },
  {
    title: "Marine Electrical Equipment",
    desc: "Reliable power systems for vessels and offshore units.",
    image: "https://media.istockphoto.com/id/1307995466/photo/mechanical-engineer-at-work.jpg?s=612x612&w=0&k=20&c=QW1bQk3uVkpx9I4RxxL03LE7yn9inl1er02nfua2aLE=   ",
  },
];

const UpdatesSlider = () => {
  const [index, setIndex] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-[#071a26] py-24 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="mb-12">
          <p className="uppercase tracking-widest text-sm text-blue-400 mb-3">
            Updates
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Latest Innovations in Marine Industry
          </h2>
        </div>

        {/* Slider */}
        <div className="relative overflow-hidden">
          <motion.div
            className="flex gap-6"
            animate={{
              x: `-${index * (100 / 3)}%`,
            }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            {slides.concat(slides).map((slide, i) => (
              <div
                key={i}
                className="min-w-[100%] sm:min-w-[50%] lg:min-w-[33.333%]"
              >
                <motion.div
                  whileHover={{ y: -8 }}
                  className="relative h-[340px] rounded-3xl overflow-hidden bg-black"
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="h-full w-full object-cover"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Content */}
                  <div className="absolute bottom-0 p-6">
                    <h4 className="text-lg font-semibold mb-2">
                      {slide.title}
                    </h4>
                    <p className="text-sm text-gray-300">
                      {slide.desc}
                    </p>
                  </div>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default UpdatesSlider;
