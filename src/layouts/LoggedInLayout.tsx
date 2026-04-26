import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useMe } from "../network/dashboard/queries";
import { useLogout } from "../network/auth/queries";
import Login from "../pages/Login";

const LoggedInLayout: React.FC = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const {data: me, isLoading, isError} = useMe();

  // Dummy user (replace later with real auth data)
  // const user = {
  //   name: "Gustavo",
  //   email: "gustavo@email.com",
  //   avatar: "https://i.pravatar.cc/40",
  // };

  const {mutate: logout} = useLogout();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if(isLoading) return <p>Loading...</p>
  if(isError){
    return <Login />
  }




  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          
          {/* Logo */}
          <h1
            className="text-2xl font-bold text-blue-600 cursor-pointer"
            onClick={() => navigate("/dashboard")}
          >
            MyBrand
          </h1>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => navigate("/dashboard")}
              className="text-gray-700 hover:text-blue-600"
            >
              Dashboard
            </button>

            <button
              onClick={() => navigate("/dashboard/users")}
              className="text-gray-700 hover:text-blue-600"
            >
              Users
            </button>

            {/* Profile Section */}
            <div className="relative">
              <div
                className="flex items-center space-x-2 cursor-pointer"
                onClick={() => setProfileOpen(!profileOpen)}
              >
                <img
                  src={me.picture}
                  alt="avatar"
                  className="w-8 h-8 rounded-full"
                />
                <span className="text-gray-700 font-medium">
                  {me.username}
                </span>
              </div>

              {/* Dropdown */}
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg py-2">
                  <button
                    onClick={() => navigate("/profile")}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Profile
                  </button>

                  <button
                    onClick={() => navigate("/settings")}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Settings
                  </button>

                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-red-500 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
            <button 
              className="hover:text-blue-500"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700 text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden px-6 pb-4 space-y-4 bg-white shadow">
            <button
              onClick={() => navigate("/dashboard")}
              className="block w-full text-left text-gray-700"
            >
              Dashboard
            </button>

            <button
              onClick={() => navigate("/transactions")}
              className="block w-full text-left text-gray-700"
            >
              Transactions
            </button>

            <button
              onClick={() => navigate("/profile")}
              className="block w-full text-left text-gray-700"
            >
              Profile
            </button>

            <button
              onClick={handleLogout}
              className="block w-full text-left text-red-500"
            >
              Logout
            </button>
          </div>
        )}
      </nav>

      {/* Page Content */}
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

export default LoggedInLayout;