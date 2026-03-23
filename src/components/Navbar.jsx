import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";
import useTheme from "../hooks/useTheme";
import darkMode from "../assets/dark.svg";
import lightMode from "../assets/light.svg";
import useSignOut from "../hooks/useSignOut";
import { AuthContext } from "../contexts/authContext";

export default function Navbar() {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { logOut } = useSignOut();
  const { isDark, changeTheme } = useTheme();
  const { user } = useContext(AuthContext);

  const searchHandle = () => {
    navigate("/home?search=" + search);
  };

  const userSignOut = async () => {
    await logOut();
    navigate("/login");
  };

  return (
    <nav
      className={`sticky top-0 z-50 shadow-md ${
        isDark
          ? "bg-gray-900 border-b border-indigo-600"
          : "bg-white border-b border-gray-200"
      }`}
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center px-4 py-3">
        {/* Left: Logo */}
        <Link to="/home" className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-7 h-7 text-indigo-600"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z"
            />
          </svg>
          <span className="text-xl font-bold text-indigo-600 hover:text-indigo-700 transition">
            Book Store
          </span>
        </Link>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-indigo-600"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-7 h-7"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Middle: Search bar (hidden on mobile) */}
        <div className="hidden md:flex items-center gap-2 flex-1 mx-6">
          <input
            value={search}
            type="text"
            placeholder="Search books..."
            className={`flex-1 px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${
              isDark
                ? "bg-gray-800 text-white border-gray-700"
                : "bg-gray-100 text-black border-gray-300"
            }`}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            type="button"
            onClick={searchHandle}
            className="bg-gradient-to-r from-indigo-500 to-blue-600 text-white px-3 py-2 rounded-lg hover:scale-105 transition-transform"
          >
            🔍
          </button>
        </div>

        {/* Right: Actions (desktop only) */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/create"
            className="bg-gradient-to-r from-indigo-500 to-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:scale-105 transition-transform"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
            <span className="hidden md:block">Create Book</span>
          </Link>

          <img
            src="https://img.freepik.com/premium-photo/cartoon-girl-with-long-black-hair-wearing-blue-dress-sneakers_1034043-113815.jpg"
            alt="Profile"
            className="w-10 h-10 rounded-full border-2 border-indigo-500 hover:scale-110 transition-transform"
          />

          <button onClick={() => changeTheme(isDark ? "light" : "dark")}>
            <img
              src={isDark ? lightMode : darkMode}
              alt="Theme toggle"
              className="w-6 h-6 hover:scale-110 transition-transform"
            />
          </button>

          <div className="flex gap-2">
            {!user ? (
              <>
                <Link
                  to="/register"
                  className="border border-indigo-600 text-sm rounded-lg px-3 py-1 hover:bg-indigo-600 hover:text-white transition"
                >
                  Register
                </Link>
                <Link
                  to="/login"
                  className="border border-indigo-600 text-sm rounded-lg px-3 py-1 hover:bg-indigo-600 hover:text-white transition"
                >
                  Login
                </Link>
              </>
            ) : (
              <button
                onClick={userSignOut}
                className="border border-indigo-600 text-sm rounded-lg px-3 py-1 hover:bg-indigo-600 hover:text-white transition"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div
          className={`md:hidden flex flex-col gap-3 px-4 pb-4 ${
            isDark ? "bg-gray-800 text-white" : "bg-gray-100 text-black"
          }`}
        >
          {/* Search bar for mobile */}
          <div className="flex gap-2">
            <input
              value={search}
              type="text"
              placeholder="Search books..."
              className="flex-1 px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500"
              onChange={(e) => setSearch(e.target.value)}
            />
            <button
              type="button"
              onClick={searchHandle}
              className="bg-gradient-to-r from-indigo-500 to-blue-600 text-white px-3 py-2 rounded-lg"
            >
              🔍
            </button>
          </div>

          {/* Actions */}
          <Link
            to="/create"
            className="bg-gradient-to-r from-indigo-500 to-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
            Create Book
          </Link>

          {!user ? (
            <>
              <Link
                to="/register"
                className="border border-indigo-600 text-sm rounded-lg px-3 py-1 hover:bg-indigo-600 hover:text-white transition"
              >
                Register
              </Link>
              <Link
                to="/login"
                className="border border-indigo-600 text-sm rounded-lg px-3 py-1 hover:bg-indigo-600 hover:text-white transition"
              >
                Login
              </Link>
            </>
          ) : (
            <button
              onClick={userSignOut}
              className="border border-indigo-600 text-sm rounded-lg px-3 py-1 hover:bg-indigo-600 hover:text-white transition"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
