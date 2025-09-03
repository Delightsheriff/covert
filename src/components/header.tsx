"use client";
import React, { useEffect, useRef, useState } from "react";
// Button import removed; using plain buttons for minimal header
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;
      if (
        mobileMenuOpen &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(target) &&
        menuButtonRef.current &&
        !menuButtonRef.current.contains(target)
      ) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/80 border-b border-gray-100">
      <div className="mx-auto container px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.svg" alt="Covert" width={98} height={32} />
          </Link>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {[
              "Products",
              "Pricing",
              "Customers",
              "Integrations",
              "Resources",
            ].map((item) => (
              <a
                key={item}
                href="#"
                className="text-main hover:opacity-80 transition-opacity"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-6">
            <button className="px-4 h-9 font-semibold rounded border border-main text-main hover:bg-main hover:text-primary-foreground transition-colors cursor-pointer">
              Log in
            </button>
            <button className="px-4 h-9 font-semibold rounded border border-main text-main hover:bg-main hover:text-primary-foreground transition-colors cursor-pointer">
              Sign up
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            aria-label="Toggle menu"
            className="md:hidden p-2 text-sub hover:text-main"
            onClick={() => setMobileMenuOpen((v) => !v)}
            ref={menuButtonRef}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            ref={mobileMenuRef}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-b border-gray-100 bg-white"
          >
            <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8 py-4">
              <nav className="grid gap-3">
                {[
                  "Products",
                  "Pricing",
                  "Customers",
                  "Integrations",
                  "Resources",
                ].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="py-2 text-main hover:opacity-80 transition-opacity"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item}
                  </a>
                ))}
              </nav>
              <div className="mt-4 grid grid-cols-1 gap-3">
                <button className="w-full px-4 h-10 font-semibold rounded border border-main text-main hover:bg-main hover:text-primary-foreground transition-colors cursor-pointer">
                  Log in
                </button>
                <button className="w-full px-4 h-10 font-semibold rounded border border-main text-main hover:bg-main hover:text-primary-foreground transition-colors cursor-pointer">
                  Sign up
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
