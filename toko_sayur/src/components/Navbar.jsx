import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-[#4B5E3C] text-white px-8 py-1 flex items-center justify-between shadow-md">
      {/* Kiri: Logo + Nama */}
      <div className="flex items-center space-x-3">
        <img src="/assets/logo.jpg" alt="Logo" className="h-14 w-14 object-contain" />
        <span className="text-xl font-bold">Toko Sayur Anda</span>
      </div>

      {/* Kanan: Menu */}
      <div className="space-x-6">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/products" className="hover:underline">Products</Link>
        <Link to="/about" className="hover:underline">About</Link>
      </div>
    </nav>
  );
};

export default Navbar;
