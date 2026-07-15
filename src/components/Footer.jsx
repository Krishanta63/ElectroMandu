import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Logo */}
          <div>
            <Link to="/">
              <h1 className="text-3xl font-bold text-red-500">
                ElectroMandu
              </h1>
            </Link>

            <p className="mt-4 text-gray-400 leading-7">
              Powering your world with premium electronics, smart gadgets,
              laptops, mobiles and accessories at affordable prices.
            </p>

            <div className="mt-6 space-y-2 text-sm">
              <p>📍 Imadol, Lalitpur, Nepal</p>
              <p>📧 support@electromandu.com</p>
              <p>📞 +977-1-2345678</p>
            </div>
          </div>

          {/* Quick Links */}

          <div>
            <h2 className="text-xl font-semibold text-white mb-5">
              Quick Links
            </h2>

            <ul className="space-y-3">
              <li>
                <Link to="/" className="hover:text-red-500 transition">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/products" className="hover:text-red-500 transition">
                  Products
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-red-500 transition">
                  About
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-red-500 transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}

          <div>
            <h2 className="text-xl font-semibold text-white mb-5">
              Customer Service
            </h2>

            <ul className="space-y-3">
              <li className="hover:text-red-500 cursor-pointer transition">
                Contact Us
              </li>

              <li className="hover:text-red-500 cursor-pointer transition">
                Shipping & Returns
              </li>

              <li className="hover:text-red-500 cursor-pointer transition">
                FAQs
              </li>

              <li className="hover:text-red-500 cursor-pointer transition">
                Order Tracking
              </li>

              <li className="hover:text-red-500 cursor-pointer transition">
                Privacy Policy
              </li>
            </ul>
          </div>

          {/* Newsletter */}

          <div>
            <h2 className="text-xl font-semibold text-white mb-5">
              Newsletter
            </h2>

            <p className="text-gray-400 mb-5">
              Subscribe to receive updates, offers and exclusive discounts.
            </p>

            <form className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Your email"
                className="rounded-lg bg-gray-800 border border-gray-700 px-4 py-3 outline-none focus:border-red-500"
              />

              <button className="bg-red-600 hover:bg-red-700 transition rounded-lg py-3 text-white font-semibold">
                Subscribe
              </button>
            </form>

            {/* Social Icons */}

            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-red-600 transition flex items-center justify-center"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-red-600 transition flex items-center justify-center"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-red-600 transition flex items-center justify-center"
              >
                <FaTwitter />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-red-600 transition flex items-center justify-center"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}

        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-gray-400 text-center">
            © {new Date().getFullYear()}{" "}
            <span className="text-red-500 font-semibold">
              ElectroMandu
            </span>
            . All rights reserved.
          </p>

          <div className="flex gap-6 text-sm">
            <Link
              to="/privacy"
              className="hover:text-red-500 transition"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="hover:text-red-500 transition"
            >
              Terms of Service
            </Link>

            <Link
              to="/refund"
              className="hover:text-red-500 transition"
            >
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;