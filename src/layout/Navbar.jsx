import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "HOME", path: "/" },
  { label: "ABOUT", path: "/about" },
  { label: "PRODUCTS", path: "/products" },
  { label: "CONTACT", path: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [enquireOpen, setEnquireOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="fixed top-4 left-1/2 z-50 w-[95%] max-w-7xl -translate-x-1/2">
        <motion.nav
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className={`flex h-[77px] items-center justify-between px-6 rounded-full transition-all
            ${
              scrolled
                ? "bg-white shadow-lg"
                : "bg-[#071a26]/70 backdrop-blur-md"
            }`}
        >
          {/* LOGO */}
          <Link to="/" className="flex items-center">
            <img src="/logo.png" alt="Logo" className="h-22 object-contain" />
          </Link>

          {/* DESKTOP MENU */}
          <ul
            className={`hidden md:flex items-center gap-18 text-sm font-medium
              ${scrolled ? "text-[#071a26]" : "text-white"}`}
          >
            {navItems.map((item) => {
              const isActive = pathname === item.path;

              return (
                <li key={item.label} className="relative group">
                  <Link
                    to={item.path}
                    className={`transition-colors ${
                      isActive
                        ? "text-[#5fb3d6]"
                        : "hover:text-[#5fb3d6]"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute left-0 -bottom-1 h-[2px] bg-[#5fb3d6] transition-all
                        ${isActive ? "w-full" : "w-0 group-hover:w-full"}`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* RIGHT ACTIONS */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => setEnquireOpen(true)}
              className="rounded-full bg-gradient-to-r from-[#5fb3d6] to-[#3a8fb7] px-6 py-3 text-sm font-semibold text-white shadow-md hover:scale-105 transition"
            >
              Enquire Now
            </button>
          </div>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => setOpen(!open)}
            className={`md:hidden transition-colors ${
              scrolled ? "text-[#071a26]" : "text-white"
            }`}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </motion.nav>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-4 rounded-3xl bg-[#071a26] p-6 shadow-2xl md:hidden"
            >
              <ul className="space-y-5 text-white text-center">
                {navItems.map((item) => {
                  const isActive = pathname === item.path;

                  return (
                    <li key={item.label}>
                      <Link
                        to={item.path}
                        onClick={() => setOpen(false)}
                        className={`block text-lg font-medium transition ${
                          isActive
                            ? "text-[#5fb3d6]"
                            : "hover:text-[#5fb3d6]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <button
                    onClick={() => {
                      setEnquireOpen(true);
                      setOpen(false);
                    }}
                    className="w-full rounded-full bg-gradient-to-r from-[#5fb3d6] to-[#3a8fb7] py-3 font-semibold"
                  >
                    Enquire Now
                  </button>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

     {/* ENQUIRE MODAL – GLASSMORPHISM */}
<AnimatePresence>
  {enquireOpen && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md"
      onClick={() => setEnquireOpen(false)}
    >
      <motion.div
        initial={{ scale: 0.9, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 30, opacity: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-[92%] max-w-md rounded-3xl border border-white/20 
        bg-white/10 backdrop-blur-xl p-8 shadow-[0_20px_80px_rgba(0,0,0,0.4)]"
      >
        {/* Glow */}
        <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-[#5fb3d6]/30 blur-3xl" />
        <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[#3a8fb7]/30 blur-3xl" />

        {/* Close */}
        <button
          onClick={() => setEnquireOpen(false)}
          className="absolute right-4 top-4 text-white/70 hover:text-white"
        >
          <X size={22} />
        </button>

        {/* Content */}
        <h2 className="text-2xl font-semibold text-white">
          Enquire Now
        </h2>
        <p className="mt-2 text-sm text-white/70">
          Let us know your requirements — we’ll get back shortly.
        </p>

        <form className="mt-6 space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full rounded-xl bg-white/20 px-4 py-3 text-white placeholder-white/60 
            outline-none ring-1 ring-white/20 focus:ring-[#5fb3d6]"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full rounded-xl bg-white/20 px-4 py-3 text-white placeholder-white/60 
            outline-none ring-1 ring-white/20 focus:ring-[#5fb3d6]"
          />
          <textarea
            rows="4"
            placeholder="Your Message"
            className="w-full rounded-xl bg-white/20 px-4 py-3 text-white placeholder-white/60 
            outline-none ring-1 ring-white/20 focus:ring-[#5fb3d6]"
          />

          <button
            type="submit"
            className="mt-4 w-full rounded-full bg-gradient-to-r from-[#5fb3d6] to-[#3a8fb7] 
            py-3 font-semibold text-white shadow-lg hover:scale-[1.02] transition"
          >
            Send Enquiry
          </button>
        </form>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

    </>
  );
}
