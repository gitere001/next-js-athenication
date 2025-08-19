"use client"
import { motion } from "framer-motion";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FaEnvelope, FaArrowRight } from "react-icons/fa";
import Loading from "../components/Loading";
import { useRouter } from "next/navigation";

export default function VerificationSentPage() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const [isLoading, setIsLoading] = useState(true);
  

  const router = useRouter();

  useEffect(() => {
    // Brief loading state for better UX
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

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
          Verify Your Email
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
                scale: [1, 1.05, 1],
                y: [0, -5, 0]
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center text-4xl font-bold text-white shadow-lg mb-6"
            >
              <FaEnvelope className="h-16 w-16" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
            >
              Check Your Inbox!
            </motion.h2>

            <p className="text-gray-300 mb-6">
              We&apos;ve sent a verification email to <span className="font-semibold text-purple-300">{email || "your email"}</span>.
              Please follow the instructions to verify your account.
            </p>

            <div className="space-y-4 mt-8">
              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center justify-center gap-2 text-gray-400"
              >
                <FaArrowRight className="text-purple-400" />
                <span>Can&apos;t find the email? Check your spam folder</span>
              </motion.div>

              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center justify-center gap-2 text-gray-400"
              >
                <FaArrowRight className="text-purple-400" />
                <span>Wrong email? <Link href="/signup" className="text-purple-300 hover:underline">Sign up again</Link></span>
              </motion.div>
            </div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-10"
            >
              <Link
                href={`mailto:${email || ''}`}
                className="inline-block px-6 py-3 rounded-full font-medium bg-gradient-to-r from-purple-500 to-pink-600 hover:shadow-lg hover:shadow-purple-500/30 transition-all"
              >
                Open Email App
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}