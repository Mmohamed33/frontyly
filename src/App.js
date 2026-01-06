import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Categories from './components/Categories';
import Items from './components/Items';
import Form from './components/Form';
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Confirmation from './components/Confirmation';

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [categoriesData, setCategoriesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch items from backend on component mount
  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await axios.get('https://testbackend-production-966c.up.railway.app/items');
      if (response.data.success) {
        setCategoriesData(response.data.data.categories);
      }
    } catch (err) {
      console.error('Error fetching items:', err);
      setError('Failed to load items. Please ensure the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setCurrentStep(2);
  };

  const handleItemSelect = (item) => {
    setSelectedItem(item);
    setCurrentStep(3);
  };

  const handleFormSubmit = (updatedData) => {
    // Update local state with new data from backend
    if (updatedData && updatedData.categories) {
      setCategoriesData(updatedData.categories);
    }
    setCurrentStep(4);
  };

  const handleReset = () => {
    setCurrentStep(1);
    setSelectedCategory(null);
    setSelectedItem(null);
    fetchItems(); // Refresh data
  };

  const handleBack = () => {
    if (currentStep === 2) {
      setCurrentStep(1);
      setSelectedCategory(null);
    } else if (currentStep === 3) {
      setCurrentStep(2);
      setSelectedItem(null);
    }
  };

  const steps = [
    { number: 1, name: 'Categories', active: currentStep >= 1 },
    { number: 2, name: 'Items', active: currentStep >= 2 },
    { number: 3, name: 'Form', active: currentStep >= 3 },
    { number: 4, name: 'Confirmation', active: currentStep >= 4 }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 font-semibold">Loading...</p>
        </div>
      </div>
    );
  }

  if (error && categoriesData.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Connection Error</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button 
            onClick={fetchItems}
            className="btn-primary"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">

      {/* <Navbar/> */}

      <Navbar/>


      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-4xl font-bold text-center bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            📝 Registration & Booking System
          </h1>
          
          {/* Progress Steps */}
          <div className="mt-6 flex justify-center items-center space-x-2">
            {steps.map((step, index) => (
              <React.Fragment key={step.number}>
                <div className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold transition-all duration-300 ${
                    step.active 
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white scale-110' 
                      : 'bg-gray-200 text-gray-500'
                  }`}>
                    {step.number}
                  </div>
                  <span className={`ml-2 font-medium hidden sm:inline ${
                    step.active ? 'text-indigo-600' : 'text-gray-400'
                  }`}>
                    {step.name}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-12 h-1 rounded transition-all duration-300 ${
                    step.active ? 'bg-indigo-600' : 'bg-gray-200'
                  }`}></div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-fade-in">
          {currentStep === 1 && (
            <Categories 
              categories={categoriesData} 
              onSelectCategory={handleCategorySelect} 
            />
          )}

          {currentStep === 2 && (
            <Items 
              category={selectedCategory} 
              onSelectItem={handleItemSelect}
              onBack={handleBack}
            />
          )}

          {currentStep === 3 && (
            <Form 
              category={selectedCategory}
              item={selectedItem}
              onSubmit={handleFormSubmit}
              onBack={handleBack}
            />
          )}

          {currentStep === 4 && (
            <Confirmation 
              onReset={handleReset}
            />
          )}
        </div>
      </main>
      <Footer/>

    </div>
  );
}

export default App;