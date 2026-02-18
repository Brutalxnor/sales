// // components/toolsuite/HeroSection.tsx

"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToolSuiteData } from "@/data/toolSuiteData";
import CountdownTimer from "./CountdownTimer";

export default function HeroSection() {
  const { language } = useLanguage();
  const data = useToolSuiteData();

  const handleClick = () => {
    window.open(
      "https://sublaunch.com/toolsuite/checkout?ref=712104",
      "_blank"
    );
  };

  return (
    <section className="relative overflow-hidden pt-16 pb-10 md:pt-20 md:pb-12 bg-gradient-to-b from-blue-50 via-white to-white">
      {/* Background elements */}
      <div className="absolute top-20 -left-20 w-64 h-64 bg-blue-100 rounded-full opacity-40 blur-3xl"></div>
      <div className="absolute bottom-20 -right-20 w-72 h-72 bg-orange-100 rounded-full opacity-50 blur-3xl"></div>
      <div className="absolute top-40 right-20 w-40 h-40 bg-green-100 rounded-full opacity-30 blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Enhanced badge */}
          <div className="flex justify-center mb-8">
            <div className="bg-blue-50 text-blue-100 font-bold px-6 py-2 rounded-full text-sm uppercase tracking-wide shadow-sm border-b-4 border-blue-200 flex items-center">
              <span className="flex h-5 w-5 relative mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-5 w-5 bg-blue-500"></span>
              </span>
              {language === "en"
                ? "Premium Tools Collection"
                : "مجموعة الأدوات المميزة"}
            </div>
          </div>

          <div className="text-center mb-10">
            {/* Improved headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
              {language === "en" ? (
                <>
                  <span className="text-blue-600">50+ Premium Tools</span>{" "}
                  <span className="relative inline-block">
                    for the Price of
                    <svg
                      className="absolute -bottom-1 left-0 w-full"
                      height="10"
                      viewBox="0 0 140 10"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M0 5C35 2.5 70 2.5 140 5"
                        stroke="#93C5FD"
                        strokeWidth="8"
                        fill="none"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{" "}
                  <span className="text-orange-500">One</span>
                </>
              ) : (
                <>
                  <span className="text-blue-600">أكثر من 50 أداة متميزة</span>{" "}
                  <span className="relative inline-block">
                    بسعر
                    <svg
                      className="absolute -bottom-1 left-0 w-full"
                      height="10"
                      viewBox="0 0 140 10"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M0 5C35 2.5 70 2.5 140 5"
                        stroke="#93C5FD"
                        strokeWidth="8"
                        fill="none"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{" "}
                  <span className="text-orange-500">واحد فقط</span>
                </>
              )}
            </h1>

            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto mb-10 leading-relaxed">
              {language === "en"
                ? "Save $5,237+ every month with unlimited access to all premium business tools you need to scale your business."
                : "وفر أكثر من 5,237 دولار شهريًا مع وصول غير محدود إلى جميع أدوات الأعمال المتميزة التي تحتاجها لتنمية عملك."}
            </p>
          </div>

          {/* Enhanced video container */}
          <div className="w-full max-w-3xl mx-auto mb-12 rounded-2xl overflow-hidden shadow-2xl border-2 border-gray-100 relative transform hover:scale-[1.01] transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/5 to-transparent z-10"></div>
            <div className="absolute -bottom-1 -left-1 w-24 h-24 bg-blue-500 rounded-full opacity-10"></div>
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-orange-500 rounded-full opacity-10"></div>
            <div className="aspect-video bg-gray-800">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/placeholder"
                title="ToolSuite Overview"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          {/* Enhanced CTA section */}
          <div className="max-w-xl mx-auto text-center">
            <div className="mb-6">
              <CountdownTimer />
              <div className="flex items-center justify-center mt-3 text-amber-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <p className="font-medium text-sm">
                  {language === "en"
                    ? "Limited time offer - Price increases soon"
                    : "عرض لفترة محدودة - سيزيد السعر قريبًا"}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
              <div className="text-center">
                <span className="block text-gray-500 line-through text-lg">
                  $49.95
                </span>
                <span className="block text-blue-600 text-3xl font-extrabold">
                  $29.95
                </span>
              </div>
              <button
                onClick={handleClick}
                className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white text-xl font-bold py-4 px-8 rounded-lg shadow-lg transition-all duration-300 border-b-4 border-blue-800 transform hover:-translate-y-1"
              >
                {language === "en" ? "Get VIP Access" : "احصل على وصول VIP"}
              </button>
            </div>

            <div className="mt-6 flex items-center justify-center text-sm">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-green-500 mr-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
          </div>

          {/* Social proof */}
          <div className="mt-10 flex justify-center">
            <div className="flex items-center bg-gray-50 px-5 py-2 rounded-full shadow-sm border border-gray-100">
              <div className="flex -space-x-2 mr-3">
                <div className="relative w-8 h-8 rounded-full border-2 border-white overflow-hidden">
                  <Image
                    src="/avatars/avatar8.jpg"
                    alt="User"
                    layout="fill"
                    objectFit="cover"
                  />
                </div>
                <div className="relative w-8 h-8 rounded-full border-2 border-white overflow-hidden">
                  <Image
                    src="/avatars/avatar2.jpg"
                    alt="User"
                    layout="fill"
                    objectFit="cover"
                  />
                </div>
                <div className="relative w-8 h-8 rounded-full border-2 border-white overflow-hidden">
                  <Image
                    src="/avatars/avatar3.jpg"
                    alt="User"
                    layout="fill"
                    objectFit="cover"
                  />
                </div>
              </div>
              <div>
                <span className="text-amber-500">★★★★★</span>
                <span className="text-gray-600 text-sm ml-1">
                  {language === "en"
                    ? "Join 450+ active members"
                    : "انضم إلى أكثر من +450 عضو نشط"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
