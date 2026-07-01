import React from 'react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20 text-center">
      <h1 className="text-5xl font-extrabold tracking-tight mb-4">
        Welcome to My Portfolio
      </h1>
      <p className="text-xl text-gray-600 mb-8 max-w-xl mx-auto">
        I build modern, high-performance web applications using cutting-edge technologies.
      </p>
      <Link 
        href="/projects" 
        className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors inline-block"
      >
        View My Work
      </Link>
    </div>
  );
}
