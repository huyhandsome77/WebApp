import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ChungSuc() {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [link, setLink] = useState("");
  
  // Giả lập số dư của user (có thể lấy từ API sau này)
  const balance = 50000;
  
  const packages = [
    { id: 1, name: "25 bước", price: 10000, desc: "Hoàn thành nhanh chóng" },
    { id: 2, name: "50 bước", price: 20000, desc: "Phổ biến nhất" },
    { id: 3, name: "100 bước", price: 35000, desc: "Tiết kiệm hơn" },
    { id: 4, name: "200 bước", price: 60000, desc: "Siêu tiết kiệm" },
  ];

  const selectedPrice = packages.find(p => p.id === selectedPackage)?.price || 0;

  return (
    <div className="bg-[#f9f9fb] text-gray-800 min-h-screen flex flex-col relative overflow-hidden">
      {/* Background decoration elements for glassmorphism */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 w-96 h-96 bg-blue-400/20 rounded-full mix-blend-multiply filter blur-[80px]"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-purple-400/20 rounded-full mix-blend-multiply filter blur-[80px]"></div>
        <div className="absolute bottom-20 left-1/3 w-96 h-96 bg-pink-400/20 rounded-full mix-blend-multiply filter blur-[80px]"></div>
      </div>

      {/* Wrapper có z-index để nằm trên background */}
      <div className="relative z-10 flex flex-col flex-grow w-full">
        {/* 1. THANH ĐIỀU HƯỚNG */}
        <Navbar />

      {/* 2. NỘI DUNG CHÍNH (MAIN CONTENT) */}
      <main className="flex-grow max-w-7xl mx-auto px-6 py-12 w-full">
        
        {/* TIÊU ĐỀ TRANG */}
        <div className="mb-8 border-b pb-4">
          <h1 className="text-3xl font-bold text-gray-800">Sự kiện chung sức Liên Quân</h1>
          <p className="text-gray-500 mt-2">Hỗ trợ chéo link sự kiện nhanh chóng và tự động 24/7</p>
        </div>
        
        {/* KHUNG NỘI DUNG */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column: Form Input */}
          <div className="flex-1 bg-white/70 backdrop-blur-xl p-6 lg:p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/60">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-blue-50/80 flex items-center justify-center text-blue-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-gray-800">Thông tin dịch vụ</h2>
            </div>
            
            {/* Package Selection */}
            <div className="mb-8">
              <label className="block text-sm font-bold text-gray-700 mb-4">CHỌN GÓI DỊCH VỤ</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {packages.map(pkg => (
                  <label 
                    key={pkg.id} 
                    className={`cursor-pointer border-2 rounded-2xl p-4 flex items-center transition-all duration-200 ${
                      selectedPackage === pkg.id 
                        ? 'border-blue-500 bg-blue-50/50 shadow-md shadow-blue-100/50' 
                        : 'border-gray-100 hover:border-blue-200 hover:bg-gray-50/50'
                    }`}
                  >
                    <input 
                      type="radio" 
                      name="package" 
                      value={pkg.id} 
                      className="hidden" 
                      onChange={() => setSelectedPackage(pkg.id)} 
                      checked={selectedPackage === pkg.id} 
                    />
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-4 flex-shrink-0 transition-colors ${
                      selectedPackage === pkg.id ? 'border-blue-600' : 'border-gray-300'
                    }`}>
                      {selectedPackage === pkg.id && <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />}
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-gray-800 text-lg">{pkg.name}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{pkg.desc}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-blue-600">{pkg.price.toLocaleString()}đ</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Link Input */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">NHẬP LINK CHUNG SỨC</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
                  </svg>
                </div>
                <input 
                  type="text" 
                  placeholder="Ví dụ: https://chungsuc.lienquan.garena.vn/..." 
                  className="w-full border-2 border-gray-200 rounded-2xl pl-11 pr-4 py-3.5 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-gray-700" 
                  value={link} 
                  onChange={(e) => setLink(e.target.value)} 
                />
              </div>
              <p className="text-sm text-gray-500 mt-3 flex items-start gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-500 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                <span>Vui lòng kiểm tra kỹ link trước khi thanh toán, hệ thống không hoàn tiền nếu điền sai link.</span>
              </p>
            </div>
          </div>

          {/* Right Column: Summary */}
          <div className="w-full lg:w-[400px]">
            <div className="bg-white/70 backdrop-blur-xl p-6 lg:p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/60 sticky top-6">
              <h2 className="text-xl font-bold mb-6 text-gray-800">Thanh toán</h2>
              
              <div className="space-y-4 mb-8 bg-gray-50/80 p-5 rounded-2xl border border-gray-100">
                <div className="flex justify-between items-center pb-4 border-b border-gray-200/80">
                  <span className="text-gray-500 font-medium">Số dư hiện tại</span>
                  <span className="font-bold text-emerald-600 text-lg">{balance.toLocaleString()}đ</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-gray-200/80">
                  <span className="text-gray-500 font-medium">Gói đã chọn</span>
                  <span className="font-semibold text-gray-800">
                    {selectedPackage ? packages.find(p => p.id === selectedPackage).name : '--'}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-gray-800 font-bold">Tổng thanh toán</span>
                  <span className="text-2xl font-black text-red-500">{selectedPrice.toLocaleString()}đ</span>
                </div>
              </div>

              <button 
                disabled={!selectedPackage || !link.trim()} 
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 px-4 rounded-2xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none flex justify-center items-center gap-2 group"
              >
                <span className="text-lg">Thanh toán ngay</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
                </svg>
              </button>
              
              {selectedPrice > balance && (
                <div className="mt-4 p-3.5 bg-red-50 text-red-600 rounded-xl text-sm font-medium flex items-start gap-2.5 border border-red-100">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                  <span>Số dư của bạn không đủ. Vui lòng nạp thêm để tiếp tục!</span>
                </div>
              )}
              
              {/* Trust indicators */}
              <div className="mt-8 pt-6 border-t border-gray-100 grid grid-cols-2 gap-4">
                <div className="flex items-center justify-center gap-2 text-xs text-gray-500 font-medium">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-emerald-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  Giao dịch an toàn
                </div>
                <div className="flex items-center justify-center gap-2 text-xs text-gray-500 font-medium">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-500" viewBox="0 0 20 20" fill="currentColor"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" /></svg>
                  Hỗ trợ 24/7
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      </div>
      {/* 3. CHÂN TRANG */}
      <Footer />
    </div>
  );
}
