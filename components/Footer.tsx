"use client";
import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Linkedin,
  Instagram,
  Github,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { language } = useLanguage();

  const socialLinks = [
    {
      Icon: Facebook,
      href: "https://www.facebook.com/profile.php?id=61578023087228",
      label: "Facebook",
    },
    {
      Icon: Linkedin,
      href: "https://www.linkedin.com/company/prime-softworks",
      label: "LinkedIn",
    },
    {
      Icon: Instagram,
      href: "https://www.instagram.com/prime_softworks/",
      label: "Instagram",
    },
    {
      Icon: Github,
      href: "https://github.com/primesoftworks",
      label: "GitHub",
    },
  ];

  const companyLinks = [
    { label: language === "en" ? "About Us" : "من نحن", href: "/about" },
    { label: language === "en" ? "Our Team" : "فريقنا", href: "/team" },
    { label: language === "en" ? "Our Process" : "عمليتنا", href: "/process" },
    { label: language === "en" ? "Careers" : "الوظائف", href: "/careers" },
    { label: language === "en" ? "Blog" : "المدونة", href: "/blog" },
  ];

  const serviceLinks = [
    {
      label: language === "en" ? "Mobile Development" : "تطوير تطبيقات الجوال",
      href: "/services#mobile",
    },
    {
      label: language === "en" ? "Web Development" : "تطوير المواقع",
      href: "/services#web",
    },
    {
      label: language === "en" ? "UI/UX Design" : "تصميم واجهات المستخدم",
      href: "/services#design",
    },
    {
      label: language === "en" ? "Cloud Solutions" : "حلول سحابية",
      href: "/services#cloud",
    },
    {
      label: language === "en" ? "Dedicated Teams" : "فرق مخصصة",
      href: "/services#teams",
    },
  ];

  return (
    <footer className="relative bg-transparent">
      <div className="max-w-[1440px] mx-auto px-4 md:px-20 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Image
                src="/logoo.png"
                alt="Prime Softworks"
                width={48}
                height={48}
                className="w-12 h-12"
              />
              <span className="text-white font-semibold">Prime Softworks</span>
            </div>
            <p className="text-white/70 text-xs leading-relaxed max-w-[200px]">
              {language === "en"
                ? "Leading software house in Egypt, delivering world-class digital solutions."
                : "شركة برمجيات رائدة في مصر، نقدم حلولاً رقمية عالمية المستوى."}
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ Icon, href, label }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-[#009952] hover:bg-[#009952]/10 transition-all group"
                >
                  <Icon className="w-5 h-5 text-white/60 group-hover:text-[#009952]" />
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div className="space-y-6">
            <h3 className="text-white text-2xl font-semibold">
              {language === "en" ? "Company" : "الشركة"}
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/70 hover:text-[#009952] transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h3 className="text-white text-2xl font-semibold">
              {language === "en" ? "Services" : "الخدمات"}
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/70 hover:text-[#009952] transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h3 className="text-white text-2xl font-semibold">
              {language === "en" ? "Contact Us" : "اتصل بنا"}
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#05E17A] flex-shrink-0 mt-0.5" />
                <span className="text-white/70 text-sm">
                  {language === "en"
                    ? "New Fustat City, Cairo, Egypt"
                    : "مدينة الفسطاط الجديدة، القاهرة، مصر"}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#05E17A] flex-shrink-0" />
                <a
                  href="tel:+201150618507"
                  className="text-white/70 hover:text-[#009952] transition-colors text-sm"
                >
                  +20 115 061 8507
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#05E17A] flex-shrink-0" />
                <a
                  href="mailto:ahmed@primesoftworks.com"
                  className="text-white/70 hover:text-[#009952] transition-colors text-sm"
                >
                  ahmed@primesoftworks.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-4 md:px-20 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-white/70 text-sm">
            <p>
              {language === "en"
                ? "© 2025 Prime Softworks. All rights reserved."
                : "© 2025 برايم سوفت وركس. جميع الحقوق محفوظة."}
            </p>
            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="hover:text-[#009952] transition-colors"
              >
                {language === "en" ? "Privacy Policy" : "سياسة الخصوصية"}
              </Link>
              <Link
                href="/terms"
                className="hover:text-[#009952] transition-colors"
              >
                {language === "en" ? "Terms of Service" : "شروط الخدمة"}
              </Link>
              <Link
                href="/cookies"
                className="hover:text-[#009952] transition-colors"
              >
                {language === "en"
                  ? "Cookie Policy"
                  : "سياسة ملفات تعريف الارتباط"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
