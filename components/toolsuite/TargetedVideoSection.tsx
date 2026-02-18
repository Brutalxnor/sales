// components/toolsuite/TargetedVideoSection.tsx
"use client";

import React, { useState } from "react";
import { FaUser, FaShoppingCart, FaChartLine, FaCamera } from "react-icons/fa";
import { useLanguage } from "@/contexts/LanguageContext";

export default function TargetedVideoSection() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState("ecommerce");

  const handleClick = () => {
    window.open(
      "https://sublaunch.com/toolsuite/checkout?ref=712104",
      "_blank"
    );
  };

  const videoTabs = [
    {
      id: "ecommerce",
      title:
        language === "en" ? "E-commerce & Dropshipping" : "التجارة الإلكترونية",
      icon: <FaShoppingCart className="text-blue-400" />,
      videoId: "YOUR_ECOMMERCE_VIDEO_ID",
      benefit:
        language === "en"
          ? "Boost sales with premium product research tools"
          : "زيادة المبيعات باستخدام أدوات البحث عن المنتجات المتميزة",
    },
    {
      id: "marketing",
      title: language === "en" ? "Marketing Agencies" : "وكالات التسويق",
      icon: <FaChartLine className="text-green-400" />,
      videoId: "YOUR_MARKETING_VIDEO_ID",
      benefit:
        language === "en"
          ? "Create campaigns faster with pro-level tools"
          : "إنشاء حملات أسرع باستخدام أدوات احترافية",
    },
    {
      id: "creators",
      title: language === "en" ? "Content Creators" : "منشئو المحتوى",
      icon: <FaCamera className="text-purple-400" />,
      videoId: "YOUR_CREATORS_VIDEO_ID",
      benefit:
        language === "en"
          ? "Create stunning content with premium design tools"
          : "إنشاء محتوى مذهل باستخدام أدوات تصميم متميزة",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-block bg-blue-50 px-6 py-2 rounded-full mb-6 border-b-4 border-blue-300">
              <span className="text-blue-100 font-bold uppercase tracking-wider text-sm">
                {language === "en" ? "FOR YOUR INDUSTRY" : "لصناعتك"}
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {language === "en" ? (
                <>
                  See How ToolSuite{" "}
                  <span className="text-blue-600">Works For You</span>
                </>
              ) : (
                <>
                  شاهد كيف تعمل ToolSuite{" "}
                  <span className="text-blue-600">من أجلك</span>
                </>
              )}
            </h2>
          </div>

          {/* Video Selection Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {videoTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors ${
                  activeTab === tab.id
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {tab.icon}
                <span>{tab.title}</span>
              </button>
            ))}
          </div>

          {/* Video Container with CTA Overlay */}
          <div className="relative">
            <div className="w-full rounded-2xl overflow-hidden shadow-2xl border-2 border-gray-100">
              <div className="aspect-video bg-gray-800">
                {videoTabs.map(
                  (tab) =>
                    activeTab === tab.id && (
                      <iframe
                        key={tab.id}
                        className="w-full h-full"
                        src={`https://www.youtube.com/embed/${tab.videoId}?autoplay=1&mute=1`}
                        title={`ToolSuite for ${tab.title}`}
                        allow="autoplay"
                        allowFullScreen
                      ></iframe>
                    )
                )}
              </div>
            </div>

            {/* Floating CTA */}
            <div className="absolute bottom-6 right-6 z-10">
              <div className="bg-white/90 backdrop-blur-sm p-4 rounded-lg shadow-lg max-w-xs border-l-4 border-blue-500">
                <p className="text-gray-800 font-medium mb-2">
                  {videoTabs.find((tab) => tab.id === activeTab)?.benefit}
                </p>
                <button
                  onClick={handleClick}
                  className="bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold py-2 px-4 rounded-lg w-full"
                >
                  {language === "en" ? "Get Access Now" : "احصل على وصول الآن"}
                </button>
              </div>
            </div>
          </div>

          {/* Additional benefit text */}
          <p className="text-center mt-6 text-gray-600">
            {language === "en"
              ? "All plans include 50+ premium tools across all categories"
              : "تتضمن جميع الخطط أكثر من 50 أداة متميزة في جميع الفئات"}
          </p>
        </div>
      </div>
    </section>
  );
}
