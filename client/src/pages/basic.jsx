import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function BasicPage() {
  return (
    <div className="bg-[#f9f9fb] text-gray-800 min-h-screen flex flex-col">
      {/* 1. THANH ĐIỀU HƯỚNG */}
      <Navbar />

      {/* 2. NỘI DUNG CHÍNH (MAIN CONTENT) */}
      {/* Sử dụng flex-grow để đẩy Footer luôn nằm dưới cùng nếu nội dung trang quá ngắn */}
      <main className="flex-grow max-w-7xl mx-auto px-6 py-12 w-full">
        
        {/* TIÊU ĐỀ TRANG */}
        <div className="mb-8 border-b pb-4">
          <h1 className="text-3xl font-bold text-gray-800">Tiêu Đề Trang</h1>
          <p className="text-gray-500 mt-2">Đoạn mô tả ngắn gọn về chức năng của trang này.</p>
        </div>
        
        {/* KHUNG NỘI DUNG TRỐNG ĐỂ BẠN THIẾT KẾ */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 min-h-[400px]">
          {/* ---> BẮT ĐẦU CODE GIAO DIỆN CỦA BẠN TẠI ĐÂY <--- */}
          
          <div className="flex items-center justify-center h-full min-h-[300px] border-2 border-dashed border-gray-200 rounded-xl">
            <p className="text-gray-400 font-medium">Nội dung trang web sẽ nằm ở đây...</p>
          </div>

        </div>
      </main>

      {/* 3. CHÂN TRANG */}
      <Footer />
    </div>
  );
}
