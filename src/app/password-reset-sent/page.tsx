"use client"
import axios from "axios";
import {useEffect, useState} from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Link from "next/link";
import { motion } from "framer-motion";
import ModernLoadingScreen from "../components/ModernLoadingScreen";

export default function ResetPasswordPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setIsLoading(true);
            const response = await axios.post("/api/users/reset-password", { email });
            console.log(response.data);
            toast.success("Password reset link sent to your email");
            setSuccess(true);
        } catch (error: unknown) {
            if (axios.isAxiosError(error) && error.response) {
                toast.error(error.response.data.error);
                setError(error.response.data.error);
            } else {
                toast.error('An unexpected error occurred');
                setError('An unexpected error occurred');
            }
            console.error('Reset password error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return (
            <ModernLoadingScreen />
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
                    Reset Password
                </motion.h1>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => router.push('/')}
                    className="px-4 py-2 rounded-full font-medium bg-gradient-to-r from-gray-600 to-gray-700 hover:shadow-lg hover:shadow-gray-500/30 transition-all"
                >
                    Return Home
                </motion.button>
            </nav>

            {/* Main Content */}
            <div className="container mx-auto px-4 py-8">
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="max-w-md mx-auto bg-gray-800/50 backdrop-blur-lg rounded-xl overflow-hidden shadow-2xl border border-gray-700"
                >
                    <div className="p-8">
                        <motion.div
                            animate={{
                                scale: [1, 1.05, 1],
                            }}
                            transition={{ duration: 0.5 }}
                            className="w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center text-4xl font-bold text-white shadow-lg mb-6"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                        </motion.div>

                        {success ? (
                            <>
                                <motion.h2
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-2xl font-bold mb-4 text-center bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent"
                                >
                                    Check Your Email!
                                </motion.h2>
                                <p className="text-gray-300 mb-6 text-center">
                                    We&apos;ve sent a password reset link to your email address. Please check your inbox and follow the instructions.
                                </p>
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="text-center"
                                >
                                    <Link
                                        href="/login"
                                        className="inline-block px-6 py-3 rounded-full font-medium bg-gradient-to-r from-green-500 to-blue-600 hover:shadow-lg hover:shadow-green-500/30 transition-all"
                                    >
                                        Return to Login
                                    </Link>
                                </motion.div>
                            </>
                        ) : (
                            <>
                                <h2 className="text-2xl font-bold mb-2 text-center">Reset Your Password</h2>
                                <p className="text-gray-300 mb-6 text-center">
                                    Enter your email address and we&apos;ll send you a link to reset your password.
                                </p>

                                <form onSubmit={handleResetPassword}>
                                    <div className="mb-6">
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                                            Email Address
                                        </label>
                                        <input
                                            id="email"
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                                            placeholder="Enter your email"
                                        />
                                    </div>

                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        type="submit"
                                        className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg font-medium shadow-lg transition-all mb-4"
                                    >
                                        Send Reset Link
                                    </motion.button>
                                </form>

                                <div className="text-center mt-4">
                                    <p className="text-gray-400">
                                        Remember your password?{" "}
                                        <Link
                                            href="/login"
                                            className="text-purple-400 hover:text-purple-300 underline transition-colors"
                                        >
                                            Sign in
                                        </Link>
                                    </p>
                                </div>
                            </>
                        )}
                    </div>
                </motion.div>

                {error && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="max-w-md mx-auto mt-6 bg-red-900/30 p-4 rounded-lg text-center"
                    >
                        <p className="text-sm text-red-300">{error}</p>
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
}