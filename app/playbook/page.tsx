"use client";
// PlaybookLandingPage.tsx - High-Converting Landing Page for Prime Softworks
import React, { useState, useEffect } from "react";
import Head from "next/head";
import {
  FaRocket,
  FaChartLine,
  FaCog,
  FaClock,
  FaCode,
  FaMoneyBillWave,
} from "react-icons/fa";
import { BsTagFill, BsLightbulbFill } from "react-icons/bs";
import Image from "next/image";
import TestimonialCarousel from "@/components/TestimonialCarousel";

// Type definitions
interface FAQItem {
  question: string;
  answer: string;
}

interface Module {
  number: number;
  title: string;
  description: string;
  isAvailable: boolean;
}

interface Benefit {
  icon: string;
  title: string;
  description: string;
}

interface Problem {
  icon: string;
  title: string;
  description: string;
}

const PlaybookLandingPage: React.FC = () => {
  // State for FAQ accordion functionality
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Handle CTA button clicks
  const handleCTAClick = (location: string): void => {
    console.log(`CTA clicked from ${location}`);
    // Future implementation: Redirect to checkout or payment page
  };

  // Implement smooth scrolling
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" &&
        target.getAttribute("href")?.startsWith("#")
      ) {
        e.preventDefault();
        const targetId = target.getAttribute("href")?.substring(1);
        const targetElement = document.getElementById(targetId || "");

        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: "smooth",
          });
        }
      }
    };

    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, []);

  // Content data
  const problems = [
    {
      icon: <FaCode className="text-4xl text-red-500" />,
      title: "Technical Barriers",
      description:
        "Traditional software development requires years of coding expertise and technical knowledge.",
    },
    {
      icon: <FaMoneyBillWave className="text-4xl text-red-500" />,
      title: "High Development Costs",
      description:
        "Hiring developers or agencies typically costs tens of thousands of dollars before seeing any return.",
    },
    {
      icon: <FaClock className="text-4xl text-red-500" />,
      title: "Time-Consuming Process",
      description:
        "From concept to launch, traditional software development can take months or even years.",
    },
    {
      icon: <FaCog className="text-4xl text-red-500" />,
      title: "Difficult to Iterate",
      description:
        "Making changes or pivoting based on market feedback is slow and expensive in traditional development.",
    },
  ];

  const benefits = [
    {
      icon: <BsTagFill className="text-4xl text-green-500" />,
      title: "Code-Enabled AI Development",
      description:
        "Learn to build sophisticated AI software by leveraging code effectively, even if you're not a traditional software engineer.",
    },
    {
      icon: <BsLightbulbFill className="text-4xl text-green-500" />,
      title: "Profitable Business Models",
      description:
        "Discover proven frameworks for monetizing AI tools with high margins and recurring revenue.",
    },
    {
      icon: <FaRocket className="text-4xl text-green-500" />,
      title: "Rapid Development System",
      description:
        "Go from concept to working product in days instead of months using my streamlined process.",
    },
    {
      icon: <FaChartLine className="text-4xl text-green-500" />,
      title: "User Acquisition Strategies",
      description:
        "Learn effective tactics to attract paying users without a massive advertising budget.",
    },
    {
      icon: <FaCog className="text-4xl text-green-500" />,
      title: "Automation Framework",
      description:
        "Follow the exact system I used to scale beyond six figures while automating operations.",
    },
  ];

  const modules: Module[] = [
    {
      number: 1,
      title: "Foundation & Opportunity Identification",
      description:
        "How to spot lucrative AI software opportunities and validate them before building anything.",
      isAvailable: true,
    },
    {
      number: 2,
      title: "Rapid AI Software Development",
      description:
        "Step-by-step process for building AI tools without coding using no-code platforms.",
      isAvailable: false,
    },
    {
      number: 3,
      title: "Launch & User Acquisition",
      description:
        "Strategies for launching your software and attracting your first paying customers.",
      isAvailable: false,
    },
    {
      number: 4,
      title: "Monetization & Business Models",
      description:
        "Proven pricing strategies and business models to maximize revenue from your AI software.",
      isAvailable: false,
    },
    {
      number: 5,
      title: "Scaling & Automation",
      description:
        "Systems for growing your software company while minimizing time spent running it.",
      isAvailable: false,
    },
  ];

  const faqs: FAQItem[] = [
    {
      question: "Do I need coding experience to use this playbook?",
      answer:
        "Not at all! This playbook is specifically designed for non-technical entrepreneurs. All the methods and tools I recommend require zero coding knowledge.",
    },
    {
      question: "When will all modules be available?",
      answer:
        "Module 1 is available immediately after purchase. The remaining modules will be released weekly over the next month, giving you time to implement each step properly.",
    },
    {
      question: "Is this focused on a specific type of AI software?",
      answer:
        "The playbook covers strategies applicable to various AI software categories including chatbots, automation tools, content generation, and more. The principles work across different niches.",
    },
    {
      question: "What if I already have a software idea?",
      answer:
        "Perfect! The playbook will help you validate, refine, and execute your existing idea more efficiently. You'll learn how to avoid common pitfalls and go to market faster.",
    },
    {
      question: "Is there support if I have questions?",
      answer:
        "Yes, all playbook buyers get access to a private community where you can ask questions and get feedback on your implementation. I also do monthly Q&A calls for members.",
    },
  ];

  return (
    <>
      <Head>
        <title>AI Software Playbook | Prime Softworks</title>
        <meta
          name="description"
          content="Learn how to build a profitable AI software company without being a software engineer with our comprehensive playbook."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="keywords"
          content="AI software development, no-code AI, software business, AI tools"
        />
        <meta
          property="og:title"
          content="AI Software Playbook | Prime Softworks"
        />
        <meta
          property="og:description"
          content="Build a profitable AI software company without coding skills."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://primesoftworks.com/playbook" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="font-sans text-gray-800">
        {/* Header Section */}
        {/* <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100 transition-all duration-300">
          <div className="container mx-auto px-4 py-3 flex justify-between items-center">
            <div className="flex items-center">
              <div className="font-bold text-xl text-purple flex items-center">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center mr-2 shadow-sm overflow-hidden">
                  <Image
                    src="/Prime Softworks Playbook.jpg"
                    alt="Prime Softworks Playbook Logo"
                    width={32}
                    height={32}
                    className="object-cover rounded-lg"
                  />
                </div>
                Prime Softworks
              </div>
            </div>

            <nav className="hidden md:flex space-x-1">
              {["Benefits", "Modules", "About", "FAQ"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="relative px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors duration-200 rounded-md group"
                >
                  {item}
                  <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-500 group-hover:w-1/2 transition-all duration-300 -translate-x-1/2"></span>
                </a>
              ))}
            </nav>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => handleCTAClick("header")}
                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-2.5 px-5 rounded-lg shadow-sm hover:shadow transition-all duration-300 flex items-center"
              >
                <span>Get The Playbook</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 ml-1.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </button>
              <button className="p-2 rounded-md text-gray-600 hover:text-blue-500 md:hidden">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </header> */}

        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur shadow-md">
          <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Logo & Brand */}
            <div className="flex items-center gap-4 w-full md:w-auto justify-center md:justify-start">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden shadow-lg bg-gradient-to-tr from-yellow-600 to-red-500">
                <Image
                  src="/Prime Softworks Playbook.jpg"
                  alt="Prime Softworks Playbook Logo"
                  width={56}
                  height={56}
                  className="object-cover rounded-xl"
                  priority
                />
              </div>
              <span className="text-xl md:text-2xl font-extrabold bg-gradient-to-r from-blue-800 via-blue-700 to-blue-500 bg-clip-text text-transparent tracking-tight drop-shadow-lg uppercase select-none">
                Prime <span className="text-purple  ">Softworks</span>
              </span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex gap-6 flex-1 justify-center">
              <a
                href="#benefits"
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 px-2 py-1 rounded-md hover:bg-blue-50"
              >
                Benefits
              </a>
              <a
                href="#modules"
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 px-2 py-1 rounded-md hover:bg-blue-50"
              >
                Modules
              </a>
              <a
                href="#about"
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 px-2 py-1 rounded-md hover:bg-blue-50"
              >
                About
              </a>
              <a
                href="#faq"
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 px-2 py-1 rounded-md hover:bg-blue-50"
              >
                FAQ
              </a>
            </nav>

            {/* CTA Buttons */}
            <div className="flex gap-3 w-full md:w-auto justify-center">
              <button
                onClick={() => handleCTAClick("free")}
                className="bg-white border border-blue-200 text-blue-700 font-semibold py-2 px-5 rounded-md shadow hover:bg-blue-50 transition-all duration-200"
              >
                Start For Free
              </button>
              <button
                onClick={() => handleCTAClick("vip")}
                className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-bold py-2 px-6 rounded-md shadow-lg transition-all duration-200 border-b-4 border-blue-800"
              >
                Get VIP Access
              </button>
            </div>
          </div>
          {/* Mobile nav */}
          <nav className="flex md:hidden justify-center gap-4 mt-2 pb-1">
            <a
              href="#benefits"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 px-2 py-1 rounded-md hover:bg-blue-50"
            >
              Benefits
            </a>
            <a
              href="#modules"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 px-2 py-1 rounded-md hover:bg-blue-50"
            >
              Modules
            </a>
            <a
              href="#about"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 px-2 py-1 rounded-md hover:bg-blue-50"
            >
              About
            </a>
            <a
              href="#faq"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 px-2 py-1 rounded-md hover:bg-blue-50"
            >
              FAQ
            </a>
          </nav>
        </header>

        {/* Dramatically Enhanced Hero Section */}
        <section
          id="hero"
          className="py-16 md:py-24 bg-gradient-to-b from-white to-blue-50"
        >
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-block bg-blue-50 px-6 py-2 rounded-full mb-6 border-b-4 border-blue-500">
                <span className="text-blue-800 font-bold">
                  Premium AI Playbook
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                How I Built a{" "}
                <span className="text-blue-600">
                  Profitable AI Software Company
                </span>{" "}
                Without Being a Software Engineer
              </h1>

              <p className="text-xl md:text-2xl text-gray-700 mb-10">
                A step-by-step playbook showing you exactly how to build,
                launch, and scale AI software products by using code efficiently
                without needing to be a technical expert.
              </p>

              {/* Video Container */}
              <div className="w-full max-w-3xl mx-auto mb-10 rounded-lg overflow-hidden shadow-xl">
                <div className="aspect-video bg-gray-100">
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/placeholder"
                    title="AI Software Playbook"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Enhanced CTA button - smaller with no animations */}
              <div className="mb-8">
                <div className="relative max-w-xs mx-auto">
                  {/* Badge */}
                  <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow-md">
                    40% OFF
                  </div>

                  {/* Button with integrated price, smaller and no animation */}
                  <button
                    onClick={() => handleCTAClick("primary")}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-md border-b-4 border-blue-800 hover:from-blue-700 hover:to-blue-800 transition-colors duration-300 flex items-center justify-center gap-3"
                  >
                    <div className="text-left">
                      <span className="block text-xs font-normal text-yellow-200">
                        Only
                      </span>
                      <div className="flex items-center">
                        <span className="text-xs line-through opacity-75 mr-1">
                          $497
                        </span>
                        <span className="text-xl font-extrabold">$197</span>
                      </div>
                    </div>
                    <span className="text-base">Get The Playbook</span>
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </button>
                </div>
                <p className="mt-3 text-amber-600 font-medium text-sm text-center flex items-center justify-center gap-1">
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Limited time offer - Price increases soon
                </p>
              </div>

              {/* Centered email capture form with social proof */}
              <div className="mt-12 max-w-xl mx-auto text-center">
                {/* Simple email capture form */}
                <form
                  className="flex items-center gap-2 justify-center mb-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    console.log("Free guide requested");
                  }}
                >
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="flex-grow max-w-xs px-4 py-3 rounded-full border border-gray-200 focus:outline-none focus:border-gray-300"
                    required
                  />
                  <button
                    type="submit"
                    className="bg-gray-900 hover:bg-black text-white font-medium py-3 px-6 rounded-full transition-colors duration-300"
                  >
                    Subscribe
                  </button>
                </form>

                {/* Social proof section with centered alignment */}
                <div className="flex items-center justify-center gap-2">
                  <div className="flex -space-x-2">
                    <div className="relative w-8 h-8 rounded-full border border-white overflow-hidden">
                      <Image
                        src="/avatars/avatar7.jpg"
                        alt="User avatar"
                        layout="fill"
                        objectFit="cover"
                        quality={85}
                      />
                    </div>
                    <div className="relative w-8 h-8 rounded-full border border-white overflow-hidden">
                      <Image
                        src="/avatars/avatar8.jpg"
                        alt="User avatar"
                        layout="fill"
                        objectFit="cover"
                        quality={85}
                      />
                    </div>
                    <div className="relative w-8 h-8 rounded-full border border-white overflow-hidden">
                      <Image
                        src="/avatars/avatar9.jpg"
                        alt="User avatar"
                        layout="fill"
                        objectFit="cover"
                        quality={85}
                      />
                    </div>
                    <div className="relative w-8 h-8 rounded-full border border-white overflow-hidden">
                      <Image
                        src="/avatars/avatar10.jpg"
                        alt="User avatar"
                        layout="fill"
                        objectFit="cover"
                        quality={85}
                      />
                    </div>
                    <div className="relative w-8 h-8 rounded-full border border-white overflow-hidden">
                      <Image
                        src="/avatars/avatar11.jpg"
                        alt="User avatar"
                        layout="fill"
                        objectFit="cover"
                        quality={85}
                      />
                    </div>
                  </div>
                  <div className="flex text-amber-400 ml-1">
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span className="ml-1 text-sm text-gray-600">5.0</span>
                  </div>
                  <span className="text-sm text-gray-600">
                    Join 200+ others
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="problem" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <div className="inline-block bg-red-50 text-red-600 px-4 py-1 rounded-full mb-2 font-medium text-sm">
                  THE CHALLENGE
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  Building Software Without Coding Skills Is{" "}
                  <span className="text-red-600">Hard...</span> Until Now
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {problems.map((problem, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
                  >
                    <div className="mb-4">{problem.icon}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {problem.title}
                    </h3>
                    <p className="text-gray-700">{problem.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section with React Icons */}
        <section id="benefits" className="py-16 bg-blue-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <div className="inline-block bg-green-50 text-green-600 px-4 py-1 rounded-full mb-2 font-medium text-sm">
                  THE SOLUTION
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  What You&rsquo;ll{" "}
                  <span className="text-green-600">Learn</span> In The Playbook
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <div className="mb-4">{benefit.icon}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-700">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Enhanced Modules Journey UI */}
        {/* Enhanced Modules Section - Clean & Modern */}
        {/* Enhanced Modules Section - Refined & Modern */}
        <section
          id="modules"
          className="py-20 bg-gradient-to-b from-white to-blue-50"
        >
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <div className="inline-block bg-blue-50 px-6 py-2 rounded-full mb-6 border-b-4 border-blue-500">
                  <span className="text-blue-800 font-bold">
                    COMPLETE CURRICULUM
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  Your 5-Module Journey To{" "}
                  <span className="text-blue-600">AI Software Success</span>
                </h2>
              </div>

              {/* Enhanced modules list */}
              <div className="relative">
                {/* Vertical connecting line */}
                <div className="absolute left-[31px] top-10 bottom-10 w-1 bg-blue-200 rounded-full hidden md:block"></div>

                <div className="space-y-8">
                  {modules.map((module, index) => (
                    <div key={index} className="relative">
                      <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-100 transform hover:-translate-y-1">
                        <div className="flex flex-col md:flex-row p-6">
                          {/* Module number - removed checkmark */}
                          <div className="mr-6 mb-4 md:mb-0 flex-shrink-0 flex items-start">
                            <div className="h-16 w-16 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center shadow-md text-2xl relative z-10">
                              <span>{module.number}</span>
                            </div>
                          </div>

                          {/* Module content - improved */}
                          {/* Module content - with unique features per module */}
                          <div className="flex-1">
                            <div className="flex flex-wrap justify-between items-center mb-3">
                              <h3 className="text-xl font-bold text-gray-900 mb-1 md:mb-0">
                                {module.title}
                              </h3>
                              <span className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full font-medium">
                                Available Now
                              </span>
                            </div>
                            <p className="text-gray-600 mb-4">
                              {module.description}
                            </p>

                            {/* Dynamically rendered features based on module number */}
                            <div className="mt-4">
                              {module.number === 1 && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                  <div className="flex items-center bg-blue-50 p-2 rounded-3xl">
                                    <span className="text-blue-600 mr-2">
                                      ✓
                                    </span>
                                    <span className="text-gray-700">
                                      Market research templates
                                    </span>
                                  </div>
                                  <div className="flex items-center bg-blue-50 p-2 rounded-3xl">
                                    <span className="text-blue-600 mr-2">
                                      ✓
                                    </span>
                                    <span className="text-gray-700">
                                      Opportunity validation
                                    </span>
                                  </div>
                                  <div className="flex items-center bg-blue-50 p-2 rounded-3xl">
                                    <span className="text-blue-600 mr-2">
                                      ✓
                                    </span>
                                    <span className="text-gray-700">
                                      Niche selection guide
                                    </span>
                                  </div>
                                </div>
                              )}

                              {module.number === 2 && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                  <div className="flex items-center bg-green-50 p-2 rounded-3xl">
                                    <span className="text-green-600 mr-2">
                                      ✓
                                    </span>
                                    <span className="text-gray-700">
                                      No-code tool comparisons
                                    </span>
                                  </div>
                                  <div className="flex items-center bg-green-50 p-2 rounded-3xl">
                                    <span className="text-green-600 mr-2">
                                      ✓
                                    </span>
                                    <span className="text-gray-700">
                                      AI integration tutorials
                                    </span>
                                  </div>
                                  <div className="flex items-center bg-green-50 p-2 rounded-3xl">
                                    <span className="text-green-600 mr-2">
                                      ✓
                                    </span>
                                    <span className="text-gray-700">
                                      Setup walkthrough
                                    </span>
                                  </div>
                                </div>
                              )}

                              {module.number === 3 && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                  <div className="flex items-center bg-blue-50 p-2 rounded-3xl">
                                    <span className="text-purple-600 mr-2">
                                      ✓
                                    </span>
                                    <span className="text-gray-700">
                                      Launch roadmap
                                    </span>
                                  </div>
                                  <div className="flex items-center bg-blue-50 p-2 rounded-3xl">
                                    <span className="text-purple-600 mr-2">
                                      ✓
                                    </span>
                                    <span className="text-gray-700">
                                      Customer acquisition
                                    </span>
                                  </div>
                                  <div className="flex items-center bg-blue-50 p-2 rounded-3xl">
                                    <span className="text-purple-600 mr-2">
                                      ✓
                                    </span>
                                    <span className="text-gray-700">
                                      Marketing templates
                                    </span>
                                  </div>
                                </div>
                              )}

                              {module.number === 4 && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                  <div className="flex items-center bg-amber-50 p-2 rounded-3xl">
                                    <span className="text-amber-600 mr-2">
                                      ✓
                                    </span>
                                    <span className="text-gray-700">
                                      SaaS pricing models
                                    </span>
                                  </div>
                                  <div className="flex items-center bg-amber-50 p-2 rounded-3xl">
                                    <span className="text-amber-600 mr-2">
                                      ✓
                                    </span>
                                    <span className="text-gray-700">
                                      Revenue optimization
                                    </span>
                                  </div>
                                  <div className="flex items-center bg-amber-50 p-2 rounded-3xl">
                                    <span className="text-amber-600 mr-2">
                                      ✓
                                    </span>
                                    <span className="text-gray-700">
                                      Subscription strategies
                                    </span>
                                  </div>
                                </div>
                              )}

                              {module.number === 5 && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                  <div className="flex items-center bg-indigo-50 p-2 rounded-3xl">
                                    <span className="text-indigo-600 mr-2">
                                      ✓
                                    </span>
                                    <span className="text-gray-700">
                                      Automation workflows
                                    </span>
                                  </div>
                                  <div className="flex items-center bg-indigo-50 p-2 rounded-3xl">
                                    <span className="text-indigo-600 mr-2">
                                      ✓
                                    </span>
                                    <span className="text-gray-700">
                                      Scaling strategies
                                    </span>
                                  </div>
                                  <div className="flex items-center bg-indigo-50 p-2 rounded-3xl">
                                    <span className="text-indigo-600 mr-2">
                                      ✓
                                    </span>
                                    <span className="text-gray-700">
                                      Team building
                                    </span>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bonus content teaser - improved contrast */}
              <div className="mt-12 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-xl shadow-lg">
                <div className="flex flex-col md:flex-row items-center">
                  <div className="md:w-1/5 mb-4 md:mb-0 text-center">
                    <div className="inline-block p-3 bg-white/30 rounded-full">
                      <span className="text-4xl">🎁</span>
                    </div>
                  </div>
                  <div className="md:w-4/5">
                    <h3 className="text-xl font-bold mb-2">
                      BONUS: Community & Support
                    </h3>
                    <p className="text-white mb-4">
                      Join our private community of AI software founders where
                      you can ask questions, share progress, and get direct
                      feedback from successful entrepreneurs.
                    </p>
                    <div className="inline-block bg-white/20 px-3 py-1 rounded-md text-white font-medium">
                      Included with your purchase at no extra cost
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Enhanced About Section with updated text */}
        <section
          id="about"
          className="py-16 bg-gradient-to-br from-blue-50 to-white"
        >
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <div className="inline-block bg-blue-50 px-6 py-2 rounded-full mb-6 border-b-4 border-blue-500">
                  <span className="text-blue-800 font-bold">
                    MEET THE CREATOR
                  </span>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 transform hover:shadow-xl transition-all duration-300">
                <div className="flex flex-col md:flex-row">
                  {/* Enhanced image column */}
                  <div className="md:w-2/5 relative">
                    <div className="h-72 md:h-full relative">
                      <Image
                        src="/pfp.jpg" // Replace with your actual image path
                        layout="fill"
                        objectFit="cover"
                        alt="Founder of Prime Softworks"
                        priority
                        className="hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/10 to-blue-900/30"></div>
                    </div>

                    {/* Enhanced stats overlay */}
                    <div className="absolute bottom-4 left-4 right-4 flex justify-around">
                      <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-lg shadow-md">
                        <div className="text-blue-600 font-bold text-xl">
                          12+
                        </div>
                        <div className="text-xs text-gray-600 font-medium">
                          AI Products
                        </div>
                      </div>
                      <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-lg shadow-md">
                        <div className="text-blue-600 font-bold text-xl">
                          100%
                        </div>
                        <div className="text-xs text-gray-600 font-medium">
                          Automated
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Updated content column with better text */}
                  <div className="md:w-3/5 p-6 md:p-10">
                    <h2 className="text-2xl md:text-3xl font-bold mb-5">
                      From{" "}
                      <span className="text-blue-600">Corporate Employee</span>{" "}
                      to{" "}
                      <span className="text-blue-600">AI Software Founder</span>
                    </h2>

                    <div className="space-y-4 text-gray-700">
                      <p className="leading-relaxed">
                        I&rsquo;ve built a portfolio of profitable AI software
                        products by leveraging code and modern tools-without
                        needing to become a software engineer.
                      </p>

                      <div className="my-5 bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
                        <p className="italic text-gray-700">
                          &ldquo;Three years ago, I had an AI software idea but
                          minimal technical skills. Instead of spending $50,000
                          on developers, I discovered how to build it myself
                          using the right tools and frameworks.&ldquo;
                        </p>
                      </div>

                      <p className="leading-relaxed">
                        The exact system in this playbook shows you how to build
                        sophisticated AI products by working smarter, not by
                        becoming a technical expert. You&rsquo;ll use code
                        efficiently without needing years of programming
                        experience.
                      </p>

                      <div className="flex items-center gap-3 pt-3">
                        <div className="bg-blue-100 p-2 rounded-full text-blue-600">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <span className="font-medium">
                          Now I help others build AI software businesses by
                          leveraging code effectively
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <TestimonialCarousel />

        {/* Enhanced FAQ Section */}
        <section
          id="faq"
          className="py-16 bg-gradient-to-t from-gray-50 to-white"
        >
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <div className="inline-block bg-blue-50 px-6 py-2 rounded-full mb-4 border-b-4 border-blue-500">
                  <span className="text-blue-800 font-bold">FAQ</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  Common Questions About The Playbook
                </h2>
              </div>

              <div className="space-y-5">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className={`border border-gray-200 rounded-xl shadow-sm overflow-hidden transition-all duration-300 ${
                      activeIndex === index ? "shadow-md" : "hover:shadow"
                    }`}
                  >
                    <button
                      className="w-full text-left p-5 focus:outline-none flex justify-between items-center bg-white"
                      onClick={() =>
                        setActiveIndex(activeIndex === index ? null : index)
                      }
                      aria-expanded={activeIndex === index}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                            activeIndex === index
                              ? "bg-blue-500 text-white"
                              : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                        </div>
                        <span className="text-lg font-medium text-gray-900">
                          {faq.question}
                        </span>
                      </div>
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${
                          activeIndex === index
                            ? "bg-blue-100 text-blue-500"
                            : "bg-gray-100 text-gray-400"
                        }`}
                      >
                        <svg
                          className={`w-4 h-4 transform transition-transform duration-300 ${
                            activeIndex === index ? "rotate-180" : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                    </button>
                    <div
                      className={`transition-all duration-300 ease-in-out bg-white ${
                        activeIndex === index
                          ? "max-h-96 opacity-100"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="p-5 pt-0 text-gray-700 border-t border-gray-100">
                        <div className="bg-gray-50 p-4 rounded-lg leading-relaxed">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Enhanced Final CTA Section */}
        <section
          id="final-cta"
          className="py-16 bg-gradient-to-br from-blue-600 to-blue-800 text-white relative overflow-hidden"
        >
          {/* Background decoration */}
          <div className="hidden md:block absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="hidden md:block absolute bottom-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full transform -translate-x-1/3 translate-y-1/3"></div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                Start Building Your AI Software Business Today
              </h2>
              <p className="text-xl mb-10 text-black">
                Join hundreds of entrepreneurs who&rsquo;ve successfully
                launched AI software products by working smarter, not harder.
              </p>

              {/* Price display */}
              <div className="relative inline-block mb-8 bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="absolute -top-3 -right-3 bg-yellow-500 text-yellow-900 text-xs font-extrabold px-3 py-1 rounded-full transform rotate-3 shadow-lg">
                  LIMITED TIME
                </div>
                <div className="text-center">
                  <p className="text-blue-200 mb-1">Regular Price:</p>
                  <div className="flex items-center justify-center gap-3 mb-3">
                    <span className="text-2xl line-through opacity-70">
                      $497
                    </span>
                    <span className="text-4xl font-extrabold text-white">
                      $197
                    </span>
                    <span className="bg-yellow-400 text-yellow-800 text-xs font-bold px-2 py-1 rounded-md">
                      SAVE 40%
                    </span>
                  </div>

                  <button
                    onClick={() => handleCTAClick("final")}
                    className="bg-white text-blue-700 text-xl font-bold py-4 px-10 rounded-lg shadow-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 border-b-4 border-gray-200 w-full md:w-auto"
                  >
                    Get Instant Access
                  </button>

                  <p className="mt-4 flex items-center justify-center gap-1 text-sm text-black">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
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
                    15-day money back guarantee if you&rsquo;re not completely
                    satisfied
                  </p>
                </div>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap justify-center gap-6 max-w-xl mx-auto">
                <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                  <span>Secure Checkout</span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 mr-2"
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
                  <span>Instant Access</span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span>Weekly Updates</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-8">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <p className="mb-2">
                © {new Date().getFullYear()} Prime Softworks. All rights
                reserved.
              </p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
};

export default PlaybookLandingPage;
