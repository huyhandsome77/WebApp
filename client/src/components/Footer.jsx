import React from "react";
import logo from "../assets/img/logo.png";
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { IoMail } from "react-icons/io5";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Cột 1: Thông tin shop */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <img src={logo} className="h-12 w-12 object-cover bg-white rounded-full p-1" alt="Logo" />
            <span className="text-2xl font-bold text-white tracking-wide">HuyLK Shop</span>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed mb-6">
            Cung cấp các sản phẩm dịch vụ số, tài khoản cao cấp và giải pháp phần mềm tốt nhất với giá cả cạnh tranh. Uy tín tạo nên thương hiệu.
          </p>
          <div className="flex gap-3">
            <a href="#" className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center hover:bg-red-500 hover:text-white transition duration-300 shadow-lg group">
              <span className="font-bold text-lg group-hover:scale-110 transition">f</span>
            </a>
            <a href="#" className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center hover:bg-red-500 hover:text-white transition duration-300 shadow-lg group">
              <span className="font-bold text-lg group-hover:scale-110 transition">yt</span>
            </a>
            <a href="#" className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center hover:bg-red-500 hover:text-white transition duration-300 shadow-lg group">
              <span className="font-bold text-lg group-hover:scale-110 transition">ig</span>
            </a>
          </div>
        </div>

        {/* Cột 2: Danh mục */}
        <div>
          <h4 className="text-white font-bold mb-6 text-lg uppercase tracking-wider">Danh Mục</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-red-400 transition flex items-center gap-2 group"><span className="w-1.5 h-1.5 bg-gray-600 group-hover:bg-red-500 transition rounded-full"></span> Tài khoản ChatGPT</a></li>
            <li><a href="#" className="hover:text-red-400 transition flex items-center gap-2 group"><span className="w-1.5 h-1.5 bg-gray-600 group-hover:bg-red-500 transition rounded-full"></span> Nâng cấp Gemini</a></li>
            <li><a href="#" className="hover:text-red-400 transition flex items-center gap-2 group"><span className="w-1.5 h-1.5 bg-gray-600 group-hover:bg-red-500 transition rounded-full"></span> Tài khoản Grok</a></li>
            <li><a href="#" className="hover:text-red-400 transition flex items-center gap-2 group"><span className="w-1.5 h-1.5 bg-gray-600 group-hover:bg-red-500 transition rounded-full"></span> Phần mềm bản quyền</a></li>
          </ul>
        </div>

        {/* Cột 3: Hỗ trợ */}
        <div>
          <h4 className="text-white font-bold mb-6 text-lg uppercase tracking-wider">Hỗ Trợ</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-red-400 transition flex items-center gap-2 group"><span className="w-1.5 h-1.5 bg-gray-600 group-hover:bg-red-500 transition rounded-full"></span> Hướng dẫn mua hàng</a></li>
            <li><a href="#" className="hover:text-red-400 transition flex items-center gap-2 group"><span className="w-1.5 h-1.5 bg-gray-600 group-hover:bg-red-500 transition rounded-full"></span> Chính sách bảo hành</a></li>
            <li><a href="#" className="hover:text-red-400 transition flex items-center gap-2 group"><span className="w-1.5 h-1.5 bg-gray-600 group-hover:bg-red-500 transition rounded-full"></span> Chính sách hoàn tiền</a></li>
            <li><a href="#" className="hover:text-red-400 transition flex items-center gap-2 group"><span className="w-1.5 h-1.5 bg-gray-600 group-hover:bg-red-500 transition rounded-full"></span> Câu hỏi thường gặp</a></li>
          </ul>
        </div>

        {/* Cột 4: Liên hệ */}
        <div>
          <h4 className="text-white font-bold mb-6 text-lg uppercase tracking-wider">Liên Hệ</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3 items-start">
              <span className="text-red-500 text-lg mt-0.5"><FaLocationDot /></span> 
              <span className="leading-relaxed">350/47/5 Lê Đức Thọ, Phường 6, Quận Gò Vấp, TP. Hồ Chí Minh</span>
            </li>
            <li className="flex gap-3 items-center">
              <span className="text-red-500 text-lg"><FaPhoneAlt /></span> 
              <span className="hover:text-white transition cursor-pointer">038 6699 723</span>
            </li>
            <li className="flex gap-3 items-center">
              <span className="text-red-500 text-lg"><IoMail /></span> 
              <span className="hover:text-white transition cursor-pointer">soicaca77@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-gray-500 text-center md:text-left">
          © 2026 <span className="text-white font-semibold">HuyLK Shop</span>. Tự hào phục vụ bạn.
        </p>
        <div className="flex gap-3 opacity-70 hover:opacity-100 transition duration-300">
          <div className="bg-white px-2 py-1 rounded flex items-center cursor-pointer">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4" />
          </div>
          <div className="bg-white px-2 py-1 rounded flex items-center cursor-pointer">
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4" />
          </div>
          <div className="bg-white px-2 py-1 rounded flex items-center cursor-pointer">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
          </div>
        </div>
      </div>
    </footer>
  );
}
