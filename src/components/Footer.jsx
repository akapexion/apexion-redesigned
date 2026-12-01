import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[var(--black)] text-[var(--light)] pt-20 pb-10 px-6 md:px-16 lg:px-28 font-[Poppins] border-t border-white/10">
      {/* Ambient Background Glows for Glass Refraction */}
      <div
        className="pointer-events-none absolute -top-32 left-1/4 w-96 h-96 rounded-full opacity-20 blur-[130px]"
        style={{ background: "var(--blue)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-32 right-1/4 w-80 h-80 rounded-full opacity-15 blur-[120px]"
        style={{ background: "var(--blue)" }}
      />

      {/* Top Glowing Hairline */}
      <div
        className="absolute top-0 inset-x-0 h-[1px] opacity-60"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--blue), transparent)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Main Glass Container */}
        <div className="rounded-3xl bg-white/[0.03] backdrop-blur-xl border border-white/10 p-8 md:p-12 shadow-[0_8px_32px_0_rgba(0,0,0,0.45)]">
          {/* Header Row: Logo & Tagline */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-10 mb-10 border-b border-white/10">
            <Link to="/" className="inline-block w-fit">
              <img
                src="/logo.png"
                alt="Apexion Logo"
                className="h-12 md:h-14 object-contain transition-transform duration-300 hover:scale-105"
              />
            </Link>

            <p className="text-sm text-gray-400 max-w-md leading-relaxed">
              Building scalable digital products, enterprise ERPs, and modern
              software solutions engineered for growth.
            </p>
          </div>

          {/* Navigation Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Our Products */}
            <div>
              <h3 className="font-semibold mb-5 text-base tracking-wide uppercase text-white/90 flex items-center gap-2.5">
                <span
                  className="w-2 h-2 rounded-full shadow-[0_0_8px_var(--blue)]"
                  style={{ backgroundColor: "var(--blue)" }}
                />
                Our Products
              </h3>

              <ul className="space-y-3.5 text-sm text-gray-400">
                <li>
                  <a
                    href="https://eliv-store.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 hover:text-white transition-all duration-300"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      eLiv Store
                    </span>
                    <FiArrowUpRight className="text-xs opacity-60 group-hover:opacity-100 group-hover:text-[var(--blue)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://strativa-solutions.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 hover:text-white transition-all duration-300"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      Strativa ERP
                    </span>
                    <FiArrowUpRight className="text-xs opacity-60 group-hover:opacity-100 group-hover:text-[var(--blue)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="font-semibold mb-5 text-base tracking-wide uppercase text-white/90 flex items-center gap-2.5">
                <span
                  className="w-2 h-2 rounded-full shadow-[0_0_8px_var(--blue)]"
                  style={{ backgroundColor: "var(--blue)" }}
                />
                Company
              </h3>

              <ul className="space-y-3.5 text-sm text-gray-400">
                <li>
                  <Link
                    to="/about"
                    className="inline-block hover:text-white hover:translate-x-1 transition-all duration-300"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/case-studies"
                    className="inline-block hover:text-white hover:translate-x-1 transition-all duration-300"
                  >
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="inline-block hover:text-white hover:translate-x-1 transition-all duration-300"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Explore */}
            <div>
              <h3 className="font-semibold mb-5 text-base tracking-wide uppercase text-white/90 flex items-center gap-2.5">
                <span
                  className="w-2 h-2 rounded-full shadow-[0_0_8px_var(--blue)]"
                  style={{ backgroundColor: "var(--blue)" }}
                />
                Explore
              </h3>

              <ul className="space-y-3.5 text-sm text-gray-400">
                <li>
                  <Link
                    to="/apps"
                    className="inline-block hover:text-white hover:translate-x-1 transition-all duration-300"
                  >
                    Our Solutions
                  </Link>
                </li>
                <li>
                  <Link
                    to="/case-studies"
                    className="inline-block hover:text-white hover:translate-x-1 transition-all duration-300"
                  >
                    Latest Updates
                  </Link>
                </li>
              </ul>
            </div>

            {/* Connect With Us (Nested Glass Card) */}
            <div className="rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/10 p-5 flex flex-col justify-between">
              <div>
                <h3 className="font-semibold mb-2 text-base tracking-wide uppercase text-white/90">
                  Connect With Us
                </h3>
                <p className="text-xs text-gray-400 mb-5 leading-relaxed">
                  Follow our latest product launches and engineering updates.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="https://www.facebook.com/apexionltd"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Apexion on Facebook"
                  className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-[var(--blue)] hover:border-[var(--blue)] hover:-translate-y-1 hover:shadow-[0_0_20px_var(--blue)] transition-all duration-300"
                >
                  <FaFacebookF className="text-sm" />
                </a>

                <a
                  href="https://www.instagram.com/apexionagency"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Apexion on Instagram"
                  className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-[var(--blue)] hover:border-[var(--blue)] hover:-translate-y-1 hover:shadow-[0_0_20px_var(--blue)] transition-all duration-300"
                >
                  <FaInstagram className="text-sm" />
                </a>

                <a
                  href="https://www.linkedin.com/company/apexionltd"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Apexion on LinkedIn"
                  className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-[var(--blue)] hover:border-[var(--blue)] hover:-translate-y-1 hover:shadow-[0_0_20px_var(--blue)] transition-all duration-300"
                >
                  <FaLinkedinIn className="text-sm" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 px-2 text-xs text-gray-400 gap-4">
          <p>© 2026 Apexion Ltd. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;