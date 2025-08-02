import React, { useState } from "react";

const products = [
  {
    id: 1,
    name: "Bawang Putih",
    price: "Rp15.000/kg",
    image: "https://images.pexels.com/photos/20570149/pexels-photo-20570149.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
  },
  {
    id: 2,
    name: "Tomat Merah",
    price: "Rp8.000/kg",
    image: "https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
  },
  {
    id: 3,
    name: "Wortel Organik",
    price: "Rp10.000/kg",
    image: "https://images.unsplash.com/photo-1582515073490-39981397c445?auto=format&fit=crop&w=400&h=300&q=80"
  },
  {
    id: 4,
    name: "Kol Segar",
    price: "Rp6.000/gram",
    image: "https://images.pexels.com/photos/19870193/pexels-photo-19870193.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
  },
  {
    id: 5,
    name: "Kentang",
    price: "Rp6.000/gram",
    image: "https://images.pexels.com/photos/15428958/pexels-photo-15428958.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
  },
  {
    id: 6,
    name: "Lobak Merah Segar",
    price: "Rp7.000/ons",
    image: "https://images.pexels.com/photos/12612093/pexels-photo-12612093.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
  },
  {
    id: 7,
    name: "Bayam Hijau",
    price: "Rp2.000/ikat",
    image: "https://images.pexels.com/photos/8852027/pexels-photo-8852027.jpeg" // bayam segar ikat :contentReference[oaicite:6]{index=6}
  },
  {
    id: 8,
    name: "Cabai Rawit",
    price: "Rp10.000/ons",
    image: "https://images.pexels.com/photos/6210476/pexels-photo-6210476.jpeg" // cabai rawit merah segar tumbuh :contentReference[oaicite:7]{index=7}
  },
  {
    id: 9,
    name: "Terong Ungu Besar",
    price: "Rp7.000/kg",
    image: "https://img.freepik.com/premium-photo/eggplant-market-india_641503-395303.jpg?auto=compress&cs=tinysrgb&w=400&h=300"
  }
];


function Products() {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Filter berdasarkan kata kunci
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  // Hitung index item untuk halaman sekarang
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <section className="px-6 py-16 bg-[#FBFBFB]">
      <h2 className="text-3xl font-bold text-center mb-6 text-[#485935]">
        Produk Toko Sayur Anda
      </h2>

      {/* Search Bar */}
      <div className="max-w-md mx-auto mb-10">
        <input
          type="text"
          placeholder="Cari produk..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1); // Reset ke halaman pertama saat search berubah
          }}
          className="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#93A267]"
        />
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {currentItems.length === 0 ? (
          <p className="col-span-3 text-center text-gray-500">Tidak ada produk ditemukan.</p>
        ) : (
          currentItems.map((product) => (
            <div key={product.id} className="bg-[#CADBB7] rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">
              <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
              <div className="p-4 text-[#485935]">
                <h3 className="text-xl font-semibold">{product.name}</h3>
                <p className="text-sm">{product.price}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-10 space-x-4">
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded ${currentPage === 1 ? "bg-gray-300 cursor-not-allowed" : "bg-[#485935] text-white hover:bg-[#93A267]"}`}
          >
            Sebelumnya
          </button>

          <span className="text-[#485935] font-semibold">
            Halaman {currentPage} dari {totalPages}
          </span>

          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded ${currentPage === totalPages ? "bg-gray-300 cursor-not-allowed" : "bg-[#485935] text-white hover:bg-[#93A267]"}`}
          >
            Selanjutnya
          </button>
        </div>
      )}
    </section>
  );
}

export default Products;
