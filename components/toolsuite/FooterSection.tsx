// components/toolsuite/FooterSection.tsx
"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToolSuiteData } from "@/data/toolSuiteData";
import {
  FaTwitter,
  FaFacebookF,
  FaInstagram,
  FaDiscord,
  FaRegPaperPlane,
  FaShieldAlt,
  FaCreditCard,
  FaTools,
  FaHeadset,
} from "react-icons/fa";

export default function FooterSection() {
  const { language } = useLanguage();
  const data = useToolSuiteData();
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    console.log("Newsletter signup:", email);
    setEmail("");
    alert(language === "en" ? "Thank you for subscribing!" : "شكراً لاشتراكك!");
  };

  // Define footer sections and links
  const footerSections = [
    {
      title: language === "en" ? "Products" : "المنتجات",
      links: [
        { text: language === "en" ? "VIP Access" : "وصول VIP", url: "#vip" },
        {
          text: language === "en" ? "Free Tier" : "الطبقة المجانية",
          url: "#free",
        },
        {
          text: language === "en" ? "Tool Directory" : "دليل الأدوات",
          url: "#tools",
        },
        { text: language === "en" ? "Updates" : "التحديثات", url: "#updates" },
      ],
    },
    {
      title: language === "en" ? "Resources" : "الموارد",
      links: [
        { text: language === "en" ? "Documentation" : "التوثيق", url: "#docs" },
        { text: language === "en" ? "Tutorials" : "الدروس", url: "#tutorials" },
        { text: language === "en" ? "Discord" : "ديسكورد", url: "#discord" },
        { text: language === "en" ? "Blog" : "المدونة", url: "#blog" },
      ],
    },
    {
      title: language === "en" ? "Company" : "الشركة",
      links: [
        { text: language === "en" ? "About Us" : "عن الشركة", url: "#about" },
        { text: language === "en" ? "Contact" : "اتصل بنا", url: "#contact" },
        {
          text: language === "en" ? "Affiliates" : "الشركاء",
          url: "#affiliates",
        },
        { text: language === "en" ? "Terms" : "الشروط", url: "#terms" },
      ],
    },
  ];

  // Trust badges
  const trustBadges = [
    { icon: <FaShieldAlt />, text: language === "en" ? "Secure" : "آمن" },
    {
      icon: <FaCreditCard />,
      text: language === "en" ? "Trusted Payments" : "مدفوعات موثوقة",
    },
    {
      icon: <FaTools />,
      text: language === "en" ? "24/7 Access" : "وصول 24/7",
    },
    { icon: <FaHeadset />, text: language === "en" ? "Support" : "دعم" },
  ];

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Main footer content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            {/* Logo and info column */}
            <div className="lg:col-span-2">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden shadow-lg bg-gradient-to-tr from-blue-600 to-blue-400 mr-3">
                  <Image
                    src="/icons/ToolsLogo.png"
                    alt="ToolSuite Logo"
                    width={40}
                    height={40}
                    className="object-cover rounded-lg"
                  />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent tracking-tight">
                  ToolSuite
                </span>
              </div>

              <p className="text-gray-400 mb-6 max-w-sm">
                {language === "en"
                  ? "Access 50+ premium tools for one low price. Save thousands on essential business software subscriptions."
                  : "الوصول إلى أكثر من 50 أداة متميزة بسعر منخفض واحد. وفر آلاف الدولارات على اشتراكات برامج الأعمال الأساسية."}
              </p>

              {/* Social links */}
              <div className="flex gap-4 mb-8">
                <a
                  href="#twitter"
                  className="bg-gray-800 hover:bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300"
                >
                  <FaTwitter className="text-white" />
                </a>
                <a
                  href="#facebook"
                  className="bg-gray-800 hover:bg-blue-800 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300"
                >
                  <FaFacebookF className="text-white" />
                </a>
                <a
                  href="#instagram"
                  className="bg-gray-800 hover:bg-pink-600 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300"
                >
                  <FaInstagram className="text-white" />
                </a>
                <a
                  href="#discord"
                  className="bg-gray-800 hover:bg-indigo-600 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300"
                >
                  <FaDiscord className="text-white" />
                </a>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-3">
                {trustBadges.map((badge, index) => (
                  <div
                    key={index}
                    className="bg-gray-800 rounded-full px-3 py-1 text-xs flex items-center"
                  >
                    <span className="mr-1 text-green-400">{badge.icon}</span>
                    <span className="text-gray-300">{badge.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation columns */}
            {footerSections.map((section, index) => (
              <div key={index} className="lg:col-span-1">
                <h4 className="text-gray-100 font-semibold uppercase text-sm tracking-wider mb-4">
                  {section.title}
                </h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href={link.url}
                        className="text-gray-400 hover:text-blue-400 transition-colors duration-300"
                      >
                        {link.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div className="border-t border-gray-800 pt-8 pb-4">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-6 md:mb-0">
                <h4 className="text-gray-100 font-semibold mb-1">
                  {language === "en"
                    ? "Subscribe to our newsletter"
                    : "اشترك في نشرتنا الإخبارية"}
                </h4>
                <p className="text-gray-500 text-sm">
                  {language === "en"
                    ? "Get the latest updates and offers"
                    : "احصل على آخر التحديثات والعروض"}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex w-full md:w-auto">
                <div className="relative flex-grow max-w-md">
                  <input
                    type="email"
                    placeholder={
                      language === "en"
                        ? "Your email address"
                        : "عنوان بريدك الإلكتروني"
                    }
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full py-3 pl-4 pr-12 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:border-blue-500 text-gray-300"
                    required
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pointer-events-none pr-3">
                    <FaRegPaperPlane className="text-gray-500" />
                  </div>
                </div>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 transition-colors duration-300 text-white font-medium py-3 px-4 rounded-r-lg"
                >
                  {language === "en" ? "Subscribe" : "اشترك"}
                </button>
              </form>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">
              {data.footer.copyright}
            </p>
            <div className="flex flex-wrap gap-6">
              {data.footer.links.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className="text-gray-500 hover:text-white transition-colors duration-200 text-sm"
                >
                  {link.text}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
