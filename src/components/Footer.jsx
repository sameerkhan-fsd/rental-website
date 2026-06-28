import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-16 lg:py-20">
        <div className="grid gap-10 md:gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="text-2xl md:text-3xl font-bold text-white hover:text-amber-500 transition">
              Home<span className="text-amber-500">Finder</span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-400">
              A premium real estate portfolio showcasing modern property listings, interactive filters, and seamless booking flow.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#" className="text-slate-400 hover:text-amber-500 transition duration-300">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-amber-500 transition duration-300">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-amber-500 transition duration-300">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-amber-500 transition duration-300">
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-200">
              Navigate
            </h3>
            <ul className="mt-6 space-y-4 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-amber-500 transition duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/properties" className="text-slate-400 hover:text-amber-500 transition duration-300">
                  Properties
                </Link>
              </li>
              <li>
                <Link to="/booking" className="text-slate-400 hover:text-amber-500 transition duration-300">
                  Booking
                </Link>
              </li>
              <li>
                <Link to="/amenities" className="text-slate-400 hover:text-amber-500 transition duration-300">
                  Amenities
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-200">
              Features
            </h3>
            <ul className="mt-6 space-y-4 text-sm">
              <li>
                <a href="#" className="text-slate-400 hover:text-amber-500 transition duration-300">
                  Property Search
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-amber-500 transition duration-300">
                  Smart Filtering
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-amber-500 transition duration-300">
                  Booking Flow
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-amber-500 transition duration-300">
                  Property Details
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-200">
              Get in touch
            </h3>
            <p className="mt-6 text-sm leading-7 text-slate-400">
              Built with React, Tailwind CSS, and modern web technologies.
            </p>
            <div className="mt-6 space-y-3 text-sm text-slate-400">
              <p>✉️ hello@homefinder.dev</p>
              <p>📍 Available Worldwide</p>
              <p>⏰ Available 24/7</p>
            </div>
          </div>
        </div>

        <div className="mt-12 md:mt-16 border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="text-sm text-slate-500">
              © 2026 HomeFinder. A Frontend Portfolio Project.
            </p>
            <div className="flex gap-6 text-sm text-slate-500">
              <a href="#" className="hover:text-amber-500 transition">Privacy</a>
              <a href="#" className="hover:text-amber-500 transition">Terms</a>
              <a href="#" className="hover:text-amber-500 transition">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
