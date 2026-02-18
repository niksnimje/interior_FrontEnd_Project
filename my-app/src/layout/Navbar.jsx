"use client";

import Link from "next/link";
import Image from "next/image";
import { FiUser, FiHeart, FiShoppingCart } from "react-icons/fi";
import logo from "../../public/assets/Navbar/Logo.svg";

export default function Navbar() {
  return (
    <header className="w-full absolute top-0 left-0 z-50">
      {/* Glass background */}
      <div className="w-full backdrop-blur-md bg-black/30 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-15 h-15 flex items-center justify-center overflow-hidden">
                <Image
                  src={logo}
                  alt="Interior Logo"
                  width={40}
                  height={40}
                  priority
                  className="object-cover"
                />
              </div>
            </div>

            {/* Center menu */}
            <nav className="hidden md:flex items-center gap-12">
              {[
                { name: "HOME", href: "/" },
                { name: "SHOP", href: "/" },
                { name: "ABOUT", href: "/" },
                { name: "CONTACT", href: "/" },
              ].map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-white/90 text-sm tracking-widest hover:text-white transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Right icons */}
            <div className="flex items-center gap-6 text-white">
              <button className="hover:opacity-80 transition">
                <FiUser size={18} />
              </button>
              <button className="hover:opacity-80 transition">
                <FiHeart size={18} />
              </button>
              <button className="relative hover:opacity-80 transition">
                <FiShoppingCart size={18} />
                <span className="absolute -top-2 -right-2 text-[10px] bg-white text-black rounded-full w-4 h-4 flex items-center justify-center">
                  0
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
