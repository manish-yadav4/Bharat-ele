export default function Hero() {
  return (
    <section
      id="home"
      className="relative text-center w-full bg-gradient-to-r from-blue-100 via-indigo-200 to-purple-200 py-28 px-6"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl font-extrabold mb-6 text-gray-900 drop-shadow-xl transition-transform duration-300 hover:scale-105">
          <span className="text-indigo-700">भारत इलेक्ट्रॉनिक</span> एवं सहज जन सेवा केंद्र में <br />
          आपका स्वागत है
        </h2>
        <p className="text-lg md:text-xl mb-8 text-gray-800 transition-colors duration-300 hover:text-indigo-800">
          आपका भरोसेमंद केंद्र <span className="font-semibold text-indigo-700">इलेक्ट्रॉनिक सेवाओं</span>,{" "}
          <span className="font-semibold text-green-700">सरकारी योजनाओं</span> एवं{" "}
          <span className="font-semibold text-orange-600">ऑनलाइन सुविधाओं</span> का
        </p>
        <a
          href="#services"
          className="inline-block px-10 py-4 bg-gradient-to-r from-indigo-600 to-blue-700 text-white text-lg font-semibold rounded-full shadow-lg hover:from-yellow-400 hover:to-orange-500 hover:text-black transform hover:scale-110 transition-all duration-300"
        >
          🚀 सेवाएँ देखें
        </a>
      </div>

      <div
        id="services"
        className="mt-20 flex flex-col md:flex-row justify-center gap-8 max-w-6xl mx-auto"
      >
        <div className="flex-1 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-lg border-t-4 border-blue-500 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:bg-gradient-to-br hover:from-blue-100 hover:to-blue-200">
          <h3 className="text-xl font-bold text-blue-700 mb-3">💳 आधार एवं पैन कार्ड सेवाएँ</h3>
          <ul className="list-disc list-inside text-gray-700 text-sm space-y-2">
            <li className="hover:text-blue-600 transition">आधार अपडेट</li>
            <li className="hover:text-blue-600 transition">पैन कार्ड बनवाना</li>
            <li className="hover:text-blue-600 transition">आधार-पैन लिंकिंग</li>
            <li className="hover:text-blue-600 transition">जानकारी में सुधार</li>
            <li className="hover:text-blue-600 transition">आधार मोबाइल लिंकिंग</li>
            <li className="hover:text-blue-600 transition">पैन रीप्रिंट सेवा</li>
            <li className="hover:text-blue-600 transition">ई-आधार डाउनलोड</li>
          </ul>
        </div>

        <div className="flex-1 p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl shadow-lg border-t-4 border-green-500 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:bg-gradient-to-br hover:from-green-100 hover:to-green-200">
          <h3 className="text-xl font-bold text-green-700 mb-3">📄 सरकारी योजनाएँ एवं फार्म</h3>
          <ul className="list-disc list-inside text-gray-700 text-sm space-y-2">
            <li className="hover:text-green-600 transition">विभिन्न सरकारी योजनाओं के लिए आवेदन</li>
            <li className="hover:text-green-600 transition">ऑनलाइन फॉर्म भरना</li>
            <li className="hover:text-green-600 transition">फॉर्म जमा करने की सुविधा</li>
            <li className="hover:text-green-600 transition">प्रधानमंत्री आवास योजना</li>
            <li className="hover:text-green-600 transition">उज्ज्वला योजना</li>
            <li className="hover:text-green-600 transition">जन धन खाता खोलना</li>
            <li className="hover:text-green-600 transition">पेंशन योजना पंजीकरण</li>
            <li className="hover:text-green-600 transition">श्रमिक कार्ड एवं श्रम विभाग सेवाएँ</li>
          </ul>
        </div>

        <div className="flex-1 p-6 bg-gradient-to-br from-orange-50 to-yellow-100 rounded-2xl shadow-lg border-t-4 border-orange-500 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:bg-gradient-to-br hover:from-yellow-100 hover:to-yellow-200">
          <h3 className="text-xl font-bold text-orange-600 mb-3">💻 ऑनलाइन सेवाएँ</h3>
          <ul className="list-disc list-inside text-gray-700 text-sm space-y-2">
            <li className="hover:text-orange-600 transition">रेलवे टिकट बुकिंग</li>
            <li className="hover:text-orange-600 transition">बिजली एवं पानी बिल जमा</li>
            <li className="hover:text-orange-600 transition">जन्म एवं निवास प्रमाण पत्र</li>
            <li className="hover:text-orange-600 transition">मोबाइल/डीटीएच रिचार्ज</li>
            <li className="hover:text-orange-600 transition">फास्टैग रिचार्ज</li>
            <li className="hover:text-orange-600 transition">गैस बिल भुगतान</li>
            <li className="hover:text-orange-600 transition">डिजिटल सिग्नेचर सेवाएँ</li>
            <li className="hover:text-orange-600 transition">ऑनलाइन रिजल्ट एवं एडमिट कार्ड</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
