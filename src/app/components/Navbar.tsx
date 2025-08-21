"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  FaHome,
  FaUser,
  FaShoppingCart,
  FaSignOutAlt,
  FaSearch,
  FaHeart,
  FaEye
} from "react-icons/fa";

interface NavbarProps {
  isLandingPage?: boolean;
}

export default function Navbar({ isLandingPage = false }: NavbarProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Check if user is logged in
  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);

  // Handle scroll effect for non-landing pages
  useEffect(() => {
    if (!isLandingPage) {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 10);
      };
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [isLandingPage]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    window.location.href = '/login';
  };

  // Navbar background style based on page type and scroll state
  const navBackground = isLandingPage
    ? 'bg-transparent'
    : isScrolled
      ? 'bg-gray-900/90 backdrop-blur-md border-b border-gray-800'
      : 'bg-transparent';

  return (
    <nav className={`sticky top-0 z-50 ${navBackground} transition-all duration-300`}>
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="flex items-center gap-2"
        >
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
            YourBrand
          </Link>
        </motion.div>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className="flex items-center gap-1 text-gray-300 hover:text-white transition-colors">
            <FaHome className="text-sm" />
            <span>Home</span>
          </Link>
          <Link href="/profile" className="flex items-center gap-1 text-gray-300 hover:text-white transition-colors">
            <FaUser className="text-sm" />
            <span>Profile</span>
          </Link>
          <Link href="/cart" className="flex items-center gap-1 text-gray-300 hover:text-white transition-colors">
            <FaShoppingCart className="text-sm" />
            <span>Cart</span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="flex items-center gap-1 px-4 py-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-lg hover:shadow-purple-500/30 transition-all"
            >
              <FaSignOutAlt className="text-sm" />
              <span>Logout</span>
            </motion.button>
          ) : (
            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 rounded-full font-medium bg-transparent border border-gray-600 hover:border-purple-500 transition-all"
              >
                <Link href="/login">Login</Link>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 rounded-full font-medium bg-gradient-to-r from-purple-500 to-pink-600 hover:shadow-lg hover:shadow-purple-500/30 transition-all"
              >
                <Link href="/signup">Sign Up</Link>
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}