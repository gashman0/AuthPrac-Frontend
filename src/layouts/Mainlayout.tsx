import React from "react";
import { useNavigate } from "react-router-dom";
import { Outlet, Link } from "react-router-dom";

const Mainlayout: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col justify-between bg-gray-50">
        {/* Navbar */}
        <nav className="bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-blue-600">MyBrand</h1>

            <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
                <li className="hover:text-blue-600 cursor-pointer" onClick={() => {navigate('/')}}>Home</li>
                <li className="hover:text-blue-600 cursor-pointer" onClick={() => {navigate('/login')}}>Login</li>
                <li className="hover:text-blue-600 cursor-pointer" onClick={() => {navigate('/sign-up')}}>SignUp</li>
                <li className="hover:text-blue-600 cursor-pointer">Contact</li>
            </ul>

            <button className="md:hidden text-gray-700">
                ☰
            </button>
            </div>
        </nav>

        {/* Hero Section */}
        <main className="flex-1">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white text-center py-6">
            <p>© {new Date().getFullYear()} MyBrand. All rights reserved.</p>
        </footer>
        </div>
    );
};

export default Mainlayout;