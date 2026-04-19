import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <div className="bg-neutral-900 text-white">
      <div className="container mx-auto grid grid-cols-5 py-12">
        {/* logo and information  */}
        <div className="col-span-2 p-4">
          <h1 className="text-3xl font-bold">BasaBari</h1>
        </div>
        {/* navigation  */}
        <ul>
          <li className="font-bold text-lg mb-2">Navigation</li>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/properties">Properties</Link>
          </li>
          <li>
            <Link href="/our-story">Our Story</Link>
          </li>
          <li>
            <Link href="/Blogs">Blogs</Link>
          </li>
        </ul>
        {/* support  */}
        <ul>
          <li className="font-bold text-lg mb-2">Support</li>
          <li>
            <Link href="">Help Center</Link>
          </li>
          <li>
            <Link href="">Privacy Policy</Link>
          </li>
          <li>
            <Link href="">Terms and Conditions</Link>
          </li>
          <li>
            <Link href="">Cookie Policy</Link>
          </li>
        </ul>
        {/* information  */}
        <ul>
          <li className="font-bold text-lg mb-2">Support</li>
          <li>Gulshan Avenue, Dhaka 1212</li>
          <li>+880 123 456 7890</li>
          <li>concierge@bashabari.com</li>
          <li>OPEN 24/7 FOR ADVISORY</li>
        </ul>
      </div>
      <div className="container mx-auto border-t">
        <p className="text-center text-sm py-4">
          &copy; {new Date().getFullYear()} BasaBari. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
