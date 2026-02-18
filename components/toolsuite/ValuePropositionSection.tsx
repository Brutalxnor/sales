"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToolSuiteData } from "@/data/toolSuiteData";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaArrowRight,
  FaShieldAlt,
  FaMoneyBillWave,
  FaClock,
  FaCog,
  FaKey,
} from "react-icons/fa";

export default function ValuePropositionSection() {
  const { language } = useLanguage();
  const data = useToolSuiteData();

  // Define comparison items with icons
  const traditionalWay = [
    {
      id: 1,
      text:
        language === "en"
          ? "Pay for each tool separately"
          : "ادفع لكل أداة على حدة",
      icon: <FaMoneyBillWave className="text-red-400" />,
    },
    {
      id: 2,
      text:
        language === "en"
          ? "Manage dozens of subscriptions"
          : "إدارة عشرات الاشتراكات",
      icon: <FaCog className="text-red-400" />,
    },
    {
      id: 3,
      text:
        language === "en"
          ? "High costs ($5,237+ monthly)"
          : "تكاليف مرتفعة (5,237$+ دولار شهريًا)",
      icon: <FaMoneyBillWave className="text-red-400" />,
    },
    {
      id: 4,
      text:
        language === "en"
          ? "Geographic subscription restrictions"
          : "قيود جغرافية على الاشتراكات",
      icon: <FaClock className="text-red-400" />,
    },
  ];

  const toolSuiteWay = [
    {
      id: 1,
      text:
        language === "en"
          ? "One subscription covers everything"
          : "اشتراك واحد يغطي كل شيء",
      icon: <FaShieldAlt className="text-green-600" />,
    },
    {
      id: 2,
      text:
        language === "en"
          ? "Single login for all tools"
          : "تسجيل دخول واحد لجميع الأدوات",
      icon: <FaKey className="text-green-600" />,
    },
    {
      id: 3,
      text: language === "en" ? "Save 99% on costs" : "وفر 99% من التكاليف",
      icon: <FaMoneyBillWave className="text-green-600" />,
    },
    {
      id: 4,
      text:
        language === "en"
          ? "New tools added monthly"
          : "أدوات جديدة تضاف كل شهر",
      icon: <FaClock className="text-green-600" />,
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-blue-50 px-6 py-2 rounded-full mb-6 border-b-4 border-blue-200">
              <span className="text-blue-100 font-bold uppercase tracking-wider text-sm">
                {language === "en"
                  ? "The Value Proposition"
                  : "القيمة المقترحة"}
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {language === "en" ? (
                <>
                  Transform Your Workflow With{" "}
                  <span className="text-blue-600">Premium Tools</span> At A
                  Fraction Of The Cost
                </>
              ) : (
                <>
                  قم بتحويل سير عملك باستخدام{" "}
                  <span className="text-blue-600">أدوات متميزة</span> بجزء بسيط
                  من التكلفة
                </>
              )}
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              {data.valueProposition.subtitle}
            </p>
          </div>

          {/* New visual comparison with graphics */}
          <div className="relative mb-16">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white rounded-full z-10 flex items-center justify-center shadow-xl border-4 border-gray-100">
              <FaArrowRight className="text-3xl text-blue-600" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16">
              {/* Traditional Way */}
              <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl shadow-lg overflow-hidden border border-red-100 transform transition-all duration-300 hover:shadow-xl">
                <div className="bg-red-600 text-white p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold">
                      {language === "en"
                        ? "The Traditional Way"
                        : "الطريقة التقليدية"}
                    </h3>
                    <div className="bg-white rounded-full p-2 text-red-600">
                      <FaTimesCircle className="text-xl" />
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  {/* <div className="bg-white/50 rounded-xl p-5 mb-6">
                    <Image
                      src="/images/traditional-way.png"
                      alt="Traditional Way"
                      width={400}
                      height={200}
                      className="rounded-lg mx-auto"
                    />
                  </div> */}

                  <ul className="space-y-4">
                    {traditionalWay.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center gap-3 bg-white/70 p-3 rounded-lg shadow-sm"
                      >
                        <div className="bg-red-100 p-2 rounded-full">
                          {item.icon}
                        </div>
                        <span className="text-gray-800">{item.text}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 bg-red-100 rounded-lg p-4 text-center">
                    <span className="font-bold text-xl text-red-700">
                      {language === "en"
                        ? "$5,237+ Monthly Cost"
                        : "تكلفة شهرية تزيد عن 5,237 دولار"}
                    </span>
                  </div>
                </div>
              </div>

              {/* ToolSuite Way */}
              <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl shadow-lg overflow-hidden border border-green-100 transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="bg-gradient-to-r from-blue-600 to-blue-500 text-white p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold">
                      {language === "en"
                        ? "The ToolSuite Way"
                        : "طريقة ToolSuite"}
                    </h3>
                    <div className="bg-white rounded-full p-2 text-green-600">
                      <FaCheckCircle className="text-xl" />
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  {/* <div className="bg-white/50 rounded-xl p-5 mb-6">
                    <Image
                      src="/images/toolsuite-way.png"
                      alt="ToolSuite Way"
                      width={400}
                      height={200}
                      className="rounded-lg mx-auto"
                    />
                  </div> */}

                  <ul className="space-y-4">
                    {toolSuiteWay.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center gap-3 bg-white/70 p-3 rounded-lg shadow-sm"
                      >
                        <div className="bg-green-100 p-2 rounded-full">
                          {item.icon}
                        </div>
                        <span className="text-gray-800">{item.text}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 bg-gradient-to-r from-green-100 to-blue-100 rounded-lg p-4 text-center border-2 border-green-200">
                    <span className="font-bold text-xl text-blue-700">
                      {language === "en"
                        ? "Only $29.95 Monthly"
                        : "29.95 دولار شهريًا فقط"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced savings callout */}
          <div className="text-center">
            <div className="inline-block bg-gradient-to-r from-green-100 via-green-50 to-blue-100 rounded-xl p-1">
              <div className="bg-white rounded-lg px-8 py-5 shadow-inner">
                <div className="text-3xl font-extrabold mb-2 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                  {language === "en"
                    ? "Save 99% on Essential Business Tools"
                    : "وفر 99٪ على أدوات الأعمال الأساسية"}
                </div>
                <p className="text-gray-700">
                  {language === "en"
                    ? "Access $5,237+ worth of premium tools for just $29.95 per month"
                    : "احصل على أدوات متميزة بقيمة 5,237 دولار مقابل 29.95 دولار شهريًا فقط"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
