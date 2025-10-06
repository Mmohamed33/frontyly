import React from "react";

function Navbar({ currentStep, setCurrentStep }) {
  const links = [
    { number: 1, name: "Categories" },
    { number: 2, name: "Items" },
    { number: 3, name: "Form" },
    { number: 4, name: "Confirmation" },
  ];

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-3 cursor-pointer">
          <img 
            src="/ylylogo.jpg" 
            alt="Logo" 
            className="h-10 w-10 object-contain"
          />
          <span className="text-2xl font-bold">
            YlY Bazaar
          </span>
        </div>

        {/* Links */}
        <div className="space-x-6 hidden md:flex">
          {links.map((link) => (
            <button
              key={link.number}
              onClick={() => setCurrentStep(link.number)}
              className={`transition-all duration-200 ${
                currentStep === link.number
                  ? "font-bold border-b-2 border-white"
                  : "opacity-80 hover:opacity-100"
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;