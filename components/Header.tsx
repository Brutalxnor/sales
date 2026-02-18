"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Globe,
  Home,
  Briefcase,
  BookOpen,
  Mail,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const pathname = usePathname();
  const { language, toggleLanguage } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    {
      path: "/",
      label: language === "en" ? "Home" : "الرئيسية",
      icon: Home,
      description:
        language === "en" ? "Back to homepage" : "العودة للصفحة الرئيسية",
    },
    {
      path: "/projects",
      label: language === "en" ? "Projects" : "المشاريع",
      icon: Briefcase,
      description: language === "en" ? "View our work" : "شاهد أعمالنا",
    },
    {
      path: "/blog",
      label: language === "en" ? "Blog" : "المدونة",
      icon: BookOpen,
      description: language === "en" ? "Insights & articles" : "مقالات ورؤى",
    },
    {
      path: "/contact",
      label: language === "en" ? "Contact Us" : "اتصل بنا",
      icon: Mail,
      description: language === "en" ? "Get in touch" : "تواصل معنا",
    },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-black/20 backdrop-blur-lg" : "bg-transparent"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 md:px-20 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center group">
              <Image
                src="/logoo.png"
                alt="Prime Softworks"
                width={75}
                height={75}
                className="w-12 h-12 md:w-[75px] md:h-[75px] transition-transform group-hover:scale-105"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <div className="flex items-center gap-5">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    href={link.path}
                    className="relative group"
                  >
                    <span
                      className={`text-base transition-colors ${
                        pathname === link.path
                          ? "text-[#009952]"
                          : "text-white/90 hover:text-[#009952]"
                      }`}
                    >
                      {link.label}
                    </span>
                    {pathname === link.path && (
                      <div className="absolute -bottom-1 left-0 w-6 h-1 bg-[#009952] rounded-full" />
                    )}
                  </Link>
                ))}
              </div>

              <Link
                href="/contact"
                className="bg-[#009952] hover:bg-[#00b35e] text-white px-8 py-3 rounded-md transition-all hover:shadow-lg hover:shadow-[#009952]/30 hover:-translate-y-0.5"
              >
                {language === "en" ? "Get Started" : "ابدأ الآن"}
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden relative z-50 text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Enhanced Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-40 lg:hidden">
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Menu Container */}
            <motion.nav
              className="absolute top-20 right-4 left-4 bg-gradient-to-b from-[#112935]/95 to-[#0a1f29]/95 backdrop-blur-xl rounded-3xl border border-[#009952]/30 shadow-2xl shadow-[#009952]/20 overflow-hidden"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
            >
              {/* Menu Header */}
              <div className="px-6 py-4 border-b border-white/10 bg-gradient-to-r from-[#009952]/10 to-transparent">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#05fa88]" />
                  <h3 className="text-white font-semibold text-lg">
                    {language === "en" ? "Menu" : "القائمة"}
                  </h3>
                </div>
              </div>

              {/* Navigation Links */}
              <div className="py-2">
                {navLinks.map((link, index) => {
                  const Icon = link.icon;
                  const isActive = pathname === link.path;

                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        href={link.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`group relative flex items-center gap-4 px-6 py-4 transition-all ${
                          isActive
                            ? "bg-gradient-to-r from-[#009952]/20 to-[#009952]/5"
                            : "hover:bg-white/5"
                        }`}
                      >
                        {/* Active Indicator */}
                        {isActive && (
                          <motion.div
                            className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#05fa88] to-[#009952] rounded-r-full"
                            layoutId="activeIndicator"
                          />
                        )}

                        {/* Icon */}
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                            isActive
                              ? "bg-[#009952] text-white shadow-lg shadow-[#009952]/30"
                              : "bg-white/5 text-white/60 group-hover:bg-white/10 group-hover:text-white"
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>

                        {/* Text Content */}
                        <div className="flex-1">
                          <div
                            className={`font-semibold transition-colors ${
                              isActive
                                ? "text-[#05fa88]"
                                : "text-white group-hover:text-[#05fa88]"
                            }`}
                          >
                            {link.label}
                          </div>
                          <div className="text-xs text-white/50 mt-0.5">
                            {link.description}
                          </div>
                        </div>

                        {/* Arrow */}
                        <ChevronRight
                          className={`w-5 h-5 transition-all ${
                            isActive
                              ? "text-[#05fa88] translate-x-1"
                              : "text-white/30 group-hover:text-[#05fa88] group-hover:translate-x-1"
                          }`}
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Bottom Section */}
              <div className="p-4 space-y-3 border-t border-white/10 bg-black/20">
                {/* CTA Button */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                >
                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#009952] to-[#00b35e] hover:from-[#00b35e] hover:to-[#009952] text-white px-6 py-4 rounded-xl font-semibold transition-all hover:shadow-xl hover:shadow-[#009952]/50 hover:-translate-y-0.5"
                  >
                    <Sparkles className="w-5 h-5" />
                    <span>
                      {language === "en" ? "Get Started" : "ابدأ الآن"}
                    </span>
                  </Link>
                </motion.div>

                {/* Footer Text */}
                <motion.p
                  className="text-center text-xs text-white/40 pt-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  Prime Softworks © 2025
                </motion.p>
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
