import React, { useState, useEffect } from "react";
import { 
  FaShoppingCart, FaUser, FaHome, FaBoxOpen, FaGamepad, 
  FaCreditCard, FaHistory, FaInfoCircle, FaBars, FaTimes 
} from "react-icons/fa";
import { MdSearch } from "react-icons/md";
import logo from "../assets/img/logo.png";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState("/");

  useEffect(() => {
    // Client-side only
    setCurrentPath(window.location.pathname);
  }, []);

  const navLinks = [
    { name: "Trang chủ", path: "/", icon: <FaHome /> },
    { name: "Sản phẩm", path: "/basic", icon: <FaBoxOpen /> },
    { name: "Chung sức LQMB", path: "/chungsuc", icon: <FaGamepad /> },
    { name: "Nạp tiền", path: "#", icon: <FaCreditCard /> },
    { name: "Lịch sử", path: "#", icon: <FaHistory /> },
    { name: "Về chúng tôi", path: "#", icon: <FaInfoCircle /> },
  ];

  return (
    <nav className="sticky top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex justify-between items-center">
        {/* Logo */}
        <div className="text-xl font-bold flex items-center gap-2">
          <img src={logo} className="h-10 sm:h-12 rounded-full mr-2 object-contain" alt="Logo" />
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex gap-6 xl:gap-8 text-sm font-medium">
          {navLinks.map((link, index) => {
            const isActive = currentPath === link.path || (link.path !== "/" && currentPath.startsWith(link.path));
            return (
              <a 
                key={index} 
                href={link.path} 
                className={`flex items-center gap-1.5 transition-all duration-200 border-b-2 py-1 ${
                  isActive 
                    ? "text-blue-600 border-blue-600" 
                    : "text-gray-600 border-transparent hover:text-blue-600 hover:border-blue-200"
                }`}
              >
                <span className={`text-lg ${isActive ? "text-blue-600" : "text-gray-400"}`}>
                  {link.icon}
                </span>
                <span>{link.name}</span>
              </a>
            );
          })}
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-4 sm:gap-6 text-xl">
          <span className="cursor-pointer text-gray-600 hover:text-blue-600 transition-colors"><MdSearch /></span>
          <span className="relative cursor-pointer text-gray-600 hover:text-blue-600 transition-colors">
            <FaShoppingCart />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border border-white">
              2
            </span>
          </span>
          <span className="cursor-pointer text-gray-600 hover:text-blue-600 transition-colors hidden sm:block"><FaUser /></span>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-gray-600 hover:text-blue-600 focus:outline-none p-1 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`lg:hidden fixed left-0 w-full bg-white border-b border-gray-100 shadow-xl transition-all duration-300 ease-in-out overflow-hidden z-40 ${
          isMobileMenuOpen ? "max-h-[500px] opacity-100 top-16" : "max-h-0 opacity-0 top-16 pointer-events-none"
        }`}
      >
        <div className="flex flex-col py-3 px-4 gap-1">
          {navLinks.map((link, index) => {
            const isActive = currentPath === link.path || (link.path !== "/" && currentPath.startsWith(link.path));
            return (
              <a 
                key={index} 
                href={link.path} 
                className={`flex items-center gap-3 text-base font-medium p-3.5 rounded-xl transition-all ${
                  isActive
                    ? "bg-blue-50 text-blue-600 shadow-sm border border-blue-100"
                    : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className={`text-xl ${isActive ? "text-blue-600" : "text-gray-400"}`}>
                  {link.icon}
                </span>
                <span>{link.name}</span>
              </a>
            );
          })}
          
          <div className="border-t border-gray-100 pt-3 mt-2 sm:hidden">
            <a href="#" className="flex items-center gap-3 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 p-3.5 rounded-xl transition-all">
              <span className="text-xl text-gray-400"><FaUser /></span>
              <span>Tài khoản của tôi</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
