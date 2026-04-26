import React from "react";
import { useNavigate } from "react-router-dom";

const Index: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50">

        {/* Hero Section */}
        <section className="flex flex-col items-center justify-center text-center px-6 py-24 bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Build Something Amazing
            </h2>
            <p className="text-lg md:text-xl max-w-2xl mb-8">
            Create modern web applications using React, TypeScript and Tailwind CSS.
            </p>

            <div className="flex space-x-4">
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Get Started
            </button>
            <button className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition">
                Learn More
            </button>
            </div>
        </section>

        {/* Features Section */}
        <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-10">
            <div className="bg-white shadow-lg rounded-xl p-8 text-center">
            <h3 className="text-xl font-semibold mb-4">Fast</h3>
            <p className="text-gray-600">
                Optimized for performance and smooth user experience.
            </p>
            </div>

            <div className="bg-white shadow-lg rounded-xl p-8 text-center">
            <h3 className="text-xl font-semibold mb-4">Modern</h3>
            <p className="text-gray-600">
                Built with the latest technologies and best practices.
            </p>
            </div>

            <div className="bg-white shadow-lg rounded-xl p-8 text-center">
            <h3 className="text-xl font-semibold mb-4">Scalable</h3>
            <p className="text-gray-600">
                Designed to grow with your application needs.
            </p>
            </div>
        </section>

     
        </div>
    );
};

export default Index;