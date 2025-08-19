"use client";
import axios from 'axios';
import React from 'react';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import Loading from '../components/Loading';
import { motion } from 'framer-motion';

interface User {
  name: string;
  email: string;
  createdAt?: string;
  updatedAt?: string;
}

function ProfilePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState({
    get: false,
    post: false,
  });
  const [user, setUser] = React.useState<User | null>(null);

  const handleLogout = async () => {
    try {
      const confirm = window.confirm("Are you sure you want to logout?");
      if (!confirm) return;

      setIsLoading(prev => ({...prev, post: true}));
      await axios.post("/api/users/logout");
      toast.success("Logged out successfully");
      setTimeout(() => router.push("/login"), 1000);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Logout failed");
    } finally {
      setIsLoading(prev => ({...prev, post: false}));
    }
  }

  const handleGetUser = async () => {
    try {
      setIsLoading(prev => ({...prev, get: true}));
      const { data } = await axios.get("/api/users/me");
      setUser(data.data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to get user");
    } finally {
      setIsLoading(prev => ({...prev, get: false}));
    }
  }

  React.useEffect(() => {
    handleGetUser();
  }, []);

  if (isLoading.get) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-900 to-purple-800">
        <Loading size="lg" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white"
    >
      {/* Navigation */}
      <nav className="p-4 flex justify-between items-center border-b border-gray-700">
        <motion.h1
          initial={{ x: -50 }}
          animate={{ x: 0 }}
          className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent"
        >
          Your Profile
        </motion.h1>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleLogout}
          disabled={isLoading.post}
          className={`px-4 py-2 rounded-full font-medium transition-all ${
            isLoading.post
              ? 'bg-gray-600 cursor-not-allowed'
              : 'bg-gradient-to-r from-red-500 to-pink-600 hover:shadow-lg hover:shadow-red-500/30'
          }`}
        >
          {isLoading.post ? (
            <span className="flex items-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Logging out...
            </span>
          ) : 'Logout'}
        </motion.button>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-3xl mx-auto bg-gray-800/50 backdrop-blur-lg rounded-xl overflow-hidden shadow-2xl border border-gray-700"
        >
          <div className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <motion.div
                whileHover={{ rotate: 5 }}
                className="w-32 h-32 rounded-full bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center text-4xl font-bold text-white shadow-lg"
              >
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </motion.div>

              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-2">{user?.name || 'User'}</h2>
                <p className="text-gray-300 mb-4">{user?.email || 'user@example.com'}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                  <div className="bg-gray-700/50 p-4 rounded-lg">
                    <p className="text-sm text-gray-400">Member Since</p>
                    <p className="font-medium">
                      {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '--/--/----'}
                    </p>
                  </div>
                  <div className="bg-gray-700/50 p-4 rounded-lg">
                    <p className="text-sm text-gray-400">Last Updated</p>
                    <p className="font-medium">
                      {user?.updatedAt ? new Date(user.updatedAt).toLocaleDateString() : '--/--/----'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
              <motion.button
                whileHover={{ y: -3 }}
                className="bg-gray-700/50 hover:bg-gray-600/70 p-4 rounded-lg transition-all"
              >
                <h3 className="font-semibold">Account Settings</h3>
                <p className="text-sm text-gray-400 mt-1">Update your profile</p>
              </motion.button>

              <motion.button
                whileHover={{ y: -3 }}
                className="bg-gray-700/50 hover:bg-gray-600/70 p-4 rounded-lg transition-all"
              >
                <h3 className="font-semibold">Security</h3>
                <p className="text-sm text-gray-400 mt-1">Change password</p>
              </motion.button>

              <motion.button
                whileHover={{ y: -3 }}
                className="bg-gray-700/50 hover:bg-gray-600/70 p-4 rounded-lg transition-all"
              >
                <h3 className="font-semibold">Preferences</h3>
                <p className="text-sm text-gray-400 mt-1">Customize experience</p>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default ProfilePage;