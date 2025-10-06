import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-10 mt-12 shadow-inner animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Grid Sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          
          {/* About */}
          <div className="animate-slide-up">
            <h2 className="text-lg font-semibold mb-3">About Us</h2>
            <p className="text-sm text-gray-200 leading-relaxed">
              We provide a smooth and modern registration & booking experience. 
              Built with 💙 using React & TailwindCSS.
            </p>
          </div>

          {/* Quick Links */}
          <div className="animate-slide-up delay-100">
            <h2 className="text-lg font-semibold mb-3">Quick Links</h2>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-yellow-300 transition">Home</a></li>
              <li><a href="#" className="hover:text-yellow-300 transition">Categories</a></li>
              <li><a href="#" className="hover:text-yellow-300 transition">Booking</a></li>
              <li><a href="#" className="hover:text-yellow-300 transition">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="animate-slide-up delay-200">
            <h2 className="text-lg font-semibold mb-3">Contact</h2>
            <p className="text-sm">📍 Cairo, Egypt</p>
            <p className="text-sm">📧 info@example.com</p>
            <p className="text-sm">📞 +20 1091365241</p>

            {/* Social Media Icons */}
            <div className="flex justify-center md:justify-start gap-4 mt-4">
              <a href="https://www.facebook.com/share/1BJKHgDU3M/" target="_blank" rel="noreferrer" className="hover:scale-125 transition-transform duration-300 hover:text-yellow-300">
                <FaFacebook size={24} />
              </a>
              <a href="https://www.instagram.com/ylyministry?igsh=MWNnbGt4emVsdnQzMQ==" target="_blank" rel="noreferrer" className="hover:scale-125 transition-transform duration-300 hover:text-yellow-300">
                <FaInstagram size={24} />
              </a>
              <a href="https://x.com/YLYMinistry" target="_blank" rel="noreferrer" className="hover:scale-125 transition-transform duration-300 hover:text-yellow-300">
                <FaTwitter size={24} />
              </a>
              <a href="https://www.linkedin.com/company/ylyministry/posts/?feedView=all" target="_blank" rel="noreferrer" className="hover:scale-125 transition-transform duration-300 hover:text-yellow-300">
                <FaLinkedin size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/30 mt-8 pt-4 text-center text-sm text-gray-200">
          © {new Date().getFullYear()} Registration & Booking System. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
