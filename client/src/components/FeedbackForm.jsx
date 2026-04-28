import React from "react";

export default function FeedbackForm() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-8">
      <div className="bg-white shadow-lg p-6 md:p-8 rounded-3xl border-l-8 border-red-400 flex flex-col lg:flex-row items-center gap-6 lg:gap-8">
        
        <div className="lg:w-1/4 text-center lg:text-left">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Góp ý cho chúng tôi
          </h2>
          <p className="text-gray-500 text-sm">
            Chúng tôi luôn lắng nghe để hoàn thiện hơn.
          </p>
        </div>

        <form className="lg:w-3/4 w-full flex flex-col md:flex-row gap-3">
          <input 
            type="text" 
            placeholder="Họ tên" 
            className="w-full md:w-1/4 lg:w-1/5 px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition text-sm"
          />
          <input 
            type="email" 
            placeholder="Email" 
            className="w-full md:w-1/4 lg:w-1/5 px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition text-sm"
          />
          <input 
            type="text" 
            placeholder="Nội dung góp ý..." 
            className="w-full md:flex-1 px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition text-sm"
          />
          <button 
            type="button" 
            className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-xl transition duration-300 shadow-md hover:shadow-lg whitespace-nowrap text-sm flex-shrink-0"
          >
            Gửi ngay
          </button>
        </form>
      </div>
    </section>
  );
}
