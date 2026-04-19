import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <header className="bg-neutral-900">
      <nav className="flex justify-between">
        <Link href="/" className="text-white text-2xl font-bold p-4">
          BasaBari
        </Link>
        <div className="flex gap-4 items-center">
          <Link href="/" className="text-white px-4 py-2">
            Home
          </Link>
          <Link href="/about" className="text-white px-4 py-2">
            About
          </Link>
          <Link href="/properties" className="text-white px-4 py-2">
            Properties
          </Link>
          <Link href="/blogs" className="text-white px-4 py-2">
            Blogs
          </Link>
          <Link href="/contact" className="text-white px-4 py-2">
            Contact
          </Link>
        </div>
        <div className="flex gap-4 items-center">
          <Link href="/sign-in" className="text-white px-4 py-2">
            Sign In
          </Link>
          <Link href="/dashboard" className="text-white px-4 py-2">
            Dashboard
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
