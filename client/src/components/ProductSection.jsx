import React, { useState, useEffect, useRef } from "react";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";

export default function ProductSection() {
  const [products, setProducts] = useState([]);
  const sliderRef = useRef(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const slideLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const slideRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-white py-16 relative group/section">
      <div className="max-w-7xl mx-auto px-6 relative">
        <h2 className="text-3xl font-bold text-center mb-12">
          SẢN PHẨM BÁN CHẠY
        </h2>

        {/* Nút điều hướng trái */}
        {products.length > 4 && (
          <button 
            onClick={slideLeft}
            className="absolute -left-5 top-[55%] -translate-y-1/2 z-10 bg-white shadow-xl border border-gray-100 rounded-full p-3 
                       text-gray-600 hover:text-black hover:scale-110 transition opacity-0 group-hover/section:opacity-100 hidden md:block"
          >
            <MdChevronLeft size={24} />
          </button>
        )}

        {/* Nút điều hướng phải */}
        {products.length > 4 && (
          <button 
            onClick={slideRight}
            className="absolute -right-5 top-[55%] -translate-y-1/2 z-10 bg-white shadow-xl border border-gray-100 rounded-full p-3 
                       text-gray-600 hover:text-black hover:scale-110 transition opacity-0 group-hover/section:opacity-100 hidden md:block"
          >
            <MdChevronRight size={24} />
          </button>
        )}

        <div 
          ref={sliderRef}
          className="flex overflow-x-auto gap-6 snap-x snap-mandatory scroll-smooth pb-4 [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {products.map((item) => (
            <div 
              key={item._id} 
              className="group snap-start flex-shrink-0 w-[calc(50%-12px)] md:w-[calc(25%-18px)]"
            >

              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={item.images?.[0]?.url || "/img/default.jpg"}
                  className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
                />

                <button className="absolute bottom-4 left-4 right-4 bg-white py-2 rounded-xl opacity-0 group-hover:opacity-100 transition">
                  Thêm vào giỏ hàng
                </button>
              </div>

              <h4 className="mt-3 font-semibold">
                {item.name}
              </h4>

              <p className="text-gray-500">
                {item.price?.toLocaleString()} VND
              </p>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
