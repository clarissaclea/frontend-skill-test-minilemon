export default function About() {
  return (
    <div className="flex flex-col md:flex-row items-center bg-white p-8 md:p-16">
      {/* Kiri: Teks */}
      <div className="md:w-1/2 text-left">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          TENTANG TOKO SAYUR ANDA
        </h2>
        <h3 className="text-lg md:text-xl text-green-600 font-semibold mb-4">
          Penyedia Aneka Macam Sayuran Dan Keperluan Dapur
        </h3>
        <p className="text-gray-600 leading-relaxed mb-6">
          Toko Sayur Anda merupakan solusi praktis untuk para Ibu-ibu. Menyediakan bermacam-macam keperluan untuk memasak. Kami menyediakan barang secara online sehingga Anda tidak perlu lagi repot ke pasar. Cukup duduk manis di rumah, kami akan antarkan belanjaan Anda. Tidak perlu mahal karena harga barang yang kami jual relatif murah karena ambil langsung dari petani lokal.
        </p>

        {/* Kontak WhatsApp */}
        <div className="flex items-center space-x-4">
          <img
            src="/assets/waicon.jpg"
            alt="WhatsApp"
            className="w-8 h-8"
          />
          <span className="text-lg font-medium text-gray-700">
            Hubungi Kami via WhatsApp:
          </span>
          <a
            href="https://wa.me/6281234567890" // GANTI dengan nomor WA kamu
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            Order Sekarang
          </a>
        </div>
      </div>

      {/* Kanan: Gambar */}
      <div className="md:w-1/2 mt-8 md:mt-0 md:ml-12">
        <img
          src="/assets/sayurall.jpg" // Pastikan path-nya sesuai
          alt="Sayuran Segar"
          className="rounded-lg shadow-lg"
        />
      </div>
    </div>
  );
}
