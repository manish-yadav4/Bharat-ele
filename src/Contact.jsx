export default function Contact() {
  return (
    <section
      id="contact"
      className="py-16 bg-gradient-to-br from-pink-100 via-indigo-200 to-purple-300 text-center relative overflow-hidden"
    >
      <div className="absolute top-10 left-10 w-32 h-32 bg-pink-300 rounded-full opacity-30 blur-2xl"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-indigo-400 rounded-full opacity-30 blur-3xl"></div>

      <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-indigo-800 drop-shadow">
        Contact Us
      </h2>

      <div className="space-y-3 text-lg text-gray-700 mb-10 relative z-10">
        <p>
          📞 Phone:{" "}
          <a
            href="tel:+919918481460"
            className="text-indigo-600 font-semibold hover:underline"
          >
            +91-9918481460
          </a>
        </p>
        <p>
          💬 WhatsApp:{" "}
          <a
            href="https://wa.me/919918481460"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-600 font-semibold hover:underline"
          >
            +91-9918481460
          </a>
        </p>
        <p>
          ✉ Email:{" "}
          <a
            href="mailto:cscchainpur9@gmail.com"
            className="text-blue-600 font-semibold hover:underline"
          >
            cscchainpur9@gmail.com
          </a>
        </p>
      </div>

      <form className="max-w-sm mx-auto bg-white/90 backdrop-blur-sm p-4 rounded-lg shadow-xl space-y-3 relative z-10">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
          required
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
          required
        />
        <textarea
          placeholder="Your Message"
          className="w-full p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
          rows="3"
          required
        ></textarea>
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded-md text-sm font-medium shadow-md hover:bg-yellow-500 hover:text-black transform hover:scale-105 transition-all duration-300"
        >
          Send Message
        </button>

        <div className="mt-4">
          <img
            src="/shop.jpg"
            alt="Shop"
            className="w-full h-32 sm:h-40 object-cover rounded-md shadow-md hover:scale-105 transition-transform duration-500"
          />
        </div>
      </form>
    </section>
  );
}