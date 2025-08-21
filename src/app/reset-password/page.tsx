"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { FaEye, FaEyeSlash, FaArrowRight, FaLock, FaCheckCircle } from "react-icons/fa";
import ModernLoadingScreen from "../components/ModernLoadingScreen";

function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);
  const [isResetting, setIsResetting] = useState(false);
  const [tokenValid, setTokenValid] = useState(false);
  const [token, setToken] = useState("");
  const [user, setUser] = useState({
    password: "",
    confirmPassword: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  useEffect(() => {
    // Extract token from URL
    const urlToken = searchParams.get("token");
    if (urlToken) {
      setToken(urlToken);
      validateToken(urlToken);
    } else {
      setIsLoading(false);
      toast.error("Invalid or missing reset token");
    }
  }, [searchParams]);

  const validateToken = async (token: string) => {
    try {


      // For demo purposes, let's assume the token is valid if it exists
      if (token && token.length > 10) {
        setTokenValid(true);

      } else {
        toast.error("Invalid or expired reset token");
      }
    } catch (error) {
      console.error("Token validation error:", error);
      toast.error("Failed to validate reset token");
    } finally {
      setIsLoading(false);
    }
  };

  const checkPasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength += 20;
    if (/[A-Z]/.test(password)) strength += 20;
    if (/[0-9]/.test(password)) strength += 20;
    if (/[^A-Za-z0-9]/.test(password)) strength += 20;
    if (password.length >= 12) strength += 20;
    return strength;
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPassword = e.target.value;
    setUser({ ...user, password: newPassword });
    setPasswordStrength(checkPasswordStrength(newPassword));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (user.password !== user.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (passwordStrength < 60) {
      toast.error("Please choose a stronger password");
      return;
    }

    setIsResetting(true);
    try {
      // Make API call to reset password
      const response = await axios.post("/api/users/update-password", {

        newPassword: user.password,
        token: token
      });

      console.log("Password reset successful:", response.data);
      toast.success("Password reset successfully!");

      // Redirect to login after a short delay
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (error) {
      console.error("Password reset error:", error);
      if (axios.isAxiosError(error) && error.response) {
        toast.error(error.response.data.error || "Failed to reset password");
      } else {
        toast.error("Failed to reset password");
      }
    } finally {
      setIsResetting(false);
    }
  };

  if (isLoading) {
    return <ModernLoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Left side - Image */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-purple-900/20 to-pink-600/20 relative overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/login.webp')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/70 to-pink-700/50" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="relative z-10 p-12 flex flex-col justify-center max-w-md"
        >
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-4xl font-bold mb-4 text-white"
          >
            Reset Password
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-xl text-gray-200"
          >
            Create a new secure password to access your account.
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Right side - Reset Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="absolute top-6 left-6 z-10"
        >
          <Link href="/login">
            <motion.button
              whileHover={{ x: -4 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-800/50 backdrop-blur-md border border-gray-700 hover:border-purple-500 text-gray-300 hover:text-white transition-all group"
            >
              <svg
                className="w-4 h-4 group-hover:-translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Login
            </motion.button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-md"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-center mb-8"
          >
            <Link href="/">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent inline-block">
                YourBrand
              </h1>
            </Link>
            <p className="text-gray-400 mt-2">
              {tokenValid ? "Create your new password" : "Invalid reset link"}
            </p>
          </motion.div>

          {tokenValid ? (
            <motion.form
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="bg-gray-900/80 backdrop-blur-md p-8 rounded-xl border border-gray-800 shadow-lg"
              onSubmit={handleSubmit}
            >
              <div className="mb-6">
                <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                  New Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaLock className="text-gray-500" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    className="bg-gray-800 border border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 block w-full pl-10 pr-10 p-3 placeholder-gray-500 transition-all"
                    placeholder="Enter your new password"
                    value={user.password}
                    onChange={handlePasswordChange}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <FaEyeSlash className="text-gray-400 hover:text-gray-200" />
                    ) : (
                      <FaEye className="text-gray-400 hover:text-gray-200" />
                    )}
                  </button>
                </div>

                {/* Password Strength Meter */}
                {user.password && (
                  <div className="mt-2">
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="h-2 rounded-full transition-all"
                        style={{
                          width: `${passwordStrength}%`,
                          backgroundColor: passwordStrength < 40 ? '#ef4444' :
                                          passwordStrength < 80 ? '#f59e0b' : '#10b981'
                        }}
                      ></div>
                    </div>
                    <p className="text-xs mt-1 text-gray-400">
                      {passwordStrength < 40 ? 'Weak' :
                       passwordStrength < 80 ? 'Medium' : 'Strong'} password
                    </p>
                  </div>
                )}
              </div>

              <div className="mb-6">
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-2">
                  Confirm New Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaLock className="text-gray-500" />
                  </div>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    required
                    className="bg-gray-800 border border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 block w-full pl-10 pr-10 p-3 placeholder-gray-500 transition-all"
                    placeholder="Confirm your new password"
                    value={user.confirmPassword}
                    onChange={(e) => setUser({ ...user, confirmPassword: e.target.value })}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? (
                      <FaEyeSlash className="text-gray-400 hover:text-gray-200" />
                    ) : (
                      <FaEye className="text-gray-400 hover:text-gray-200" />
                    )}
                  </button>
                </div>

                {user.confirmPassword && user.password !== user.confirmPassword && (
                  <p className="text-red-400 text-xs mt-1">Passwords do not match</p>
                )}

                {user.confirmPassword && user.password === user.confirmPassword && (
                  <p className="text-green-400 text-xs mt-1 flex items-center">
                    <FaCheckCircle className="mr-1" /> Passwords match
                  </p>
                )}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isResetting || !user.password || !user.confirmPassword || user.password !== user.confirmPassword}
                className={`w-full py-3 px-4 rounded-lg flex justify-center items-center gap-2 transition-all ${
                  isResetting || !user.password || !user.confirmPassword || user.password !== user.confirmPassword
                    ? "bg-gray-700 cursor-not-allowed text-gray-400"
                    : "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg hover:shadow-purple-500/30"
                }`}
              >
                {isResetting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Resetting...
                  </>
                ) : (
                  <>
                    Reset Password <FaArrowRight />
                  </>
                )}
              </motion.button>
            </motion.form>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="bg-gray-900/80 backdrop-blur-md p-8 rounded-xl border border-gray-800 shadow-lg text-center"
            >
              <div className="text-red-400 mb-4 text-5xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Invalid Reset Link</h3>
              <p className="text-gray-400 mb-6">
                This password reset link is invalid or has expired. Please request a new one.
              </p>
              <Link
                href="/password-reset-sent"
                className="inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg hover:shadow-purple-500/30 transition-all"
              >
                Request New Reset Link
              </Link>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-6 text-center"
          >
            <p className="text-gray-400">
              Remember your password?{" "}
              <Link href="/login" className="font-medium text-purple-400 hover:text-purple-300 transition-colors">
                Sign in now
              </Link>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default ResetPasswordPage;