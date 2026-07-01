"use client";

import React from 'react';
import profilePic from '../projects/images/profile.jpg'; // Step out of about, look inside projects/images

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">About Me</h1>
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <div className="relative w-64 h-64 mx-auto md:mx-0 rounded-2xl overflow-hidden bg-gray-100 flex items-center justify-center shadow-md">
            <img 
              src={profilePic?.src || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80"} 
              alt="Profile Picture" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div>
          <p className="text-lg text-gray-600 leading-relaxed mb-4">
            Hello! I am a passionate developer focusing on building robust architectures and dynamic client-side interfaces.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            My skill set includes working extensively with modern JavaScript, frameworks like React and Next.js, and implementing strict type safety using TypeScript.
          </p>
        </div>
      </div>
    </div>
  );
}