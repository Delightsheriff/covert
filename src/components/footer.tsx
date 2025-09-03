import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Chrome, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-16">
      <div className="mx-auto container px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Link href="/">
                <Image src="/logo.svg" alt="Logo" height={32} width={98} />
              </Link>
            </div>
            <div className="space-y-3">
              <p className="text-sm text-sub font-light">(125) 5695-2731</p>
              <p className="text-sm text-sub font-light">
                1125 Mission Street
                <br />
                San Francisco, CA 94103
              </p>
              <p className="text-sm text-sub font-light">info@covert.com</p>
              <div className="flex items-center gap-4 pt-2 text-sub">
                <a
                  href="#"
                  aria-label="Google"
                  className="transition-colors hover:text-main"
                >
                  <Chrome size={18} strokeWidth={1.75} />
                </a>
                <a
                  href="#"
                  aria-label="Twitter"
                  className="transition-colors hover:text-main"
                >
                  <Twitter size={18} strokeWidth={1.75} />
                </a>
                <a
                  href="#"
                  aria-label="Instagram"
                  className="transition-colors hover:text-main"
                >
                  <Instagram size={18} strokeWidth={1.75} />
                </a>
                <a
                  href="#"
                  aria-label="LinkedIn"
                  className="transition-colors hover:text-main"
                >
                  <Linkedin size={18} strokeWidth={1.75} />
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-main font-bold mb-4">Products</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <a
                  href="#"
                  className="text-sub font-light transition-colors hover:text-main"
                >
                  Employee Management
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sub font-light transition-colors hover:text-main"
                >
                  Payroll
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sub font-light transition-colors hover:text-main"
                >
                  Benefits
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sub font-light transition-colors hover:text-main"
                >
                  Devices
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-main font-bold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <a
                  href="#"
                  className="text-sub font-light transition-colors hover:text-main"
                >
                  Pricing
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sub font-light transition-colors hover:text-main"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sub font-light transition-colors hover:text-main"
                >
                  Help Center
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sub font-light transition-colors hover:text-main"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-main font-bold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <a
                  href="#"
                  className="text-sub font-light transition-colors hover:text-main"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sub font-light transition-colors hover:text-main"
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sub font-light transition-colors hover:text-main"
                >
                  Press
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sub font-light transition-colors hover:text-main"
                >
                  Legal
                </a>
              </li>
            </ul>
          </div>

          <div className="md:hidden" />

          <div>
            <h3 className="text-main font-bold mb-4">Partners</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <a
                  href="#"
                  className="text-sub font-light transition-colors hover:text-main"
                >
                  Brokers
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sub font-light transition-colors hover:text-main"
                >
                  Accountants
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-main font-bold mb-4">Industries</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <a
                  href="#"
                  className="text-sub font-light transition-colors hover:text-main"
                >
                  Healthcare
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sub font-light transition-colors hover:text-main"
                >
                  Technology
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sub font-light transition-colors hover:text-main"
                >
                  Manufacturing
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sub font-light transition-colors hover:text-main"
                >
                  Marketing
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-12 pt-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="text-sm text-sub font-light">
              © {new Date().getFullYear()} covert.com
            </p>
            <p className="text-sm text-sub font-light">
              Developed by Amadi-Sheriff Delight
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
