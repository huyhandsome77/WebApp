import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Order() {
  const navigate = useNavigate();

  return (
    <div style={{ background: "#080808", color: "#f5f0e8", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <h1 className="text-4xl" style={{ fontFamily: "'Cormorant Garamond', serif", marginBottom: 20 }}>
        Trang Đặt Món (Order Page)
      </h1>
      <button 
        onClick={() => navigate('/')}
        className="bg-red-500 text-white px-6 py-2 rounded"
      >
        Quay lại trang chủ
      </button>
    </div>
  );
}
