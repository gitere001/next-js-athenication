"use client"
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface ModernLoadingScreenProps {
  onLoadComplete?: () => void;
  minLoadTime?: number;
}

export default function ModernLoadingScreen({
  onLoadComplete,
  minLoadTime = 2000
}: ModernLoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Infinite progress animation that cycles from 0 to 100
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          return 0; // Reset to 0 when it reaches 100
        }
        return prev + Math.random() * 2 + 0.5;
      });
    }, 50);

    return () => {
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900 overflow-hidden"
    >
      {/* Subtle Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />

      {/* Main Content */}
      <div className="relative z-10 text-center">
        {/* Minimal Spinner */}
        <div className="relative mb-12">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 mx-auto"
          >
            <div className="w-full h-full rounded-full border-2 border-slate-700">
              <div className="w-full h-full rounded-full border-t-2 border-purple-500" />
            </div>
          </motion.div>
        </div>

        {/* Brand Name */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-3xl md:text-4xl font-light mb-8 text-white tracking-wide"
        >
          Working...
        </motion.h1>

        {/* Progress Bar */}
        <div className="w-64 max-w-full mx-auto">
          <div className="relative h-0.5 bg-slate-700 rounded-full overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 h-full bg-purple-500 rounded-full"
              style={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          </div>

          {/* Progress Text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center mt-4 text-xs font-light text-slate-400 tracking-wider"
          >
            {Math.round(Math.min(progress, 100))}%
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}