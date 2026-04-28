import React from "react";
import { GiLoveHowl } from "react-icons/gi";
import banner from "../assets/img/banner.jpg";
import chatgpt from "../assets/img/chatgpt.jpg";
import gemini from "../assets/img/gemini.jpg";
import grok from "../assets/img/grok.jpg";

import Navbar from "../components/Navbar";
import TopRecharge from "../components/TopRecharge";
import ProductSection from "../components/ProductSection";
import FeedbackForm from "../components/FeedbackForm";
import Footer from "../components/Footer";
import Popup from "../components/Popup";

const categories = [
  { name: "ChatGPT", img: chatgpt },
  { name: "Gemini", img: gemini },
  { name: "Grok", img: grok }
];

export default function Home() {
  return (
    <div className="bg-[#f9f9fb] text-gray-800">
      <Popup />
      <Navbar />

      {/* HERO */}
      <section className="relative w-full h-[600px] overflow-hidden">
        {/* IMAGE */}
        <div className="absolute inset-0">
          <img
            src={banner}
            className="w-full h-full object-cover object-center"
            alt="Banner"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>
        </div>

        {/* CONTENT */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex flex-col justify-center text-white">
          <div className="w-full mb-4">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-black/50 backdrop-blur-md border border-white/20 text-white shadow-lg text-animate">
              <span>Chào mừng đến với Website của HuyLK</span>
              <GiLoveHowl className="text-pink-400 text-lg animate-pulse" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-4">
            Shop <span className="text-blue-400">Huy LK</span>
          </h1>
          <p className="max-w-lg mb-6 text-gray-200">
            Khám phá các sản phẩm độc quyền dành cho phong cách hiện đại. <br />
            Mua sắm dễ dàng, giao hàng nhanh chóng.
          </p>
          <div className="flex gap-4">
            <button className="bg-white text-black px-6 py-3 rounded-xl hover:scale-105 transition">
              Mua ngay
            </button>
            <button className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-black transition">
              Xem thêm
            </button>
          </div>
        </div>
      </section>

      {/* TOP USERS HERO SECTION */}
      <TopRecharge />

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-10">Danh Mục Sản Phẩm</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((item, i) => (
            <div
              key={i}
              className="relative group rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl"
            >
              <img
                src={item.img}
                className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                alt={item.name}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/60 transition-all duration-500"></div>
              <div className="absolute bottom-4 left-4">
                <h3 className="text-white text-xl font-semibold transform translate-y-2 group-hover:translate-y-0 transition duration-500">
                  {item.name}
                </h3>
                <div className="w-0 h-[2px] bg-white mt-1 group-hover:w-full transition-all duration-500"></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <ProductSection />

      {/* FEEDBACK FORM */}
      <FeedbackForm />

      {/* FOOTER */}
      <Footer />
    </div>
  );
}