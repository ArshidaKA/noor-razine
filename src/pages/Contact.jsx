"use client";

import { motion } from "framer-motion";
import { Phone, Mail, Globe, MapPin, Send } from "lucide-react";

const ContactSection = () => {
  return (
    <section className="relative py-28 overflow-hidden text-white">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#061b2f] via-[#0b3c5d] to-[#0a2540]" />

      {/* Soft Glow */}
      <div className="absolute -top-40 -right-40 h-96 w-96 bg-blue-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -left-40 h-96 w-96 bg-cyan-400/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Contact us
          </h2>
          <p className="text-blue-200 max-w-2xl mx-auto">
            Connect with Noor Razine Ships & Boats for trusted marine spare
            parts and professional support.
          </p>
        </motion.div>

        {/* Top Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {[
            {
              title: "Head Office",
              text: "Saeed Suhail Building, Ras Al Khor, P.O. Box – 294540, UAE",
              icon: <MapPin />,
            },
            {
              title: "Contact Details",
              text: "+971 4 572 3659\nnrsbspareprtsuae@gmail.com",
              icon: <Phone />,
            },
            {
              title: "Website",
              text: "www.noorrazineships.ae",
              icon: <Globe />,
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20"
            >
              <div className="flex items-center gap-4 mb-3 text-blue-300">
                {item.icon}
                <h4 className="font-semibold">{item.title}</h4>
              </div>
              <p className="text-sm text-gray-200 whitespace-pre-line">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">

          {/* Left – Company Info + Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold mb-6 leading-snug">
              NOOR RAZINE SHIPS & BOATS <br />
              SPARE PARTS 
            </h3>

            <ul className="space-y-4 text-sm text-blue-100 mb-8">
              <li className="flex items-start gap-3">
                <MapPin className="text-cyan-400 mt-1" />
                <span>
                  Saeed Suhail Building, Ras Al Khor <br />
                  P.O. Box – 294540, UAE
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-cyan-400" />
                <span>+971 4 572 3659</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-cyan-400" />
                <span>nrsbspareprtsuae@gmail.com</span>
              </li>
            </ul>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-white/20">
              <iframe
                title="Map"
                src="https://maps.google.com/maps?q=Ras%20Al%20Khor%20Dubai&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-64"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Right – Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20"
          >
            <h3 className="text-2xl font-semibold mb-6">
              Send Us a Message
            </h3>

            <form className="space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full rounded-lg bg-[#061b2f] border border-white/20 px-4 py-3 text-sm focus:outline-none focus:border-cyan-400"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full rounded-lg bg-[#061b2f] border border-white/20 px-4 py-3 text-sm focus:outline-none focus:border-cyan-400"
              />
              <input
                type="tel"
                placeholder="Contact Number"
                className="w-full rounded-lg bg-[#061b2f] border border-white/20 px-4 py-3 text-sm focus:outline-none focus:border-cyan-400"
              />
              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full rounded-lg bg-[#061b2f] border border-white/20 px-4 py-3 text-sm focus:outline-none focus:border-cyan-400"
              />

              <button
                type="submit"
                className="flex items-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-[#061b2f] px-8 py-3 rounded-full font-semibold transition"
              >
                <Send size={16} />
                Send Message
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
