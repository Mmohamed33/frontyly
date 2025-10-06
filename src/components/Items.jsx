import React from 'react';
import { motion } from 'framer-motion';

function Items({ category, onSelectItem, onBack }) {
  // Filter items that have count > 0
  const availableItems = category.items.filter(item => item.count > 0);

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
    hover: { scale: 1.05, boxShadow: "0px 8px 20px rgba(0,0,0,0.15)" }
  };

  return (
    <motion.div
      className="animate-slide-up"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <button 
        onClick={onBack}
        className="btn-secondary mb-6 inline-flex items-center gap-2"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Categories
      </button>
      
      <div className="text-center mb-8">
        <motion.div 
          className="text-5xl mb-3"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
        >
          {category.icon}
        </motion.div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          {category.name}
        </h2>
        <p className="text-gray-600">
          Select an item to book - {availableItems.length} items available
        </p>
      </div>

      {availableItems.length === 0 ? (
        <motion.div 
          className="bg-white rounded-2xl shadow-lg p-12 text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-6xl mb-4">😔</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">No Items Available</h3>
          <p className="text-gray-600 mb-6">All items in this category are currently booked.</p>
          <button onClick={onBack} className="btn-primary">
            Choose Another Category
          </button>
        </motion.div>
      ) : (
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          variants={containerVariants}
        >
          {category.items.map((item, index) => (
            <motion.div
              key={index}
              onClick={() => item.count > 0 && onSelectItem(item)}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 ${
                item.count > 0 
                  ? 'cursor-pointer card-hover' 
                  : 'opacity-50 cursor-not-allowed'
              }`}
              variants={cardVariants}
              whileHover="hover"
            >
              {/* صورة المنتج */}
              <motion.img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-48 object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />

              {/* بيانات المنتج */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-800">
                    {item.name}
                  </h3>
                  <div className={`flex items-center justify-center w-12 h-12 rounded-full font-bold text-lg ${
                    item.count > 5 
                      ? 'bg-green-100 text-green-600' 
                      : item.count > 0 
                        ? 'bg-yellow-100 text-yellow-600' 
                        : 'bg-red-100 text-red-600'
                  }`}>
                    {item.count}
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className={`font-medium ${
                    item.count > 5 
                      ? 'text-green-600' 
                      : item.count > 0 
                        ? 'text-yellow-600' 
                        : 'text-red-600'
                  }`}>
                    {item.count > 0 ? `${item.count} Available` : 'Out of Stock'}
                  </span>
                  
                  {item.count > 0 && (
                    <span className="inline-flex items-center text-indigo-600 font-medium">
                      Book Now
                      <motion.svg 
                        className="w-4 h-4 ml-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        initial={{ x: 0 }}
                        animate={{ x: [0, 5, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </motion.svg>
                    </span>
                  )}
                </div>
                
                {item.count > 0 && item.count <= 3 && (
                  <motion.div 
                    className="mt-3 bg-yellow-50 border border-yellow-200 rounded-lg p-2 text-xs text-yellow-700 font-medium"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    ⚠️ Limited Stock!
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}

export default Items;
