import React from 'react';

export default function ContactPage() {
  return (
    <div className="max-w-xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-4 text-gray-800">Contact Me</h1>
      <p className="text-gray-600 mb-8">Feel free to drop a message using the form below.</p>
      
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-semibold mb-1 text-gray-700">Name</label>
          <input type="text" className="w-full border border-gray-200 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Your Name" />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1 text-gray-700">Email</label>
          <input type="email" className="w-full border border-gray-200 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="your.email@example.com" />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1 text-gray-700">Message</label>
          <textarea rows={4} className="w-full border border-gray-200 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Your message details..."></textarea>
        </div>
        <button type="button" className="bg-blue-600 text-white w-full py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors">
          Send Message
        </button>
      </form>
    </div>
  );
}