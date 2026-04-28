import React from "react";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import { MdSearch } from "react-icons/md";
import logo from "../assets/img/logo.png";

export default function Navbar() {
  return (
    <nav className="sticky top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
        <div className="text-xl font-bold flex items-center gap-2">
          <img src={logo} className="h-15 rounded-full mr-2" alt="Logo" />
        </div>

        <div className="hidden md:flex gap-8 text-sm font-medium">
          <a href="/" className="text-blue-600 border-b-2 border-blue-600 pb-1">Trang chủ</a>
          <a href="/basic" className="text-gray-600 hover:text-black">Sản phẩm</a>
          <a href="#" className="text-gray-600 hover:text-black">Nạp tiền</a>
          <a href="#" className="text-gray-600 hover:text-black">Lịch sử</a>
          <a href="#" className="text-gray-600 hover:text-black">Về chúng tôi</a>
        </div>

        <div className="flex gap-5 text-xl">
          <span className="cursor-pointer hover:text-blue-600 transition"><MdSearch /></span>
          <span className="relative cursor-pointer hover:text-blue-600 transition">
            <FaShoppingCart />
            <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
              2
            </span>
          </span>
          <span className="cursor-pointer hover:text-blue-600 transition"><FaUser /></span>
        </div>
      </div>
    </nav>
  );
}
