import React from "react";

const Contact = () => {
  return (
    <div className="font-sans py-16 px-10">
      <h1 className="text-4xl font-bold text-center mb-8">Contact Us</h1>
      <form className="max-w-lg mx-auto space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-3 rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border p-3 rounded"
        />
        <input
          type="text"
          placeholder="Phone Number"
          className="w-full border p-3 rounded"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border p-3 rounded h-32"
        />
        <button className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 w-full">
          Send Message
        </button>
      </form>

      <footer className="bg-gray-900 text-white text-center py-6 mt-16">
        <p>&copy; {new Date().getFullYear()} Honda Bikes. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Contact;
