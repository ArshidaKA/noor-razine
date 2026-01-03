import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Globe } from "lucide-react";

const GetInTouch = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 bg-white rounded-3xl shadow-xl overflow-hidden"
        >
          {/* Left Content */}
          <div className="p-10 lg:p-14">
            <h2 className="text-3xl font-bold text-[#071a26] mb-4">
              Get in Touch with Us
            </h2>

            <p className="text-gray-600 mb-10 max-w-xl">
              For enquiries and more information, our team is always ready
              to assist you. Reach out to us using the details below.
            </p>

            {/* Dark Info Cards */}
            <div className="space-y-5">
              <InfoCard
                icon={<Phone size={22} />}
                title="Call Us"
                value="+971 4 572 3659"
              />

              <InfoCard
                icon={<Mail size={22} />}
                title="Email Us"
                value="nrsbspareprtsuae@gmail.com"
              />

             
              <InfoCard
                icon={<MapPin size={22} />}
                title="Address"
                value="Saeed Suhail Building, Ras Al Khor, P.O. Box – 294540"
              />
            </div>
          </div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="hidden lg:block relative"
          >
            <img
              src="https://t3.ftcdn.net/jpg/17/19/77/96/360_F_1719779642_DnX063pHTbfhoXkpyot5fT9vsd4V5JrN.jpg"
              alt="Get in Touch"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[#071a26]/30" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const InfoCard = ({ icon, title, value }) => (
  <motion.div
    whileHover={{ y: -4 }}
    className="flex items-start gap-4 p-6 rounded-2xl bg-[#071a26] text-white shadow-lg hover:shadow-2xl transition"
  >
    <div className="p-3 rounded-xl bg-white/10 text-white">
      {icon}
    </div>
    <div>
      <h4 className="font-semibold text-lg">
        {title}
      </h4>
      <p className="text-sm text-gray-300 mt-1">
        {value}
      </p>
    </div>
  </motion.div>
);

export default GetInTouch;
