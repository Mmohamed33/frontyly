import React from "react";
import { motion } from "framer-motion";

function Confirmation({ onReset, onHome }) {
  return (
    <motion.div
      className="max-w-2xl mx-auto"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Animated Header */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-12 text-center relative overflow-hidden">
          {/* Funny Boy Animation */}
          <motion.div
            className="absolute inset-0 flex justify-center items-center"
            initial={{ scale: 0 }}
            animate={{ scale: [0.8, 1.1, 1], rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <motion.div
              className="w-24 h-24 bg-blue-200 rounded-full flex justify-center items-center shadow-lg"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <span className="text-5xl">👦</span>
            </motion.div>
          </motion.div>

          <h2 className="relative text-4xl font-bold text-white mb-2 z-10">
            Booking Confirmed!
          </h2>
          <p className="relative text-blue-50 text-lg z-10">
            Your registration has been successfully processed 🎉
          </p>
        </div>

        {/* Body */}
        <div className="p-8 space-y-6 text-center">
          <p className="text-gray-700 text-lg">
            Thank you for your booking! Your information has been saved to our
            records.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: "📧", title: "Email Sent", desc: "Check your inbox" },
              { icon: "💾", title: "Data Saved", desc: "Securely stored" },
              { icon: "📊", title: "Stock Updated", desc: "Inventory adjusted" },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 shadow"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="text-3xl mb-2">{item.icon}</div>
                <p className="text-sm font-semibold text-gray-700">
                  {item.title}
                </p>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6">
            <button
              onClick={onReset}
              className="btn-primary bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl shadow-md flex items-center justify-center gap-2"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Book Another Item
            </button>

            <button
              onClick={onHome}
              className="btn-secondary bg-indigo-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl shadow-md flex items-center justify-center gap-2"
            >
              🏠 Go to Home
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default Confirmation;
