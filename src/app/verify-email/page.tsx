"use client"
import axios from "axios";
import {useEffect, useState} from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Link from "next/link";
import { motion } from "framer-motion";
import Loading from "../components/Loading";

export default function VerifyTokenPage() {
    const router = useRouter();
    const [token, setToken] = useState("");
    const [verified, setVerified] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    

    const verifyToken = async () => {
        try {
            setIsLoading(true);
            const response = await axios.post("/api/users/verify-email", { token });
            console.log(response.data);
            toast.success("Email verified successfully");
            setVerified(true);

            setTimeout(() => {
                router.push("/login");
            }, 2000);
        } catch (error: unknown) {
            if (axios.isAxiosError(error) && error.response) {
                toast.error(error.response.data.error);
                setError(error.response.data.error);
            } else {
                toast.error('An unexpected error occurred');
                setError('An unexpected error occurred');
            }
            console.error('Verify token error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        const urlToken = window.location.search.split("=")[1];
        setToken(urlToken || "");
    }, []);

    useEffect(() => {
        if (token.length > 0) {
            verifyToken();
        }
    }, [token]);

    if (isLoading) {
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
                    Email Verification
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
                    className="max-w-3xl mx-auto bg-gray-800/50 backdrop-blur-lg rounded-xl overflow-hidden shadow-2xl border border-gray-700"
                >
                    <div className="p-8 text-center">
                        <motion.div
                            animate={{
                                scale: [1, 1.1, 1],
                                rotate: verified ? [0, 10, -10, 0] : [0]
                            }}
                            transition={{ duration: 0.5 }}
                            className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center text-4xl font-bold text-white shadow-lg mb-6"
                        >
                            {verified ? (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            )}
                        </motion.div>

                        {verified ? (
                            <>
                                <motion.h2
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-3xl font-bold mb-4 bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent"
                                >
                                    Verification Successful!
                                </motion.h2>
                                <p className="text-gray-300 mb-6">
                                    Your email has been successfully verified. You can now access all features of your account.
                                </p>
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Link
                                        href="/login"
                                        className="inline-block px-6 py-3 rounded-full font-medium bg-gradient-to-r from-green-500 to-blue-600 hover:shadow-lg hover:shadow-green-500/30 transition-all"
                                    >
                                        Proceed to Login
                                    </Link>
                                </motion.div>
                            </>
                        ) : error ? (
                            <>
                                <motion.h2
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-3xl font-bold mb-4 bg-gradient-to-r from-red-400 to-pink-500 bg-clip-text text-transparent"
                                >
                                    Verification Failed
                                </motion.h2>
                                <p className="text-gray-300 mb-4">{error}</p>
                                <p className="text-gray-400 mb-6">
                                    Please check your verification link or request a new one.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4">
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => window.location.reload()}
                                        className="px-6 py-3 rounded-full font-medium bg-gradient-to-r from-gray-600 to-gray-700 hover:shadow-lg hover:shadow-gray-500/30 transition-all"
                                    >
                                        Try Again
                                    </motion.button>
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => router.push('/signup')}
                                        className="px-6 py-3 rounded-full font-medium bg-gradient-to-r from-purple-500 to-pink-600 hover:shadow-lg hover:shadow-purple-500/30 transition-all"
                                    >
                                        Sign Up Again
                                    </motion.button>
                                </div>
                            </>
                        ) : (
                            <>
                                <h2 className="text-3xl font-bold mb-4">Verifying Your Email</h2>
                                <p className="text-gray-300 mb-6">
                                    Please wait while we verify your email address...
                                </p>
                                <div className="w-full bg-gray-700 rounded-full h-2.5">
                                    <motion.div
                                        className="bg-gradient-to-r from-purple-500 to-pink-600 h-2.5 rounded-full"
                                        animate={{ width: ["0%", "100%"] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    />
                                </div>
                            </>
                        )}
                    </div>
                </motion.div>

                {token && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="max-w-3xl mx-auto mt-6 bg-gray-800/30 p-4 rounded-lg text-center"
                    >
                        <p className="text-sm text-gray-400">Verification Token</p>
                        <p className="font-mono text-xs text-gray-300 break-all mt-1">{token}</p>
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
}