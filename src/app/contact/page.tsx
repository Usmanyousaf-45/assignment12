const Contact = () => {
  return (
    <div className="flex flex-col items-center text-center mt-16 px-6">
      {/* Heading */}
      <h2 className="text-4xl md:text-5xl font-extrabold text-green-800 drop-shadow-lg">
        Contact Us
      </h2>

      <p className="mt-6 text-lg md:text-xl text-gray-700 max-w-xl">
        Have questions or want to work with us?  
        Feel free to reach out — we’d love to hear from you 💌
      </p>

      {/* Contact Card */}
      <div className="mt-12 bg-white shadow-lg rounded-2xl p-8 max-w-md w-full hover:shadow-2xl transition">
        <h3 className="text-xl font-bold text-purple-700 mb-4">📧 Email</h3>
        <p className="text-gray-600">contact@mywebsite.com</p>

        <h3 className="text-xl font-bold text-blue-700 mt-6 mb-4">📞 Phone</h3>
        <p className="text-gray-600">+92 300 1234567</p>

        <h3 className="text-xl font-bold text-green-700 mt-6 mb-4">📍 Location</h3>
        <p className="text-gray-600">Lahore, Pakistan</p>
      </div>

      {/* Button */}
      <a
        href="mailto:contact@mywebsite.com"
        className="mt-8 px-6 py-3 bg-green-600 text-white rounded-2xl shadow-lg hover:bg-green-700 transition"
      >
        Send Email
      </a>
    </div>
  );
};

export default Contact;
