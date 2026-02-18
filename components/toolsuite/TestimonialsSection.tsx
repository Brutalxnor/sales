// components/toolsuite/TestimonialsSection.tsx
"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

export default function TestimonialsSection() {
  const { language } = useLanguage();
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const animationId = useRef<number>(0);
  const scrollPosition = useRef(0);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    // Clone testimonials for infinite scroll effect
    const cloneItems = () => {
      const originalItems = Array.from(scrollContainer.children);
      originalItems.forEach((item) => {
        const clone = item.cloneNode(true);
        scrollContainer.appendChild(clone);
      });
    };

    const scroll = () => {
      if (isDragging.current) {
        animationId.current = requestAnimationFrame(scroll);
        return;
      }

      scrollPosition.current += 0.5;
      if (scrollPosition.current >= scrollContainer.scrollWidth / 2) {
        // Reset to the starting position when reaching the midpoint
        scrollPosition.current = 0;
      }

      scrollContainer.style.transform = `translateX(-${scrollPosition.current}px)`;
      animationId.current = requestAnimationFrame(scroll);
    };

    cloneItems();
    animationId.current = requestAnimationFrame(scroll);

    // Mouse event handlers
    const handleMouseDown = (e: MouseEvent) => {
      isDragging.current = true;
      startX.current = e.pageX - scrollContainer.offsetLeft;
      scrollLeft.current = scrollPosition.current;
      scrollContainer.style.transition = "none"; // Remove transition for immediate response
      document.body.style.userSelect = "none"; // Block text selection
    };

    const handleMouseUp = () => {
      isDragging.current = false;
      scrollContainer.style.transition = "transform 0.3s ease"; // Add transition back
      document.body.style.userSelect = ""; // Unblock text selection
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      e.preventDefault();
      const x = e.pageX - scrollContainer.offsetLeft;
      const walk = x - startX.current; // Calculate distance moved
      scrollPosition.current = scrollLeft.current - walk; // Update scroll position
      if (scrollPosition.current < 0) scrollPosition.current = 0; // Prevent scrolling past the beginning
      scrollContainer.style.transform = `translateX(-${scrollPosition.current}px)`;
    };

    // Add event listeners for mouse interaction
    scrollContainer.addEventListener("mousedown", handleMouseDown);
    scrollContainer.addEventListener("mouseup", handleMouseUp);
    scrollContainer.addEventListener("mouseleave", handleMouseUp);
    scrollContainer.addEventListener("mousemove", handleMouseMove);

    // Cleanup event listeners and animation on unmount
    return () => {
      cancelAnimationFrame(animationId.current);
      scrollContainer.removeEventListener("mousedown", handleMouseDown);
      scrollContainer.removeEventListener("mouseup", handleMouseUp);
      scrollContainer.removeEventListener("mouseleave", handleMouseUp);
      scrollContainer.removeEventListener("mousemove", handleMouseMove);
      document.body.style.userSelect = ""; // Ensure text selection is unblocked on cleanup
    };
  }, []);

  // Testimonial data
  const testimonials = [
    {
      name: "Eduardo C.",
      image: "/avatars/avatar12.jpg",
      location: language === "en" ? "United States" : "الولايات المتحدة",
      text:
        language === "en"
          ? "I closed my first deal for $3,552 (35% upfront). It feels poetic. This wouldn't have happened without this amazing community."
          : "أغلقت أول صفقة لي بقيمة 3,552 دولار (35٪ مقدمًا). إنه يشعر بالشاعرية. هذا لم يكن ليحدث بدون هذا المجتمع المذهل.",
    },
    {
      name: "Bruce M.",
      image: "/avatars/avatar2.jpg",
      location: language === "en" ? "United Kingdom" : "المملكة المتحدة",
      text:
        language === "en"
          ? "$12K November - Cold Email Systems. I managed to close off November with $12K and a few deals pending!"
          : "12 ألف دولار في نوفمبر - أنظمة البريد الإلكتروني. تمكنت من إغلاق نوفمبر بـ 12 ألف دولار وبعض الصفقات المعلقة!",
    },
    {
      name: "Kevin M.",
      image: "/avatars/avatar3.jpg",
      location: language === "en" ? "Australia" : "أستراليا",
      text:
        language === "en"
          ? "Huge client incoming (€6700). We've landed some smaller clients but now we've landed a potential big fish."
          : "عميل ضخم قادم (6700 يورو). لقد حصلنا على بعض العملاء الأصغر ولكن الآن حصلنا على سمكة كبيرة محتملة.",
    },
    {
      name: "Saad B.",
      image: "/avatars/avatar4.jpg",
      location: language === "en" ? "UAE" : "الإمارات",
      text:
        language === "en"
          ? "Officially $80K month as a one-man agency! First time seeing this much in a month in Stripe!"
          : "رسميًا 80 ألف دولار شهريًا كوكالة من شخص واحد! أول مرة أرى هذا القدر في شهر واحد في Stripe!",
    },
    {
      name: "Nick L.",
      image: "/avatars/avatar5.jpg",
      location: language === "en" ? "Canada" : "كندا",
      text:
        language === "en"
          ? "Just hit $25K this month using the exact framework from the platform. I had zero experience before this!"
          : "وصلت للتو إلى 25 ألف دولار هذا الشهر باستخدام الإطار الدقيق من المنصة. لم يكن لدي أي خبرة قبل هذا!",
    },
    {
      name: "Michael R.",
      image: "/avatars/avatar11.jpg",
      location: language === "en" ? "Germany" : "ألمانيا",
      text:
        language === "en"
          ? "Built my first tool in 2 weeks and already have 3 paying customers at $49/month each. This system works!"
          : "بنيت أداتي الأولى في أسبوعين ولدي بالفعل 3 عملاء يدفعون 49 دولارًا/شهريًا لكل منهم. هذا النظام يعمل!",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-blue-50 to-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-block bg-blue-50 px-6 py-2 rounded-full mb-6 border-b-4 border-blue-300">
              <span className="text-blue-100 font-bold uppercase tracking-wider text-sm">
                {language === "en" ? "SUCCESS STORIES" : "قصص النجاح"}
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {language === "en" ? "From Our Community" : "من مجتمعنا"}
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              {language === "en"
                ? "Join over 450 members who are saving money and growing their businesses with our tools"
                : "انضم إلى أكثر من +450 عضو يوفرون المال وينمون أعمالهم باستخدام أدواتنا"}
            </p>
          </div>

          {/* Discord stats */}
          <div className="flex flex-wrap justify-center gap-6 mb-14">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-5 shadow-md border border-blue-100 min-w-[180px]">
              <div className="text-3xl font-bold text-blue-700 mb-1">450+</div>
              <div className="text-gray-600 text-sm">
                {language === "en" ? "Active Members" : "عضو نشط"}
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-5 shadow-md border border-blue-100 min-w-[180px]">
              <div className="text-3xl font-bold text-blue-700 mb-1">4.9/5</div>
              <div className="text-gray-600 text-sm">
                {language === "en" ? "Member Rating" : "تقييم الأعضاء"}
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-5 shadow-md border border-blue-100 min-w-[180px]">
              <div className="text-3xl font-bold text-blue-700 mb-1">400+</div>
              <div className="text-gray-600 text-sm">
                {language === "en" ? "Discord Reviews" : "مراجعات Discord"}
              </div>
            </div>
          </div>

          {/* Enhanced testimonial carousel */}
          <div className="relative">
            {/* Left shadow fade */}
            <div className="absolute top-0 bottom-0 left-0 w-20 bg-gradient-to-r from-blue-50 to-transparent z-10"></div>

            {/* Right shadow fade */}
            <div className="absolute top-0 bottom-0 right-0 w-20 bg-gradient-to-l from-blue-50 to-transparent z-10"></div>

            <div className="overflow-hidden mx-auto relative">
              <div
                ref={scrollRef}
                className="flex py-6 cursor-grab"
                style={{ willChange: "transform" }}
              >
                {testimonials.map((item, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 w-[350px] mx-4 bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-100"
                  >
                    <div className="absolute top-6 left-6 text-blue-100">
                      <FaQuoteLeft size={24} />
                    </div>
                    <div className="flex items-center mb-6">
                      <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-blue-100 mr-4">
                        <Image
                          src={item.image}
                          alt={item.name}
                          layout="fill"
                          objectFit="cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg text-gray-900">
                          {item.name}
                        </h4>
                        <p className="text-gray-500 text-sm">{item.location}</p>
                      </div>
                    </div>
                    <div className="flex mb-4 text-amber-400">
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                    </div>
                    <p className="text-gray-700 italic text-lg leading-relaxed">
                      {item.text}
                    </p>
                    <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                      <div className="flex items-center">
                        <div className="bg-blue-50 rounded-full h-6 w-6 flex items-center justify-center mr-2">
                          <Image
                            src="/icons/discord.png"
                            alt="Discord Logo"
                            width={12}
                            height={12}
                          />
                        </div>
                        <span className="text-gray-500 text-sm">Discord</span>
                      </div>
                      <div className="text-blue-600 text-sm font-medium">
                        {language === "en" ? "Verified Member" : "عضو موثق"}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Drag instruction */}
          <div className="text-center mt-8 text-gray-500 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-2"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M7.707 3.293a1 1 0 010 1.414L5.414 7H11a7 7 0 017 7v2a1 1 0 11-2 0v-2a5 5 0 00-5-5H5.414l2.293 2.293a1 1 0 11-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            {language === "en"
              ? "Drag to see more testimonials"
              : "اسحب لرؤية المزيد من الشهادات"}
          </div>
        </div>
      </div>
    </section>
  );
}
