"use client";
import React, { useState } from "react";
import Link from "next/link";

export default function ContactUs() {
  const [phone, setPhone] = useState("");

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Only allow numbers, max 10 digits
    const value = e.target.value.replace(/[^0-9]/g, "");
    if (value.length <= 10) setPhone(value);
  };

  // Optional: Prevent form submit if phone is not 10 digits
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length !== 10) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }
    // ...handle form submission...
    alert("Form submitted!");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-zinc-900 to-gray-950">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-red-950/80 border-b border-red-800">
        <div className="flex justify-center gap-6 py-6">
          <Link href="/" className="text-white hover:text-red-300 font-semibold transition">Home</Link>
          <Link href="/survey" className="text-white hover:text-red-300 font-semibold transition">Survey</Link>
          <Link href="/feedback" className="text-white hover:text-red-300 font-semibold transition">Feedback</Link>
          <Link href="/contact-us" className="text-white hover:text-red-300 font-semibold transition">Contact Us</Link>
        </div>
      </nav>

      <section className="flex flex-col items-center justify-center mt-20 px-4">
        <div className="bg-black/20 rounded-2xl p-8 max-w-2xl w-full backdrop-blur-sm border border-gray-800">
          <h1 className="text-4xl font-bold mb-4 text-white">Contact Us</h1>
          <p className="text-lg mb-8 text-gray-300">Get in touch with us!</p>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <label className="block">
                <span className="text-gray-200">Email</span>
                <input
                  type="email"
                  className="mt-1 block w-full rounded-lg bg-gray-900/50 border-gray-700 text-white focus:border-red-500 focus:ring-red-500"
                  required
                />
              </label>
              <label className="block">
                <span className="text-gray-200">Phone Number</span>
                <input
                  type="tel"
                  maxLength={10}
                  inputMode="numeric"
                  pattern="[0-9]{10}"
                  className="mt-1 block w-full rounded-lg bg-gray-900/50 border-gray-700 text-white focus:border-red-500 focus:ring-red-500"
                  placeholder="Enter 10 digit phone number"
                  value={phone}
                  onChange={handlePhoneChange}
                  autoComplete="off"
                  required
                />
              </label>
              <label className="block">
                <span className="text-gray-200">Message</span>
                <textarea
                  className="mt-1 block w-full rounded-lg bg-gray-900/50 border-gray-700 text-white focus:border-red-500 focus:ring-red-500"
                  rows={4}
                  autoComplete="off"
                />
              </label>
            </div>
            <button type="submit" className="bg-red-800 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition-colors">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
