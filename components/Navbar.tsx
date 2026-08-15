"use client";

import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "./ui";

const navLinks = [
  { name: "Solutions", href: "#solutions" },
  { name: "Features", href: "#features" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  const navHeight = useTransform(scrollY, [0, 100], [88, 72]);
  const navBlur = useTransform(scrollY, [0, 100], [16, 20]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth",
      });
    }
  };

  return (
    <motion.nav
      style={{ height: navHeight }}
      className={`fixed top-4 left-0 right-0 z-50 transition-all duration-300`}
    >
      <div className="max-w-[1400px] mx-auto px-6">
        <motion.div
          style={{
            backdropFilter: `blur(${isScrolled ? 20 : 16}px) saturate(180%)`,
            background: isScrolled
              ? 'rgba(255, 255, 255, 0.65)'
              : 'rgba(255, 255, 255, 0.5)',
          }}
          className={`h-full flex items-center justify-between px-8 transition-all duration-300 rounded-[20px] shadow-[0_8px_32px_rgba(0,0,0,0.08)] border border-foreground/[0.06]`}
        >
          {/* Logo */}
          <a
            href="#"
            className="text-xl font-bold text-foreground hover:text-accent transition-smooth focus-ring tracking-tight"
            aria-label="Rayfield Systems Home"
          >
            Rayfield <span className="text-gradient font-normal">Systems</span>
          </a>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-[15px] font-light text-foreground/80 hover:text-foreground hover:-translate-y-0.5 transition-smooth focus-ring relative group tracking-tight"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-foreground transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <Button variant="primary" size="sm" className="hidden md:block">
            Get Started
          </Button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 focus-ring rounded-lg"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </motion.div>
      </div>
    </motion.nav>
  );
};
