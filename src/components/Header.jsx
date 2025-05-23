// src/components/Header.jsx
import { useState, useContext, useEffect } from 'react';
import { FaBars, FaTimes, FaSignOutAlt, FaSun, FaMoon, FaTimesCircle } from 'react-icons/fa';
import { AuthContext } from '../provider/AuthContext';
import { Typewriter } from 'react-simple-typewriter';

import Pic from '../assets/download.png';
import { Link, NavLink } from 'react-router';


const Header = () => {
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme:dark)').matches;

        if(savedTheme) {
          setTheme(savedTheme);
        }else if(systemPrefersDark){
            setTheme('dark')
        }
    }, []);

    useEffect(()=>{
        const html = document.documentElement;
        html.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme)
    },[theme]);

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light')
    }

  //
  const { user, signOutUser } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  

  const navLinks = (
    <>
      <NavLink to="/" className={({ isActive }) => isActive ? "text-blue-600 font-bold" : "hover:text-blue-500"}>
        Home
      </NavLink>
      <NavLink to="/allgroup" className={({ isActive }) => isActive ? "text-blue-600 font-bold" : "hover:text-blue-500"}>
        All Groups
      </NavLink>
      {user && (
        <>
          <NavLink to="/createGroup" className={({ isActive }) => isActive ? "text-blue-600 font-bold" : "hover:text-blue-500"}>
            Create Group
          </NavLink>
          <NavLink to="/mygroup" className={({ isActive }) => isActive ? "text-blue-600 font-bold" : "hover:text-blue-500"}>
            My Groups
          </NavLink>
        </>
      )}
    </>
  );

  return (
    <nav className="bg-white dark:bg-gray-900 text-black dark:text-white px-4 py-3 sticky top-0 z-50 shadow">
      <div className="container  mx-auto flex justify-between items-center">
        <h1 className="text-xl w-20 lg:text-xl items-center flex font-bold text-blue-600">
          <img className="w-14 h-14 rounded-full mr-2" src={Pic} alt="logo" />
          <Typewriter
            words={['HOBBYHUB']}
            loop={true}
            cursor
            cursorStyle="_"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1000}
          />
        </h1>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-6 items-center">
          {navLinks}
        </div>

        {/* Theme Toggle + User Section (Desktop) */}
        <div className="hidden md:flex items-center gap-4">
         
{/* Toggle Button */}
                <button
                    onClick={toggleTheme}
                    className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                    aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                >
                    {theme === 'dark' ? '🌞' : '🌙'}
                </button>

          {user ? (
            <>
              <div onClick={() => setModalOpen(true)} className="relative group cursor-pointer">
                <img
                  src={user.photoURL}
                  alt="profile"
                  className="w-10 h-10 rounded-full border-2 border-blue-500"
                />
                {/* Tooltip on hover showing name */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1 bg-white dark:bg-gray-700 text-sm text-gray-800 dark:text-white rounded shadow opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {user.displayName}
                </div>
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

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden flex flex-col items-center gap-4 mt-3">
          {navLinks}
          <button
                    onClick={toggleTheme}
                    className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                    aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                >
                    {theme === 'dark' ? '🌞' : '🌙'}
                </button>
          {user ? (
            <>
              <div onClick={() => setModalOpen(true)} className="relative group cursor-pointer">
                <img
                  src={user.photoURL}
                  alt="profile"
                  className="w-10 h-10 rounded-full border-2 border-blue-500"
                />
                {/* Tooltip on hover showing name */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1 bg-white dark:bg-gray-700 text-sm text-gray-800 dark:text-white rounded shadow opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {user.displayName}
                </div>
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
      )}

      {/* Clean Top-Right Modal Without Overlay */}
      {modalOpen && user && (
        <div
          onClick={() => setModalOpen(false)}
          className="fixed top-4 right-4 z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-gray-900 p-5 rounded-lg shadow-lg w-80 max-w-full border border-gray-300 dark:border-gray-700 relative"
          >
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-red-600"
            >
              <FaTimesCircle size={20} />
            </button>

            <div className="text-center mt-2">
              <img
                src={user.photoURL}
                alt="User"
                className="w-20 h-20 rounded-full mx-auto border-2 border-blue-600 mb-3"
              />
              <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
                {user.displayName}
              </h2>
              <p className="text-gray-600 dark:text-gray-300">{user.email}</p>
            </div>
          </div>
        </div>
      )}

    </nav>
  );
};

export default Header;