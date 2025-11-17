import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-50 to-gray-100 mt-40 border-t border-gray-200">
      <div className="flex flex-col lg:grid lg:grid-cols-[2fr_1fr_1fr_1.5fr] gap-12 py-16 container mx-auto px-6">
        {/* Company Description */}
        <div className="space-y-6">
          <img 
            src={assets.SBE_Logo} 
            className="w-36 h-auto transition-transform hover:scale-105" 
            alt="Shree Balaji Enterprises" 
          />
          <p className="text-gray-600 leading-relaxed max-w-md">
            Unlock the extraordinary and embrace a life without limits. Imagine waking up every day to 
            endless possibilities, where every moment is a chance to create, inspire, and conquer. 
            This is your time—bold, vibrant, and unstoppable. Dare to dream bigger.
          </p>
       <div className="flex space-x-4">
 
  <div className="w-10 h-10 bg-white rounded-full shadow-sm border border-gray-200 flex items-center justify-center cursor-pointer transition-all hover:shadow-md hover:border-blue-500">
<img src={assets.youtube} alt="twitter" className="w-5 h-5" />
  </div>
  <div className="w-10 h-10 bg-white rounded-full shadow-sm border border-gray-200 flex items-center justify-center cursor-pointer transition-all hover:shadow-md hover:border-blue-500">
    <img src={assets.facebook} alt="linkedin" className="w-5 h-5" />
  </div>
  <div className="w-10 h-10 bg-white rounded-full shadow-sm border border-gray-200 flex items-center justify-center cursor-pointer transition-all hover:shadow-md hover:border-blue-500">
    <img src={assets.instagram} alt="instagram" className="w-5 h-5" />
  </div>
</div>
        </div>

        {/* Quick Links 1 */}
     <div>
  <h3 className="text-lg font-semibold text-gray-900 mb-6 relative inline-block">
    Quick Links
    <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-blue-500"></span>
  </h3>
  <ul className="space-y-3">
    <li>
      <a 
        href="#" 
        className="text-gray-600 hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 inline-block transform"
      >
        Home
      </a>
    </li>
    <li>
      <a 
        href="#" 
        className="text-gray-600 hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 inline-block transform"
      >
 Collection
      </a>
    </li>
    <li>
      <a 
        href="#" 
        className="text-gray-600 hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 inline-block transform"
      >
      About
      </a>
    </li>
    <li>
      <a 
        href="#" 
        className="text-gray-600 hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 inline-block transform"
      >
     Contact
      </a>
    </li>
  </ul>
</div>

        {/* Quick Links 2 */}
      <div>
  <h3 className="text-lg font-semibold text-gray-900 mb-6 relative inline-block">
    Support
    <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-blue-500"></span>
  </h3>
  <ul className="space-y-3">
    <li>
      <a 
        href="#" 
        className="text-gray-600 hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 inline-block transform"
      >
        Help Center
      </a>
    </li>
    <li>
      <a 
        href="#" 
        className="text-gray-600 hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 inline-block transform"
      >
        Privacy Policy
      </a>
    </li>
    <li>
      <a 
        href="#" 
        className="text-gray-600 hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 inline-block transform"
      >
        Terms & Conditions
      </a>
    </li>
    <li>
      <a 
        href="#" 
        className="text-gray-600 hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 inline-block transform"
      >
        Delivery Info
      </a>
    </li>
  </ul>
</div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-6 relative inline-block">
            Get In Touch
            <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-blue-500"></span>
          </h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              </div>
              <span className="text-gray-600">+91-123456789</span>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              </div>
              <span className="text-gray-600">shreebalaji@gmail.com</span>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              </div>
              <span className="text-gray-600">Mumbai, India</span>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-200 bg-white">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © 2025 Shree Balaji Enterprises. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-gray-500">
              <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;