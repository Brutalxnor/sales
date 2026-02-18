// components/toolsuite/CountdownTimer.tsx
"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function CountdownTimer() {
  const { language } = useLanguage();
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59,
  });

  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Reset to a full day when it reaches zero
          return { hours: 23, minutes: 59, seconds: 59 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="flex flex-col items-center"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div className="mb-3 bg-red-500/20 px-4 py-2 rounded-full inline-flex items-center">
        <div className="animate-pulse h-2 w-2 bg-red-500 rounded-full mr-2"></div>
        <p className="text-sm font-medium text-black">
          {language === "en"
            ? "Limited Time Offer Ends In:"
            : "ينتهي العرض المحدود في:"}
        </p>
      </div>

      <div className="flex items-center space-x-2 rtl:space-x-reverse">
        <div className="relative">
          <div className="bg-black rounded-lg overflow-hidden shadow-inner border border-white/20 flex flex-col items-center justify-center px-3 py-2">
            <div className="text-xl font-mono font-bold text-white">
              {timeLeft.hours.toString().padStart(2, "0")}
            </div>
            <div className="text-xs text-white/70 uppercase tracking-wider">
              {language === "en" ? "hrs" : "ساعة"}
            </div>
          </div>
          {isHovering && (
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full animate-ping"></div>
          )}
        </div>

        <div className="text-xl font-bold text-white">:</div>

        <div className="relative">
          <div className="bg-black rounded-lg overflow-hidden shadow-inner border border-white/20 flex flex-col items-center justify-center px-3 py-2">
            <div className="text-xl font-mono font-bold text-white">
              {timeLeft.minutes.toString().padStart(2, "0")}
            </div>
            <div className="text-xs text-white/70 uppercase tracking-wider">
              {language === "en" ? "min" : "دقيقة"}
            </div>
          </div>
          {isHovering && (
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full animate-ping"></div>
          )}
        </div>

        <div className="text-xl font-bold text-white">:</div>

        <div className="relative">
          <div className="bg-black rounded-lg overflow-hidden shadow-inner border border-white/20 flex flex-col items-center justify-center px-3 py-2">
            <div className="text-xl font-mono font-bold text-white">
              {timeLeft.seconds.toString().padStart(2, "0")}
            </div>
            <div className="text-xs text-white/70 uppercase tracking-wider">
              {language === "en" ? "sec" : "ثانية"}
            </div>
          </div>
          {isHovering && (
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full animate-ping"></div>
          )}
        </div>
      </div>
    </div>
  );
}
