"use client";

import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-gray-300 py-16 px-8 md:px-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Company Info */}
        <div className="flex flex-col gap-2">
          <h3 className="text-white text-xl font-semibold mb-2">Barnett Tuners</h3>
          <p>Elsenstr. 79</p>
          <p>12059 Berlin, Germany</p>
          <p>Email: <a href="mailto:info@barnett-tuners.com" className="hover:underline">info@barnett-tuners.com</a></p>
          <p>Phone: <a href="tel:+4917659182962" className="hover:underline">+49 176 591 82962</a></p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-2">
          <h4 className="text-white font-semibold mb-2">Quick Links</h4>
          <a href="/" className="hover:underline">Home</a>
          <a href="/customize-tuners" className="hover:underline">Customize Tuners</a>
          <a href="/in-stock" className="hover:underline">In Stock</a>
          <a href="/media" className="hover:underline">Media</a>
          <a href="/contact" className="hover:underline">Contact</a>
        </div>

        {/* Social */}
        <div className="flex flex-col gap-4">
          <h4 className="text-white font-semibold mb-2">Follow Us</h4>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors"><FaFacebookF /></a>
            <a href="#" className="hover:text-white transition-colors"><FaInstagram /></a>
            <a href="#" className="hover:text-white transition-colors"><FaTwitter /></a>
            <a href="#" className="hover:text-white transition-colors"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      <div className="text-center text-gray-500 mt-12 text-sm">
        &copy; {new Date().getFullYear()} Barnett Tuners. All rights reserved.
      </div>
    </footer>
  );
}