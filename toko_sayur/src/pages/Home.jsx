import React from 'react';

const Home = () => {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center text-[#FBFBFB]"
      style={{
        backgroundImage: "url('/assets/sayurall.jpg')", // ← ini sekarang benar
      }}
    >
      {/* Overlay transparan */}
      <div className="absolute inset-0 bg-[#2F4156]/60 z-0" />

      {/* Konten */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-20 min-h-screen">
        <h1 className="text-4xl font-bold mb-4 drop-shadow-md">
          Selamat Datang di Toko Sayur
        </h1>
        <p className="text-lg mb-6 drop-shadow-md">
          Kami menyediakan berbagai jenis sayuran segar setiap hari langsung dari petani lokal.
        </p>
        <a
          href="/products"
          className="inline-block px-6 py-3 bg-[#93A267] text-white rounded-xl shadow-md hover:bg-[#CADBB7] transition"
        >
          Lihat Produk
        </a>
      </div>
    </section>
  );
};

export default Home;
