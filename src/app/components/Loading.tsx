// src/components/Loading.tsx
"use client";
import React from "react";

interface LoadingProps {
  message?: string;
  size?: number | 'sm' | 'md' | 'lg' | 'xl'; // size of the spinner
}

const sizeMap = {
  sm: 30,
  md: 50,
  lg: 70,
  xl: 100,
} as const;

const Loading: React.FC<LoadingProps> = ({ message = "Loading...", size = 'md' }) => {
  const sizeValue = typeof size === 'string' ? sizeMap[size] : size;
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-black text-white">
      <div
        className="border-4 border-blue-500 border-t-transparent rounded-full animate-spin"
        style={{ width: sizeValue, height: sizeValue }}
      ></div>
      <p className="mt-4 text-lg font-medium">{message}</p>
    </div>
  );
};

export default Loading;
