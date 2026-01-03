import { motion } from "framer-motion";

const features = [
  {
    title: "Specialized Expertise",
    text: "Specialized in automobile, engine, and marine spare parts.",
  },
  {
    title: "Complete Product Range",
    text: "Wide product range available under one roof.",
  },
  {
    title: "Strong Supplier Network",
    text: "Backed by a strong and reliable supplier and sourcing network.",
  },
  {
    title: "Quality Driven",
    text: "Quality-focused approach following industry standards.",
  },
  {
    title: "Competitive Pricing",
    text: "Enquiry-based pricing ensuring maximum value.",
  },
  {
    title: "Professional Support",
    text: "Timely responses with professional customer support.",
  },
];

export default function WhyChooseNoorRazine() {
  return (
    <section className="bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Choose <span className="text-blue-600">Noor Razine</span>
          </h2>
          <p className="text-gray-600 mt-3">
            Trusted partner for reliable spare parts and professional service
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-xl shadow-md p-6 border border-gray-100"
            >
              <div className="flex items-start gap-4">
                {/* Check Icon */}
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 mt-1 text-sm">
                    {item.text}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
