import React from 'react';

function Categories({ categories, onSelectCategory }) {
  return (
    <div className="animate-slide-up">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Select a Category
        </h2>
        <p className="text-gray-600">
          Choose from our available categories to get started
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((category) => {
          const totalItems = category.items.reduce((sum, item) => sum + item.count, 0);
          const availableItems = category.items.filter(item => item.count > 0).length;
          
          return (
            <div 
              key={category.id} 
              onClick={() => onSelectCategory(category)}
              className="group relative bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer card-hover"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              
              <div className="p-6 text-center relative z-10">
                <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {category.name}
                </h3>
                
                <div className="space-y-1 text-sm">
                  <p className="text-indigo-600 font-semibold">
                    {availableItems} types available
                  </p>
                  <p className="text-gray-500">
                    {totalItems} items in stock
                  </p>
                </div>
                
                <div className="mt-4 inline-flex items-center text-indigo-600 font-medium group-hover:gap-2 transition-all duration-300">
                  <span>Explore</span>
                  <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Categories;