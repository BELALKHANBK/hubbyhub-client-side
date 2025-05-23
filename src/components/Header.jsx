// src/components/Header.jsx
import { useState, useContext } from 'react';
import { FaBars, FaTimes, FaSignOutAlt } from 'react-icons/fa';
import { AuthContext } from '../provider/AuthContext';
import { Typewriter } from 'react-simple-typewriter';
import { Link, NavLink } from 'react-router';
import { useTheme } from "../components/ThimeProvider";
import { FaSun, FaMoon } from "react-icons/fa";
import Pic from'../assets/download.png'

const Header = () => {
  const { user, signOutUser } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme(); //  Use theme context

  const navLinks = (
    <>
      <NavLink to="/" className="hover:text-blue-500">Home</NavLink>
      <NavLink to="/allgroup" className="hover:text-blue-500">All Groups</NavLink>
      {user && (
        <>
          <NavLink to="/createGroup" className="hover:text-blue-500">Create Group</NavLink>
          <NavLink to="/mygroup" className="hover:text-blue-500">My Groups</NavLink>
        </>
      )}
    </>
  );

  return (
    <nav className="bg-white sticky top-0 z-50 dark:bg-gray-900 text-black dark:text-white px-4 py-3">
      <div className="container mx-auto flex justify-between items-center">
       {/*  <Link to="/" className="text-2xl font-bold text-blue-600">HobbyHub</Link> */}
 
      <h1 className="text-xl lg:text-xl items-center flex md:text-xl w-30 font-bold text-blue-600">
        <img className='w-16 h-16 rounded-4xl' src={Pic} alt=''/>
        <Typewriter 
          words={['HOBBYHUB',]}
          loop={true}
          cursor
          cursorStyle="_"
          typeSpeed={70}
          deleteSpeed={50}
          delaySpeed={1000}
        />
      </h1>
  
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center text-gray-700 dark:text-gray-300">
          {navLinks}
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>

        {/* Auth & Theme Area Desktop */}
        <div className="hidden md:flex items-center gap-4">
          {/*  Dark Mode Toggle Button */}
            <button
        onClick={toggleTheme}
        className="p-2 text-lg rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition"
      >
        {theme === "dark" ? <FaSun /> : <FaMoon />}
      </button>

          {user ? (
            <>
              <div className="relative group cursor-pointer">
                <img
                  src={user.photoURL}
                  alt="profile"
                  className="w-10 h-10 rounded-full border-2 border-blue-500"
                />
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-sm bg-white dark:bg-gray-700 dark:text-white text-gray-700 px-2 py-1 rounded shadow-md opacity-0 group-hover:opacity-100 transition">
                  {user.displayName}
                </span>
              </div>
              <button
                onClick={signOutUser}
                className="flex items-center gap-1 bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
              >
                <FaSignOutAlt />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-blue-600 hover:underline">Login</Link>
              <Link to="/register" className="text-blue-600 hover:underline">Register</Link>
            </>
          )}
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden flex flex-col items-center gap-4 mt-3 text-gray-700 dark:text-gray-300">
          {navLinks}
          <button
            onClick={toggleTheme}
            className="px-2 py-1 rounded bg-gray-200 dark:bg-gray-700 text-black dark:text-white"
          >
            {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
          </button>
          {user ? (
            <button
              onClick={signOutUser}
              className="flex items-center gap-1 bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
            >
              <FaSignOutAlt />
              Logout
            </button>
          ) : (
            <>
              <Link to="/login" className="text-blue-600 hover:underline">Login</Link>
              <Link to="/register" className="text-blue-600 hover:underline">Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Header;
