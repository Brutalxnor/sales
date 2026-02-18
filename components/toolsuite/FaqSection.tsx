// components/toolsuite/FaqSection.tsx
"use client";

import React, { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToolSuiteData } from "@/data/toolSuiteData";
import {
  FaQuestionCircle,
  FaCreditCard,
  FaUserShield,
  FaToolbox,
  FaGlobeAmericas,
  FaMoneyBillWave,
} from "react-icons/fa";

export default function FaqSection() {
  const { language } = useLanguage();
  const data = useToolSuiteData();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  // Map FAQ categories to icons
  const faqIcons = [
    <FaQuestionCircle className="text-blue-500" key="general" />,
    <FaCreditCard className="text-green-500" key="payment" />,
    <FaUserShield className="text-purple-500" key="security" />,
    <FaToolbox className="text-orange-500" key="tools" />,
    <FaGlobeAmericas className="text-teal-500" key="region" />,
    <FaMoneyBillWave className="text-red-500" key="billing" />,
  ];

  return (
    <section
      id="faq"
      className="py-20 bg-gradient-to-b from-blue-50 to-white relative"
    >
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-20 bg-blue-50 transform -skew-y-2 -z-10"></div>
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent -z-10"></div>

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block bg-blue-50 px-6 py-2 rounded-full mb-6 border-b-4 border-blue-300">
              <span className="text-blue-100 font-bold uppercase tracking-wider text-sm">
                {language === "en" ? "FAQ" : "الأسئلة الشائعة"}
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {language === "en"
                ? "Frequently Asked Questions"
                : "الأسئلة المتداولة"}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === "en"
                ? "Everything you need to know about ToolSuite and how it works"
                : "كل ما تحتاج لمعرفته حول ToolSuite وكيف تعمل"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">
            {data.faq.questions.map((faq, index) => (
              <div
                key={faq.id}
                className={`bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg border border-gray-100 transition-all duration-300 ${
                  activeIndex === index ? "ring-2 ring-blue-500 shadow-lg" : ""
                }`}
              >
                <button
                  className="w-full flex items-start gap-3 p-5 text-left focus:outline-none"
                  onClick={() => toggleAccordion(index)}
                >
                  <div className="bg-green-100 p-2 rounded-full text-emerald-600 mt-1">
                    {faqIcons[index % faqIcons.length]}
                  </div>
                  <div className="flex-grow">
                    <span className="font-bold text-gray-900 text-lg block">
                      {faq.question}
                    </span>
                    <div
                      className={`transition-all duration-300 overflow-hidden ${
                        activeIndex === index ? "mt-3 max-h-96" : "max-h-0"
                      }`}
                    >
                      <div
                        className={`text-gray-600 pt-1 border-t border-gray-100 ${
                          activeIndex === index ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                  <div className="ml-2 flex-shrink-0 self-start">
                    <div
                      className={`h-6 w-6 rounded-full flex items-center justify-center border ${
                        activeIndex === index
                          ? "bg-blue-500 border-blue-500 text-white"
                          : "bg-gray-100 border-gray-200 text-gray-500"
                      }`}
                    >
                      <span className="text-xs font-bold">
                        {activeIndex === index ? "−" : "+"}
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
