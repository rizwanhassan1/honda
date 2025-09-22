import React from "react";

const About = () => {
  return (
    <div className="font-sans py-16 px-10 bg-gray-100">
      <h1 className="text-4xl font-bold text-center mb-8">About Honda Bikes</h1>
      <div className="max-w-4xl mx-auto text-gray-700 text-lg leading-relaxed space-y-4">
        <p>
          Honda Bikes are known for reliability, style, and superior performance.
          Our mission is to provide bikes that combine comfort, speed, and safety.
        </p>
        <p>
          From sporty bikes to commuter motorcycles, Honda offers a wide range
          of options for every rider. We focus on innovation, sustainability, and
          customer satisfaction.
        </p>
        <p>
          Join thousands of happy riders who trust Honda Bikes for quality and
          excellence.
        </p>
      </div>

      <footer className="bg-gray-900 text-white text-center py-6 mt-16">
        <p>&copy; {new Date().getFullYear()} Honda Bikes. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default About;
