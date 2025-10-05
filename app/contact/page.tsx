"use client";

import React from "react";

function ContactUs() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 text-white">
      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
      <p className="mb-8 text-gray-600">
        Have questions, suggestions, or need support? We&#39;d love to hear from
        you. Fill out the form below and our team will get back to you shortly.
      </p>

      <form className="space-y-6">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            className="mt-1 block w-full border p-5 border-red-800 rounded-md shadow-sm focus:ring-primary focus:border-primary"
            placeholder="Your name"
            required
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            className="mt-1 block w-full border p-5 border-red-800 rounded-md shadow-sm focus:ring-primary focus:border-primary"
            placeholder="you@example.com"
            required
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-gray-700">
            Message
          </label>
          <textarea
            id="message"
            rows={5}
            className="mt-1 block w-full border p-5 border-red-900 rounded-md shadow-sm focus:ring-primary focus:border-primary"
            placeholder="Type your message..."
            required></textarea>
        </div>

        <div>
          <button
            type="submit"
            className="bg-primary cursor-pointer bg-red-800 text-white px-6 py-2 rounded-md hover:bg-primary/90 transition">
            Send Message
          </button>
        </div>
      </form>
    </div>
  );
}

export default ContactUs;
