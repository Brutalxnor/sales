// components/toolsuite/DiscordTestimonialsSection.tsx
"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { FaDiscord, FaArrowLeft, FaArrowRight, FaTimes } from "react-icons/fa";

export default function DiscordTestimonialsSection() {
  const { language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [showLightbox, setShowLightbox] = useState(false);

  // Discord testimonial screenshots
  const discordTestimonials = [
    {
      image: "/discord_testimonials/1.png",
      alt: "User testimonial on Discord about ToolSuite",
      highlight:
        language === "en"
          ? "Saved over $3000 in monthly subscriptions"
          : "وفرت أكثر من 3000 دولار في الاشتراكات الشهرية",
    },
    {
      image: "/discord_testimonials/2.png",
      alt: "Discord feedback from ToolSuite user",
      highlight:
        language === "en"
          ? "Built my entire agency using these tools"
          : "بنيت وكالتي بالكامل باستخدام هذه الأدوات",
    },
    {
      image: "/discord_testimonials/3.png",
      alt: "User sharing results from using ToolSuite",
      highlight:
        language === "en"
          ? "$12K in first month using these tools"
          : "12 ألف دولار في الشهر الأول باستخدام هذه الأدوات",
    },
    {
      image: "/discord_testimonials/4.png",
      alt: "ToolSuite success story from Discord user",
      highlight:
        language === "en"
          ? "Scaled from 0 to $50K MRR"
          : "نمو من 0 إلى 50 ألف دولار شهريًا",
    },
    {
      image: "/discord_testimonials/5.png",
      alt: "ToolSuite success story from Discord user",
      highlight:
        language === "en"
          ? "Scaled from 0 to $50K MRR"
          : "نمو من 0 إلى 50 ألف دولار شهريًا",
    },
    {
      image: "/discord_testimonials/6.png",
      alt: "ToolSuite success story from Discord user",
      highlight:
        language === "en"
          ? "Scaled from 0 to $50K MRR"
          : "نمو من 0 إلى 50 ألف دولار شهريًا",
    },
    {
      image: "/discord_testimonials/7.png",
      alt: "ToolSuite success story from Discord user",
      highlight:
        language === "en"
          ? "Scaled from 0 to $50K MRR"
          : "نمو من 0 إلى 50 ألف دولار شهريًا",
    },
    {
      image: "/discord_testimonials/8.png",
      alt: "ToolSuite success story from Discord user",
      highlight:
        language === "en"
          ? "Scaled from 0 to $50K MRR"
          : "نمو من 0 إلى 50 ألف دولار شهريًا",
    },
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % discordTestimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) =>
      prev === 0 ? discordTestimonials.length - 1 : prev - 1
    );
  };

  return (
    <section className="py-20 bg-gradient-to-b from-indigo-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-block bg-indigo-100 px-6 py-2 rounded-full mb-6 border-b-4 border-indigo-300">
              <span className="text-indigo-800 font-bold uppercase tracking-wider text-sm">
                {language === "en" ? "DISCORD COMMUNITY" : "مجتمع ديسكورد"}
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              <span className="text-indigo-600">
                {language === "en" ? "Real Feedback" : "آراء حقيقية"}
              </span>{" "}
              {language === "en"
                ? "From Our Discord Members"
                : "من أعضاء ديسكورد"}
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              {language === "en"
                ? "See what our community of 2,000+ active members are saying about their results with ToolSuite"
                : "شاهد ما يقوله مجتمعنا المكون من أكثر من 2000 عضو نشط عن نتائجهم مع ToolSuite"}
            </p>
          </div>

          {/* Discord stats */}
          <div className="flex flex-wrap justify-center gap-6 mb-10">
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-5 shadow-md border border-indigo-100 flex items-center gap-3">
              <FaDiscord className="text-indigo-500 text-3xl" />
              <div>
                <div className="text-2xl font-bold text-indigo-700">
                  {language === "en"
                    ? "Join Our Community"
                    : "انضم إلى مجتمعنا"}
                </div>
                <a
                  href="https://discord.gg/toolsuite"
                  className="text-indigo-600 text-sm underline"
                >
                  {language === "en"
                    ? "discord.gg/toolsuite"
                    : "discord.gg/toolsuite"}
                </a>
              </div>
            </div>
          </div>

          {/* Discord testimonial viewer */}
          <div className="relative bg-white rounded-2xl shadow-xl p-6 border border-gray-200 overflow-hidden">
            <div className="absolute top-0 right-0 m-4 bg-indigo-100 rounded-full px-4 py-1 text-xs font-medium text-indigo-800">
              <div className="flex items-center gap-2">
                <FaDiscord />
                <span>
                  {language === "en"
                    ? "Discord Screenshot"
                    : "لقطة شاشة ديسكورد"}
                </span>
              </div>
            </div>

            {/* Testimonial image */}
            <div className="relative">
              <div
                className="relative rounded-lg overflow-hidden cursor-pointer mb-4"
                onClick={() => setShowLightbox(true)}
              >
                <Image
                  src={discordTestimonials[activeIndex].image}
                  alt={discordTestimonials[activeIndex].alt}
                  width={1500}
                  height={844}
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 flex items-center justify-center transition-all duration-300">
                  <div className="bg-white bg-opacity-0 hover:bg-opacity-70 p-3 rounded-full transition-all duration-300">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-8 w-8 text-black opacity-0 hover:opacity-100"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-600 text-white p-4 rounded-lg">
                <div className="flex items-start">
                  <FaDiscord className="text-white mt-1 mr-2 text-lg flex-shrink-0" />
                  <p className="font-medium">
                    &ldquo;{discordTestimonials[activeIndex].highlight}&ldquo;
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation controls */}
            <div className="flex justify-between mt-6">
              <button
                onClick={prevTestimonial}
                className="bg-gray-100 hover:bg-gray-200 text-gray-800 p-2 rounded-full transition-all duration-300"
                aria-label="Previous testimonial"
              >
                <FaArrowLeft />
              </button>

              <div className="flex gap-2">
                {discordTestimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      activeIndex === index
                        ? "bg-indigo-600"
                        : "bg-gray-300 hover:bg-gray-400"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="bg-gray-100 hover:bg-gray-200 text-gray-800 p-2 rounded-full transition-all duration-300"
                aria-label="Next testimonial"
              >
                <FaArrowRight />
              </button>
            </div>
          </div>

          {/* Discord community CTA */}
          <div className="mt-10 text-center">
            <a
              href="https://discord.gg/toolsuite"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-indigo-100 hover:bg-indigo-200 text-indigo-700 py-2 px-4 rounded-lg font-medium transition-colors duration-300"
            >
              <FaDiscord className="mr-2" />
              {language === "en"
                ? "Join our Discord community"
                : "انضم إلى مجتمع ديسكورد"}
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {showLightbox && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setShowLightbox(false)}
        >
          <div className="relative max-w-5xl w-full">
            <button
              onClick={() => setShowLightbox(false)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 p-2"
            >
              <FaTimes size={24} />
            </button>
            <div
              className="relative w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={discordTestimonials[activeIndex].image}
                alt={discordTestimonials[activeIndex].alt}
                width={1500}
                height={844}
                className="w-full h-auto rounded-lg shadow-2xl"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                <div className="flex items-center">
                  <FaDiscord className="text-indigo-300 mr-2" />
                  <p className="text-white font-medium">
                    {discordTestimonials[activeIndex].highlight}
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 flex gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevTestimonial();
                }}
                className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-full"
              >
                <FaArrowLeft />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextTestimonial();
                }}
                className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-full"
              >
                <FaArrowRight />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
