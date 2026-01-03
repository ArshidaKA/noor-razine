"use client";

import { motion } from "framer-motion";
import { Phone, Mail, Globe, MapPin } from "lucide-react";

// 👉 replace this with your actual logo path

const Footer = () => {
  return (
    <footer className="bg-[#071a26] text-gray-300 relative overflow-hidden">

      {/* Top Glow Line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* Logo + About */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <img
            src="./logo.png"
            alt="Noor Razine Ships & Boats"
            className="h-30 mb-5"
          />

          <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
            Supplying reliable and high-quality ship and boat spare parts
            for commercial vessels, yachts and marine operations worldwide.
          </p>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <h4 className="text-lg font-semibold text-white mb-4">
            Contact Us
          </h4>

          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-blue-400" />
              <span>+971 4 572 3659</span>
            </li>

            <li className="flex items-center gap-3">
              <Mail size={18} className="text-blue-400" />
              <span>nrsbspareprtsuae@gmail.com</span>
            </li>

            <li className="flex items-center gap-3">
              <Globe size={18} className="text-blue-400" />
              <span>www.noorrazineships.ae</span>
            </li>
          </ul>
        </motion.div>

        {/* Address */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h4 className="text-lg font-semibold text-white mb-4">
            Address
          </h4>

          <div className="flex items-start gap-3 text-sm leading-relaxed">
            <MapPin size={20} className="text-blue-400 mt-1" />
            <p>
              Saeed Suhail Building, <br />
              Ras Al Khor, <br />
              P.O. Box – 294540, <br />
              United Arab Emirates
            </p>
          </div>
        </motion.div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <p>
            © {new Date().getFullYear()} Noor Razine Ships & Boats. All rights reserved.
          </p>

          <p className="tracking-wide">
            Ship • Boat • Marine Spare Parts
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
