'use client';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function Footer() {
  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  return (
    <footer
      className="bg-black text-white px-6 md:px-12 py-10"
      data-aos="fade-up"
      data-aos-duration="1000"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Store Info */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Store 71</h2>
          <p className="text-gray-400">
            Your destination for premium menswear. Curated collections, bold
            style, and timeless essentials.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#" className="hover:text-white transition">All-Products</a></li>
            <li><a href="#" className="hover:text-white transition">About-us</a></li>
            <li><a href="#" className="hover:text-white transition">Contact us</a></li>
          </ul>
        </div>

        {/* Social & Newsletter */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Stay Connected</h3>
          <div className="flex space-x-4 mb-4">
            <a href="#" className="text-gray-400 hover:text-white transition">Instagram</a>
            <a href="#" className="text-gray-400 hover:text-white transition">Facebook</a>
            <a href="#" className="text-gray-400 hover:text-white transition">Twitter</a>
          </div>
          <form className="flex flex-col sm:flex-row items-center gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="px-4 py-2 rounded bg-gray-800 text-white placeholder-gray-500 w-full sm:w-auto"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-white text-black font-semibold rounded hover:bg-gray-200 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Store 71. All rights reserved.
      </div>
    </footer>
  );
}
