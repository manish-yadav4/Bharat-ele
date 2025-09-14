export default function About() {
  return (
    <section
      id="about"
      className="w-full bg-gradient-to-r from-cyan-100 via-sky-100 to-indigo-200 py-20 relative"
    >
      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-6 text-indigo-900 drop-shadow-xl">
          हमारे बारे में
        </h2>
        <p className="text-lg sm:text-xl text-gray-800 leading-relaxed mb-14">
          <span className="font-semibold text-indigo-700">
            भारत इलेक्ट्रॉनिक एवं सहज जन सेवा केंद्र
          </span>{" "}
          का मिशन है कि हर नागरिक तक{" "}
          <span className="font-semibold text-rose-600">
            डिजिटल, वित्तीय और सरकारी सेवाएँ
          </span>{" "}
          आसान और विश्वसनीय रूप से पहुँच सकें।  
          <br />
          हम तकनीक और सेवाओं का संगम करके{" "}
          <span className="font-semibold text-teal-700">
            हर घर को सशक्त और आत्मनिर्भर
          </span>{" "}
          बनाने की दिशा में कार्यरत हैं।  
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          <div className="p-8 bg-gradient-to-tr from-indigo-500 via-blue-600 to-cyan-500 text-white rounded-2xl shadow-xl hover:scale-110 hover:shadow-2xl hover:shadow-blue-400/40 transform transition duration-300">
            <h3 className="text-2xl font-bold mb-3">🌐 डिजिटल सेवाएँ</h3>
            <p className="text-base text-indigo-100">
              ऑनलाइन बिल पेमेंट, बैंकिंग, रिचार्ज, टिकट बुकिंग और अन्य सेवाएँ अब आपके नज़दीक।
            </p>
          </div>

          <div className="p-8 bg-gradient-to-tr from-green-500 via-emerald-600 to-teal-500 text-white rounded-2xl shadow-xl hover:scale-110 hover:shadow-2xl hover:shadow-emerald-400/40 transform transition duration-300">
            <h3 className="text-2xl font-bold mb-3">💳 पहचान सेवाएँ</h3>
            <p className="text-base text-emerald-100">
              आधार कार्ड, पैन कार्ड, वोटर आईडी और अन्य पहचान प्रमाण पत्र अब सरल और तेज़ प्रक्रिया से।
            </p>
          </div>

          <div className="p-8 bg-gradient-to-tr from-pink-500 via-rose-600 to-red-500 text-white rounded-2xl shadow-xl hover:scale-110 hover:shadow-2xl hover:shadow-rose-400/40 transform transition duration-300">
            <h3 className="text-2xl font-bold mb-3">📄 सरकारी योजनाएँ</h3>
            <p className="text-base text-rose-100">
              केंद्र और राज्य सरकार की योजनाओं का लाभ, जानकारी और आवेदन की सुविधा एक ही जगह।
            </p>
          </div>
        </div>
      </div>

      <div className="absolute top-10 left-10 w-40 h-40 bg-cyan-300 rounded-full filter blur-3xl opacity-40"></div>
      <div className="absolute bottom-10 right-10 w-52 h-52 bg-indigo-300 rounded-full filter blur-3xl opacity-40"></div>
    </section>
  );
}
