import React from "react";

const Home = () => {
  return (
    <div className="font-sans bg-pink-100">
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center h-[80vh] flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1580657011771-c2c2b07112c3')",
        }}
      >
        <div className="bg-black bg-opacity-50 p-10 rounded-lg text-center text-white max-w-2xl">
          <h1 className="text-5xl font-bold mb-4">Honda Bikes</h1>
          <p className="text-lg mb-6">
            Experience speed, style, and performance with Honda Motorbikes.
          </p>
          <button className="bg-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-red-700">
            Explore Bikes
          </button>
        </div>
      </section>

      {/* Featured Bikes Section */}
      <section className="py-16 px-10 bg-gray-100">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Featured Bikes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Bike 1 */}
          <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition">
            <img
              src="hn.png"
              alt="Honda CBR"
              className="rounded-md mb-4 h-40 w-full object-cover"
            />
            <h3 className="text-xl font-semibold">Honda CBR</h3>
            <p className="text-gray-600 mt-2">Sport bike with high performance.</p>
          </div>

          {/* Bike 2 */}
          <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition">
            <img
              src="cb.jpg"
              alt="Honda CB"
              className="rounded-md mb-4 h-40 w-full object-cover"
            />
            <h3 className="text-xl font-semibold">Honda CB</h3>
            <p className="text-gray-600 mt-2">Stylish street bike with comfort.</p>
          </div>

          {/* Bike 3 */}
          <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition">
            <img
              src="sh.jpg"
              alt="Honda Shine"
              className="rounded-md mb-4 h-40 w-full object-cover"
            />
            <h3 className="text-xl font-semibold">Honda Shine</h3>
            <p className="text-gray-600 mt-2">Fuel-efficient and reliable commuter bike.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-6">
        <p>
          &copy; {new Date().getFullYear()} Honda Bikes. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Home;
