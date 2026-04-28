import React from "react";
import banner1 from "../assets/img/banner1.jpg";

export default function TopRecharge() {
  const topUsers = [
    { name: "Tqu****", money: "107.976.200", rank: 1 },
    { name: "chj****", money: "7.040.000", rank: 2 },
    { name: "ptu****", money: "5.100.000", rank: 3 },
    { name: "luc***********", money: "4.070.000", rank: 4 },
    { name: "led*****", money: "3.500.000", rank: 5 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="grid md:grid-cols-3 gap-6 items-stretch">

        {/* LEFT BANNER */}
        <div className="md:col-span-2 h-full">
          <div className="h-full rounded-2xl overflow-hidden shadow-lg border-4 border-orange-300">
            <img
              src={banner1}
              className="w-full h-full object-cover"
              alt="Banner Khuyến Mãi"
            />
          </div>
        </div>

        {/* RIGHT TOP CARD */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          {/* HEADER */}
          <div className="bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold text-center py-3 text-lg">
            🏆 TOP Nạp Tháng 04/2026
          </div>

          {/* LIST */}
          <div className="p-4 space-y-3">
            {topUsers.map((item, index) => (
              <div
                key={index}
                className={`flex justify-between items-center px-4 py-3 rounded-xl ${
                  index === 0 ? "bg-yellow-100" : "bg-gray-100"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="font-bold">{index + 1}</span>
                  <span>{item.name}</span>
                </div>

                <span className="text-red-500 font-semibold">
                  +{item.money} đ
                </span>
              </div>
            ))}
          </div>

          {/* BUTTON */}
          <div className="p-4">
            <button className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-semibold transition">
              👉 NẠP TIỀN NGAY
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
