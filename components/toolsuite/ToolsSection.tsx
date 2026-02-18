// // components/toolsuite/ToolsSection.tsx
"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToolSuiteData } from "@/data/toolSuiteData";
import {
  FaSearch,
  FaTimes,
  FaRobot,
  FaImage,
  FaVideo,
  FaPencilAlt,
  FaChartLine,
  FaTools,
  FaCog,
} from "react-icons/fa";

// Tool Explorer Dialog component - simpler implementation
interface ToolsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  language: string;
}

const ToolsDialog = ({ isOpen, onClose, language }: ToolsDialogProps) => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Categories with proper styling
  const categories = [
    {
      id: "all",
      name: language === "en" ? "All Tools" : "كل الأدوات",
      icon: <FaTools />,
    },
    {
      id: "ai",
      name: language === "en" ? "AI Tools" : "أدوات الذكاء الاصطناعي",
      icon: <FaRobot />,
    },
    {
      id: "design",
      name: language === "en" ? "Design" : "تصميم",
      icon: <FaImage />,
    },
    {
      id: "video",
      name: language === "en" ? "Video" : "فيديو",
      icon: <FaVideo />,
    },
    {
      id: "writing",
      name: language === "en" ? "Writing" : "كتابة",
      icon: <FaPencilAlt />,
    },
    {
      id: "marketing",
      name: language === "en" ? "Marketing" : "تسويق",
      icon: <FaChartLine />,
    },
  ];

  // Tool lists by category (simplified)
  const toolsByCategory = {
    ai: [
      { name: "ChatGPT Plus", price: "$20" },
      { name: "Midjourney", price: "$30" },
      { name: "Perplexity Pro", price: "$25" },
      { name: "Krea AI", price: "$360" },
      { name: "RunwayML", price: "$95" },
      { name: "Mokker AI", price: "$45" },
      { name: "PlayHT", price: "$99" },
      { name: "Hailuo AI", price: "$99" },
    ],
    design: [
      { name: "Canva Pro", price: "$15" },
      { name: "CreativeOS", price: "$99" },
      { name: "Freepik", price: "$36" },
      { name: "Unsplash", price: "$13" },
      { name: "Photoroom", price: "$20" },
      { name: "PicLumen", price: "$10" },
      { name: "Picsart", price: "$10" },
      { name: "DesignBeast", price: "$69" },
      { name: "Mediamodifier", price: "$99" },
      { name: "Jitter", price: "$19" },
    ],
    video: [
      { name: "HeyGen", price: "$178" },
      { name: "VidIQ", price: "$19" },
      { name: "Captions.ai", price: "$799" },
    ],
    writing: [
      { name: "StealthWriter AI", price: "$50" },
      { name: "Quillbot", price: "$19.95" },
      { name: "Denote", price: "$99.99" },
    ],
    marketing: [
      { name: "Pipiads", price: "$263" },
      { name: "PPSpy", price: "$299" },
      { name: "Adscalp", price: "$79" },
      { name: "Shophunter", price: "$60" },
      { name: "Adspy", price: "$149" },
      { name: "Peeksta", price: "$49" },
      { name: "Dropispy", price: "$249" },
      { name: "Foreplay", price: "$99" },
      { name: "NicheScraper", price: "$13" },
      { name: "Futurelib", price: "$99" },
      { name: "Viralytic", price: "$99" },
      { name: "GetHookd", price: "$97" },
      { name: "Trending SoundTok", price: "$45" },
      { name: "Adsparo", price: "$70" },
      { name: "Adworld Prime", price: "$59" },
      { name: "SearchTheTrend", price: "$19.99" },
    ],
    other: [
      { name: "Brain.fm", price: "$9.99" },
      { name: "Pacdora", price: "$29" },
      { name: "Tabcut", price: "$59" },
    ],
  };

  // Get the tools to display based on category and search
  type Tool = {
    name: string;
    price: string;
  };

  type CategoryKey = keyof typeof toolsByCategory;

  const getFilteredTools = (): Tool[] => {
    let tools: Tool[] = [];

    // Collect tools based on active category
    if (activeCategory === "all") {
      Object.values(toolsByCategory).forEach((categoryTools) => {
        tools = [...tools, ...categoryTools];
      });
    } else if (activeCategory in toolsByCategory) {
      tools = toolsByCategory[activeCategory as CategoryKey];
    }

    // Filter by search term if provided
    if (searchTerm.trim()) {
      return tools.filter((tool: Tool) =>
        tool.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return tools;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-blue-600 p-5 flex justify-between items-center rounded-t-xl">
          <h3 className="text-xl font-bold text-white">
            {language === "en"
              ? "Explore All 50+ Premium Tools"
              : "استكشف جميع الأدوات المميزة 50+"}
          </h3>
          <button
            onClick={onClose}
            className="bg-white/20 text-white p-1.5 rounded-full hover:bg-white/30 transition-colors"
          >
            <FaTimes />
          </button>
        </div>

        {/* Search and filters */}
        <div className="border-b border-gray-200 p-4 bg-gray-50">
          <div className="flex flex-wrap gap-4">
            <div className="relative flex-grow max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                className="pl-10 w-full py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder={
                  language === "en" ? "Search tools..." : "البحث عن أدوات..."
                }
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg ${
                    activeCategory === category.id
                      ? "bg-green-50 text-black"
                      : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <div className="bg-green-100 p-2 rounded-full text-emerald-600">
                    {category.icon}
                  </div>
                  <span>{category.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tools grid */}
        <div className="flex-grow p-6 overflow-y-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {getFilteredTools().map((tool) => (
              <div
                key={tool.name}
                className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <h4 className="font-bold text-gray-900 mb-3">{tool.name}</h4>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-red-500 line-through text-sm">
                    {tool.price}/mo
                  </span>
                  <span className="bg-green-50 text-green-700 px-2 py-0.5 rounded text-xs font-medium">
                    {language === "en" ? "INCLUDED" : "مشمول"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-4 bg-gray-50 text-center">
          <p className="font-bold text-blue-700">
            {language === "en"
              ? "Total Value: $5,237+ per month"
              : "القيمة الإجمالية: 5,237+ دولار شهريًا"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default function ToolsSection() {
  const { language } = useLanguage();
  const data = useToolSuiteData();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Featured tools for display
  const featuredTools = [
    {
      id: 1,
      name: "ChatGPT Plus",
      icon: "/icons/ChatGPT.svg",
      originalPrice: "$20",
      category: "ai",
      useCase:
        language === "en"
          ? "Create content, get answers, and automate tasks with advanced AI"
          : "إنشاء المحتوى والحصول على إجابات وأتمتة المهام باستخدام الذكاء الاصطناعي المتقدم",
    },
    {
      id: 2,
      name: "Midjourney",
      icon: "/icons/Midjourney.svg",
      originalPrice: "$30",
      category: "ai",
      useCase:
        language === "en"
          ? "Generate stunning AI artwork and marketing visuals"
          : "إنشاء أعمال فنية ومرئيات تسويقية مذهلة بالذكاء الاصطناعي",
    },
    {
      id: 3,
      name: "Pipiads",
      icon: "/icons/pipi.svg",
      originalPrice: "$263",
      category: "marketing",
      useCase:
        language === "en"
          ? "Discover winning ad strategies from competitors"
          : "اكتشف استراتيجيات الإعلانات الناجحة من المنافسين",
    },
    {
      id: 4,
      name: "HeyGen",
      icon: "/icons/HeyGen.svg",
      originalPrice: "$178",
      category: "video",
      useCase:
        language === "en"
          ? "Create professional AI videos in minutes"
          : "إنشاء مقاطع فيديو احترافية بالذكاء الاصطناعي في دقائق",
    },
    {
      id: 5,
      name: "Canva Pro",
      icon: "/icons/canva.svg",
      originalPrice: "$15",
      category: "design",
      useCase:
        language === "en"
          ? "Design beautiful graphics for social media and marketing"
          : "تصميم رسومات جميلة لوسائل التواصل الاجتماعي والتسويق",
    },
    {
      id: 6,
      name: "Perplexity Pro",
      icon: "/icons/Perplexity.svg",
      originalPrice: "$25",
      category: "ai",
      useCase:
        language === "en"
          ? "Advanced AI research assistant with powerful search capabilities"
          : "مساعد بحث متقدم بالذكاء الاصطناعي مع قدرات بحث قوية",
    },
  ];

  // Tool categories with proper styling
  const categories = [
    {
      name: language === "en" ? "AI Tools" : "أدوات الذكاء الاصطناعي",
      icon: <FaRobot />,
    },
    { name: language === "en" ? "Design" : "تصميم", icon: <FaImage /> },
    { name: language === "en" ? "Marketing" : "تسويق", icon: <FaChartLine /> },
    { name: language === "en" ? "Video" : "فيديو", icon: <FaVideo /> },
  ];

  return (
    <section
      id="tools"
      className="py-20 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-block bg-blue-50 px-6 py-2 rounded-full mb-6 border-b-4 border-blue-500">
              <span className="text-blue-800 font-bold uppercase tracking-wide text-sm">
                {language === "en" ? "Included Tools" : "الأدوات المشمولة"}
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              <span className="text-blue-600">50+ Premium Tools</span>{" "}
              {language === "en" ? "In One Subscription" : "في اشتراك واحد"}
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              {language === "en"
                ? "Save over $5,237 every month by accessing all these essential business tools with just one subscription"
                : "وفر أكثر من 5,237 دولار شهريًا من خلال الوصول إلى جميع أدوات العمل الأساسية هذه باشتراك واحد فقط"}
            </p>
          </div>

          {/* Tool Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {categories.map((category, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-md border border-gray-100 text-center"
              >
                <div className="flex justify-center mb-4">
                  <div className="bg-green-100 p-4 rounded-full text-emerald-600 text-3xl">
                    {category.icon}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900">
                  {category.name}
                </h3>
                <p className="text-gray-600 text-sm mt-2">
                  {language === "en"
                    ? "Premium tools included"
                    : "أدوات متميزة مشمولة"}
                </p>
              </div>
            ))}
          </div>

          {/* Featured Tools */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">
                {language === "en" ? "Featured Tools" : "الأدوات المميزة"}
              </h3>
              <button
                onClick={() => setIsDialogOpen(true)}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
              >
                {language === "en" ? "View all tools" : "عرض جميع الأدوات"}
                <FaCog className="ml-1" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredTools.map((tool) => (
                <div
                  key={tool.id}
                  className="bg-white rounded-xl p-6 shadow-md border border-gray-200 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center mb-4">
                    <div className="bg-green-100 p-3 rounded-full text-emerald-600 mr-3">
                      <div className="h-8 w-8 relative">
                        <Image
                          src={tool.icon}
                          alt={tool.name}
                          layout="fill"
                          objectFit="contain"
                        />
                      </div>
                    </div>
                    <h3 className="font-bold text-gray-900">{tool.name}</h3>
                  </div>

                  <p className="text-gray-600 text-sm mb-4">{tool.useCase}</p>

                  <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                    <span className="text-red-500 line-through text-sm">
                      {tool.originalPrice}/mo
                    </span>
                    <span className="bg-green-50 text-emerald-700 text-xs font-medium px-2 py-1 rounded-md">
                      {language === "en" ? "INCLUDED" : "مشمول"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Total Value & View All Button */}
          <div className="mt-12 text-center">
            <button
              onClick={() => setIsDialogOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-md mb-8 flex items-center gap-2 mx-auto"
            >
              <FaSearch className="text-white" />
              {language === "en"
                ? "Explore All 50+ Tools"
                : "استكشف جميع الأدوات 50+"}
            </button>

            <div className="inline-block bg-green-100 text-emerald-800 px-6 py-3 rounded-xl font-bold border-b-4 border-green-200">
              {language === "en"
                ? "Total Monthly Value: $5,237+"
                : "القيمة الشهرية الإجمالية: 5,237+ دولار"}
            </div>
          </div>
        </div>
      </div>

      {/* Tools Dialog */}
      <ToolsDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        language={language}
      />
    </section>
  );
}
