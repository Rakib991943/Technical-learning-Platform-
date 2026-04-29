"use client";

import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaLocationDot, FaPhone } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[#f5efec] text-gray-700 pt-12 pb-6 px-6 md:px-12 w-11/12 mx-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Left Section */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-3">
            <span className="text-orange-500">Skill</span>Sphere
          </h2>
          <p className="text-sm mb-4">
            We’re always in search for talented and motivated people.
            Don’t be shy introduce yourself! Subscribe to our newsletter.
          </p>

          <h4 className="font-semibold mb-2">Social Media</h4>
          <div className="flex gap-3">
            <span className="p-2 bg-orange-500 text-white rounded-full cursor-pointer">
              <FaFacebookF />
            </span>
            <span className="p-2 bg-gray-200 rounded-full cursor-pointer">
              <FaTwitter />
            </span>
            <span className="p-2 bg-gray-200 rounded-full cursor-pointer">
              <FaInstagram />
            </span>
            <span className="p-2 bg-gray-200 rounded-full cursor-pointer">
              <FaLinkedinIn />
            </span>
          </div>
        </div>

        {/* Company Info */}
        <div>
          <h4 className="font-semibold mb-3">Company Info</h4>
          <ul className="space-y-2 text-sm">
            <li>Home</li>
            <li>Courses</li>
            <li>Instructor</li>
            <li>About</li>
            <li>Become Instructor</li>
            <li>Contact Us</li>
            <li>FAQ</li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="font-semibold mb-3">Top Categories</h4>
          <ul className="space-y-2 text-sm">
            <li>Development</li>
            <li>Design</li>
            <li>Marketing</li>
            <li>IT & Software</li>
            <li>Health & Fitness</li>
            <li>Math & Logic</li>
            <li>Personal Development</li>
          </ul>
        </div>

        {/* App Section */}
        <div>
          <h4 className="font-semibold mb-3">Download the LMS App</h4>
          <p className="text-sm mb-4">
            Join us on this journey of discovery as we explore the latest trend.
          </p>

          <div className="flex items-center gap-2 mb-2">
            <FaLocationDot className="text-orange-500" />
            <span className="text-sm">254 Lillian Blvd, Holbrook</span>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <FaPhone className="text-orange-500" />
            <span className="text-sm">+880 1175 423 512</span>
          </div>

          <div className="flex gap-3">
            <button className="btn btn-sm bg-orange-500 text-white border-none">
              Google Play
            </button>
            <button className="btn btn-sm bg-orange-500 text-white border-none">
              App Store
            </button>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-10 border-t pt-5 text-center text-sm text-gray-500">
        © 2024 Themetags. All rights reserved.
      </div>
    </footer>
  );
}