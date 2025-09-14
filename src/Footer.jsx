export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-pink-600 via-purple-700 to-indigo-800 text-white text-center py-6">
      <h3 className="text-lg sm:text-xl font-extrabold text-yellow-300 drop-shadow-md">
        भारत इलेक्ट्रॉनिक & सहज जन सेवा केंद्र
      </h3>
      <p className="text-xs sm:text-sm">© 2025 All Rights Reserved</p>

      <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm sm:text-base">
        <a
          href="tel:+919918481460"
          className="px-4 py-2 rounded-full bg-white/10 hover:bg-green-500/40 transition-all duration-300 shadow-md hover:shadow-green-400/50 transform hover:scale-105"
        >
          📞 +91-9918481460
        </a>
        <a
          href="mailto:cscchainpur9@gmail.com"
          className="px-4 py-2 rounded-full bg-white/10 hover:bg-yellow-500/40 transition-all duration-300 shadow-md hover:shadow-yellow-400/50 transform hover:scale-105"
        >
          ✉ cscchainpur9@gmail.com
        </a>
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm sm:text-base">
        <a
          href="https://wa.me/919918481460"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-full bg-white/10 hover:bg-green-500/40 transition-all duration-300 shadow-md hover:shadow-green-400/50 transform hover:scale-105"
        >
          💬 WhatsApp
        </a>
        <a
          href="https://www.facebook.com/share/1ChoJ5Dcz3/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-full bg-white/10 hover:bg-blue-500/40 transition-all duration-300 shadow-md hover:shadow-blue-400/50 transform hover:scale-105"
        >
          🌐 Facebook
        </a>
        <a
          href="https://www.instagram.com/guruvendra1111?igsh=dDJuZWtvNzhxYXpy"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-full bg-white/10 hover:bg-pink-500/40 transition-all duration-300 shadow-md hover:shadow-pink-400/50 transform hover:scale-105"
        >
          📸 Instagram
        </a>
      </div>
    </footer>
  );
}
