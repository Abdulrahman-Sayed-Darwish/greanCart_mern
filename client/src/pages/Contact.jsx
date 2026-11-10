import { motion } from "framer-motion";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

// غيّر البيانات دي لبيانات متجرك
const CONTACT_INFO = [
  { icon: "📍", label: "Address", value: "123 Main Street, Cairo, Egypt" },
  {
    icon: "📞",
    label: "Phone",
    value: "+20 100 000 0000",
    href: "tel:+201000000000",
  },
  {
    icon: "✉️",
    label: "Email",
    value: "support@yourstore.com",
    href: "mailto:support@yourstore.com",
  },
  { icon: "🕒", label: "Working hours", value: "Sat – Thu, 9:00 AM – 6:00 PM" },
];

const Contact = () => {
  useDocumentTitle("Contact Us");

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="max-w-4xl mx-auto px-6 py-16"
    >
      {/* Header */}
      <div className="text-center max-w-xl mx-auto mb-12">
        <h1 className="text-2xl md:text-3xl font-medium text-gray-800">
          Get in <span className="text-primary font-semibold">Touch</span>
        </h1>
        <p className="text-gray-500 mt-2 text-sm md:text-base">
          Have a question or an issue with an order? Reach out to us through any
          of the channels below and we'll get back to you as soon as possible.
        </p>
      </div>

      {/* Contact cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {CONTACT_INFO.map(({ icon, label, value, href }) => (
          <div
            key={label}
            className="flex items-start gap-4 p-5 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition"
          >
            <span className="w-11 h-11 shrink-0 flex items-center justify-center rounded-full bg-primary/10 text-xl">
              {icon}
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                {label}
              </p>
              {href ? (
                <a
                  href={href}
                  className="text-gray-800 hover:text-primary transition text-sm md:text-base break-words"
                >
                  {value}
                </a>
              ) : (
                <p className="text-gray-800 text-sm md:text-base">{value}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Contact;
