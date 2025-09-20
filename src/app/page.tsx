const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center mt-16 px-6">
      {/* Hero Heading */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-purple-800 drop-shadow-lg">
        Build Beautiful Websites
      </h1>

      {/* Subheading */}
      <p className="mt-6 text-lg md:text-xl text-gray-700 max-w-2xl">
        This simple website is built with <span className="font-semibold text-purple-700">Next.js 15</span>, 
        <span className="font-semibold text-blue-600"> Tailwind CSS</span> and 
        <span className="font-semibold text-green-600"> TypeScript</span>.  
        It’s fast, modern, and colorful 🎨
      </p>

      {/* Call to Action Buttons */}
      <div className="mt-8 flex space-x-4">
        <a
          href="/about"
          className="px-6 py-3 bg-purple-600 text-white rounded-2xl shadow-lg hover:bg-purple-700 transition"
        >
          Learn More
        </a>
        <a
          href="/contact"
          className="px-6 py-3 bg-blue-600 text-white rounded-2xl shadow-lg hover:bg-blue-700 transition"
        >
          Contact Us
        </a>
      </div>

      {/* Hero Image */}
      <div className="mt-12">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt="Hero"
          className="rounded-2xl shadow-xl max-w-2xl w-full"
        />
      </div>
    </div>
  );
};

export default Home;
