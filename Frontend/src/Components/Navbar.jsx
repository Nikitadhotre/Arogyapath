import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({ name: "", profilePic: "" });
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();

useEffect(() => {
  const storedUser = localStorage.getItem("user");
  const isLoggedInStatus = localStorage.getItem("isLoggedIn");

  if (storedUser && isLoggedInStatus === "true") {
    const userObj = JSON.parse(storedUser);
    setUser({
      name: userObj.fullname || "User", // ✅ fixed here
      profilePic: userObj.profilePic || "",
    });
    setIsLoggedIn(true);
  } else {
    setIsLoggedIn(false);
    setUser({ name: "", profilePic: "" });
  }
}, []);

  

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    setIsLoggedIn(false);
    setUser({ name: "", profilePic: "" });
    setIsDropdownOpen(false);
    setIsMobileMenuOpen(false);
    navigate("/"); // Redirect to home
  };

  const scrollToAbout = (e) => {
    e.preventDefault();
    const aboutSection = document.getElementById("about-section");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full pl-10 pr-10 z-50">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        {/* Logo */}
        <Link to="/" className="text-lg font-semibold">
          <img
            src="/src/assets/ArogyapathLogo.png"
            alt="Arogyapath Logo"
            className="w-48"
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 text-lg">
          <Link to="/" className="text-gray-700 hover:text-blue-500">
            Home
          </Link>
          <a
            href="#about-section"
            onClick={scrollToAbout}
            className="text-gray-700 hover:text-blue-500 cursor-pointer"
          >
            About
          </a>
          <Link
            to="/government-schemes"
            className="text-gray-700 hover:text-blue-500"
          >
            Government Schemes
          </Link>
          <Link
            to="/vaccination-schedule"
            className="text-gray-700 hover:text-blue-500"
          >
            Vaccination Schedule
          </Link>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex space-x-4 items-center text-lg">
          {!isLoggedIn ? (
            <>
              <Link
                to="/login"
                className="px-4 py-2 text-gray-700 border rounded-md hover:bg-gray-200"
              >
                Log In
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Sign Up
              </Link>
              <div className="relative">
                <button
                  className="px-4 py-2 text-gray-700 border rounded-md hover:bg-gray-200"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                >
                  Other
                </button>
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 space-y-2 bg-white shadow-lg rounded-md w-40">
                    <Link
                      to="/doctor/login"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-200"
                    >
                      Doctor
                    </Link>
                    {/* <Link
                      to="/admin/login"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-200"
                    >
                      Admin
                    </Link> */}
                    <Link
                      to="/authority/login"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-200"
                    >
                      Authority
                    </Link>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link
                to="/profile"
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md"
              >
                <img
                  src={user.profilePic || "/src/assets/dummy_profile_img.png"}
                  alt="Profile"
                  className="w-8 h-8 rounded-full"
                />
                <span>{user.name}</span> {/* Show the actual user name */}
              </Link>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
              >
                Logout
              </button>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-gray-700 text-2xl focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-white shadow-lg md:hidden z-40 pt-20 px-8">
          <div className="flex flex-col space-y-6 text-lg">
            <Link
              to="/"
              className="text-gray-700 hover:text-blue-500"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <a
              href="#about-section"
              onClick={scrollToAbout}
              className="text-gray-700 hover:text-blue-500 cursor-pointer"
            >
              About
            </a>
            <Link
              to="/government-schemes"
              className="text-gray-700 hover:text-blue-500"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Government Schemes
            </Link>
            <Link
              to="/vaccination-schedule"
              className="text-gray-700 hover:text-blue-500"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Vaccination Schedule
            </Link>

            {!isLoggedIn ? (
              <>
                <Link
                  to="/login"
                  className="text-gray-700 border rounded-md px-4 py-2 hover:bg-gray-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  className="bg-blue-600 text-white rounded-md px-4 py-2 hover:bg-blue-700"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Sign Up
                </Link>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="text-gray-700 border rounded-md px-4 py-2 hover:bg-gray-200"
                >
                  Other
                </button>
                {isDropdownOpen && (
                  <div className="space-y-2 mt-2">
                    <Link
                      to="/doctor/login"
                      className="block text-gray-700 hover:bg-gray-200 px-4 py-2 rounded"
                    >
                      Doctor
                    </Link>
                    <Link
                      to="/admin/login"
                      className="block text-gray-700 hover:bg-gray-200 px-4 py-2 rounded"
                    >
                      Admin
                    </Link>
                    <Link
                      to="/authority/login"
                      className="block text-gray-700 hover:bg-gray-200 px-4 py-2 rounded"
                    >
                      Authority
                    </Link>
                  </div>
                )}
              </>
            ) : (
              <>
                <Link
                  to="/profile"
                  className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md"
                >
                  <img
                    src={user.profilePic || "/src/assets/dummy_profile_img.png"}
                    alt="Profile"
                    className="w-8 h-8 rounded-full"
                  />
                  <span>{user.name}</span>
                  {/* Show the actual user name */}
                </Link>

                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
