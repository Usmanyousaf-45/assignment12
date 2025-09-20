const About = () => {
  return (
    <div className="flex flex-col items-center text-center mt-16 px-6">
      {/* Heading */}
      <h2 className="text-4xl md:text-5xl font-extrabold text-blue-800 drop-shadow-lg">
        About Us
      </h2>

      <p className="mt-6 text-lg md:text-xl text-gray-700 max-w-2xl">
        We are passionate about building simple, fast, and colorful websites using{" "}
        <span className="font-semibold text-blue-600">Next.js</span>,{" "}
        <span className="font-semibold text-purple-600">Tailwind CSS</span>, and{" "}
        <span className="font-semibold text-green-600">TypeScript</span>.  
        Our goal is to make web development easy and enjoyable ✨
      </p>

      {/* Info Cards */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:scale-105 transition">
          <h3 className="text-xl font-bold text-purple-700">🚀 Fast</h3>
          <p className="mt-2 text-gray-600">Optimized with Next.js 15 for speed and performance.</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:scale-105 transition">
          <h3 className="text-xl font-bold text-blue-700">🎨 Beautiful</h3>
          <p className="mt-2 text-gray-600">Colorful, responsive, and modern design with Tailwind CSS.</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:scale-105 transition">
          <h3 className="text-xl font-bold text-green-700">💡 Simple</h3>
          <p className="mt-2 text-gray-600">Clean code structure using TypeScript and best practices.</p>
        </div>
      </div>
    </div>
  );
};

export default About;
