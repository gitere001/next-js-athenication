"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { FaHome, FaUser, FaShoppingCart, FaSignOutAlt, FaSearch, FaHeart, FaEye } from "react-icons/fa";

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check if user is logged in (you would replace this with your actual auth check)
  useEffect(() => {
    // This is a mock check - replace with your actual authentication logic
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    // Mock logout function - replace with your actual logout logic
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    // You might want to redirect to login page after logout
  };

  // Sample product data
  const products = [
    {
      id: 1,
      name: "Premium Headphones",
      price: 199.99,
      image: "/products/headphones.webp",
      description: "High-quality sound with noise cancellation technology"
    },
    {
      id: 2,
      name: "Smart Watch Series",
      price: 249.99,
      image: "/products/watch.webp",
      description: "Track your fitness and stay connected"
    },
    {
      id: 3,
      name: "Wireless Earbuds",
      price: 129.99,
      image: "/products/earbuds.webp",
      description: "Crystal clear audio with long battery life"
    },
    {
      id: 4,
      name: "Gaming Keyboard",
      price: 89.99,
      image: "/products/keyboard.webp",
      description: "Mechanical keys with RGB lighting"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-gray-900/90 backdrop-blur-md border-b border-gray-800">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="flex items-center gap-2"
          >
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
              YourBrand
            </h1>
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
                {/* <Link href="/login" className="px-4 py-2 rounded-full border border-gray-600 hover:border-purple-500 transition-all">
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-lg hover:shadow-purple-500/30 transition-all"
                >
                  Sign Up
                </Link> */}
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-4 py-16 text-center"
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Discover Amazing <span className="bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">Products</span>
        </h1>
        <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
          Explore our curated collection of premium products designed to enhance your lifestyle.
        </p>

        <div className="relative max-w-xl mx-auto mb-16">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full px-6 py-4 rounded-full bg-gray-800 border border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all pl-12"
          />
          <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
        </div>
      </motion.section>

      {/* Products Section */}
      <section className="container mx-auto px-4 py-12">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-bold mb-12 text-center"
        >
          Featured Products
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.5 }}
              whileHover={{ y: -5 }}
              className="bg-gray-800/50 backdrop-blur-md rounded-xl overflow-hidden border border-gray-700 hover:border-purple-500/30 transition-all group"
            >
              <div className="relative overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-purple-900/30 to-pink-700/30 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 opacity-20"></div>
                </div>

                <div className="absolute top-4 right-4">
                  <button className="p-2 rounded-full bg-gray-900/80 hover:bg-pink-600 transition-colors">
                    <FaHeart className="text-gray-300 hover:text-white" />
                  </button>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{product.description}</p>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
                    ${product.price}
                  </span>
                  <span className="text-sm text-green-400">In Stock</span>
                </div>

                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 py-3 px-4 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors flex items-center justify-center gap-2"
                  >
                    <FaEye />
                    <span>Details</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 py-3 px-4 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-lg hover:shadow-purple-500/30 transition-all flex items-center justify-center gap-2"
                  >
                    <FaShoppingCart />
                    <span>Buy Now</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900/50 border-t border-gray-800 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                YourBrand
              </h2>
              <p className="text-gray-400 mt-2">Premium products for everyone</p>
            </div>

            <div className="flex gap-6">
              <Link href="/about" className="text-gray-400 hover:text-white transition-colors">About</Link>
              <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link>
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy</Link>
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">Terms</Link>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500">
            <p>© {new Date().getFullYear()} YourBrand. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}