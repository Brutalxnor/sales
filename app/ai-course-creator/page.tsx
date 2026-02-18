"use client";
import { useState, useEffect } from "react";
import Head from "next/head";
import Image from "next/image";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaChalkboardTeacher,
  FaTools,
  FaSearch,
  FaRocket,
  FaLightbulb,
  FaUserGraduate,
  FaCog,
  FaVideo,
  FaFileAlt,
  FaComments,
  FaUsers,
  FaCreditCard,
} from "react-icons/fa";
import TestimonialCarousel from "@/components/TestimonialCarousel";

export default function Home() {
  // State for FAQ accordion functionality
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Handle CTA button clicks
  const handleCTAClick = (type: string): void => {
    console.log(`CTA clicked: ${type}`);

    // In a real implementation, redirect to the appropriate URL
    if (type === "free") {
      window.open("https://whop.com/ai-course-creator", "_blank");
    } else if (type === "vip") {
      window.open("https://whop.com/ai-course-creator-vip", "_blank");
    }
  };

  // Smooth scrolling effect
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

  // FAQ data
  const faqs = [
    {
      question: "Do I need to be an expert to create courses?",
      answer:
        "Absolutely not! The AI Course Creator system is specifically designed for non-experts. Our tools and templates handle the heavy lifting while you bring your ideas and passion. Many of our most successful users started with zero course creation experience.",
    },
    {
      question: "How quickly can I launch my first course?",
      answer:
        "With our FREE tier, you can have a basic course framework ready in about a week. VIP members typically launch full, professional courses within 2-4 weeks using our advanced tools and direct support.",
    },
    {
      question: "What's the difference between FREE and VIP?",
      answer:
        "The FREE tier gives you basic templates and guidance to get started. The VIP tier ($50/month) includes our complete launch system, weekly live office hours, advanced market research tools, and priority support in our private community.",
    },
    {
      question: "Do I need to invest in expensive software?",
      answer:
        "No! We've designed our system to work with affordable AI tools. VIP members get access to our 'Complete Tool Mastery' module, which shows you exactly which tools to use (most under $25/month total) and how to maximize their potential.",
    },
    {
      question: "How much can I potentially earn from my courses?",
      answer:
        "Results vary, but our average VIP member who follows the complete system launches courses that generate $2,000-$5,000 per month within 90 days. Some exceptional members have built 6-figure course businesses within their first year.",
    },
  ];

  // Problems data
  const problems = [
    {
      icon: <FaChalkboardTeacher className="text-4xl text-red-500" />,
      title: "Expertise Barrier",
      description:
        "Most course platforms require you to be an established expert or spend years mastering a skill before you can teach it.",
    },
    {
      icon: <FaTools className="text-4xl text-red-500" />,
      title: "Technical Complexity",
      description:
        "Creating professional courses typically requires video editing skills, complicated software, and expensive equipment.",
    },
    {
      icon: <FaSearch className="text-4xl text-red-500" />,
      title: "Market Uncertainty",
      description:
        "Finding profitable niches and topics that actually sell is a guessing game for most new course creators.",
    },
    {
      icon: <FaCog className="text-4xl text-red-500" />,
      title: "Time-Intensive Process",
      description:
        "Traditional course creation takes months of work, scripting, recording, and editing before you make a single sale.",
    },
  ];

  // Benefits data
  const benefits = [
    {
      icon: <FaRocket className="text-4xl text-green-500" />,
      title: "AI-Powered Creation",
      description:
        "Leverage cutting-edge AI tools to generate professional course content without being an expert or technical guru.",
    },
    {
      icon: <FaLightbulb className="text-4xl text-green-500" />,
      title: "Proven Profitable Niches",
      description:
        "Access market research and validation tools that identify course topics people actually want to buy.",
    },
    {
      icon: <FaUserGraduate className="text-4xl text-green-500" />,
      title: "Launch in Weeks, Not Months",
      description:
        "Follow our streamlined system to go from idea to selling your course in as little as 1-3 weeks.",
    },
    {
      icon: <FaUsers className="text-4xl text-green-500" />,
      title: "Built-In Audience Methods",
      description:
        "Learn exactly how to find and attract your ideal students, even if you have zero following right now.",
    },
    {
      icon: <FaCog className="text-4xl text-green-500" />,
      title: "Automation Framework",
      description:
        "Set up systems that deliver your course, handle support, and collect payments while you focus on scaling.",
    },
  ];

  // VIP features
  const vipFeatures = [
    {
      icon: <FaRocket />,
      title: "Complete Launch System",
      description: "Step-by-step course creation & launch blueprint",
    },
    {
      icon: <FaLightbulb />,
      title: "Profitable Niche Finder",
      description: "Advanced market research and validation tools",
    },
    {
      icon: <FaComments />,
      title: "Weekly Office Hours",
      description: "Get your specific questions answered live",
    },
    {
      icon: <FaTools />,
      title: "Complete Tool Mastery",
      description: "EXTREMELY-VALUABLE tools at a low cost!",
    },
    {
      icon: <FaUserGraduate />,
      title: "VIP Community",
      description: "Priority support, feedback & networking opportunities",
    },
    {
      icon: <FaCreditCard />,
      title: "Flexible Payment Options",
      description: "Pay securely with credit/debit card or split payments",
    },
  ];

  // Free features
  const freeFeatures = [
    {
      icon: <FaRocket />,
      title: "Quick Start Guide",
      description: "Basic steps to launch your first AI course",
    },
    {
      icon: <FaLightbulb />,
      title: "No Expertise Required",
      description: "Just bring ideas, we handle the rest!",
    },
    {
      icon: <FaFileAlt />,
      title: "Basic Templates",
      description: "Essential course structure frameworks",
    },
    {
      icon: <FaTools />,
      title: "Tool Overview",
      description: "Introduction to affordable AI course creation tools",
    },
    {
      icon: <FaChalkboardTeacher />,
      title: "Foundation Strategy",
      description: "Core principles of successful AI course creation",
    },
  ];

  // Modules for the system
  const modules = [
    {
      number: 1,
      title: "AI-Powered Course Topic Selection",
      description:
        "Discover high-demand, profitable course topics using our AI market research system, even if you're not an established expert.",
      features: [
        "Market gap analysis for course topics",
        "Profitability scoring system",
        "Audience validation framework",
      ],
    },
    {
      number: 2,
      title: "Content Generation & Organization",
      description:
        "Create comprehensive, engaging course content using AI tools to build professional modules, lessons, and resources.",
      features: [
        "Course outline generator",
        "AI lesson content builder",
        "Resource creation templates",
      ],
    },
    {
      number: 3,
      title: "Media Production Without Expertise",
      description:
        "Produce professional videos, graphics, and audio for your course using simple AI tools that require zero technical skills.",
      features: [
        "AI video creation system",
        "Professional graphics generation",
        "Audio enhancement tools",
      ],
    },
    {
      number: 4,
      title: "Launch & Sales System",
      description:
        "Follow our proven launch framework to attract your first students and generate consistent sales from day one.",
      features: [
        "Pre-launch strategy blueprint",
        "Sales page templates",
        "Promotion automation system",
      ],
    },
    {
      number: 5,
      title: "Scaling & Automation",
      description:
        "Scale your course business with systems that handle delivery, support, and growth while you focus on creating more courses.",
      features: [
        "Business automation framework",
        "Student support systems",
        "Course portfolio strategy",
      ],
    },
  ];

  return (
    <>
      <Head>
        <title>
          AI Course Creator | Launch Profitable Courses Without Expertise
        </title>
        <meta
          name="description"
          content="Create and sell profitable AI courses without being an expert or technical guru. Our proven system makes course creation easy and lucrative."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="keywords"
          content="AI course creator, online courses, course creation, AI tools"
        />
        <meta
          property="og:title"
          content="AI Course Creator | Launch Profitable Courses Without Expertise"
        />
        <meta
          property="og:description"
          content="Create AI courses that sell like crazy! No need to be an expert-just follow our proven system."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://whop.com/ai-course-creator" />
        <link rel="icon" href="/AICC_Favico.ico" />
      </Head>

      <main className="font-sans text-gray-800">
        {/* Header Section */}
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur shadow-md">
          <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Logo & Brand */}
            <div className="flex items-center gap-4 w-full md:w-auto justify-center md:justify-start">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden shadow-lg bg-gradient-to-tr from-yellow-600 to-red-500">
                <Image
                  src="/Logo_AICC.png"
                  alt="AI Course Creator Logo"
                  width={56}
                  height={56}
                  className="object-cover rounded-xl"
                  priority
                />
              </div>
              <span className="text-xl md:text-2xl font-extrabold bg-gradient-to-r from-blue-800 via-blue-700 to-blue-500 bg-clip-text text-transparent tracking-tight drop-shadow-lg uppercase select-none">
                AI <span className="text-red-400">Course</span> Creator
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
                href="#features"
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 px-2 py-1 rounded-md hover:bg-blue-50"
              >
                Features
              </a>
              <a
                href="#modules"
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 px-2 py-1 rounded-md hover:bg-blue-50"
              >
                Modules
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
              href="#features"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 px-2 py-1 rounded-md hover:bg-blue-50"
            >
              Features
            </a>
            <a
              href="#modules"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 px-2 py-1 rounded-md hover:bg-blue-50"
            >
              Modules
            </a>
            <a
              href="#faq"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 px-2 py-1 rounded-md hover:bg-blue-50"
            >
              FAQ
            </a>
          </nav>
        </header>

        {/* Hero Section */}
        <section
          id="hero"
          className="py-16 md:py-24 bg-gradient-to-b from-white to-blue-50"
        >
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-block bg-blue-50 px-6 py-2 rounded-full mb-6 border-b-4 border-blue-500">
                <span className="text-blue-800 font-bold">
                  LAUNCH AI COURSES THAT SELL
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                How To Create{" "}
                <span className="text-blue-600">Profitable AI Courses</span>{" "}
                Without Being An Expert
              </h1>

              <p className="text-xl md:text-2xl text-gray-700 mb-10">
                Create stunning, high-value courses using AI tools that sell
                like crazy. No expertise required-just follow our proven system
                and turn your ideas into cash.
              </p>

              {/* Video Container */}
              <div className="w-full max-w-3xl mx-auto mb-10 rounded-lg overflow-hidden shadow-xl">
                <div className="aspect-video bg-gray-100">
                  <iframe
                    className="w-full h-full"
                    // src="https://www.youtube.com/embed/1KjkPEKzWxo?autoplay=1&mute=1"
                    src="https://www.youtube.com/embed/1KjkPEKzWxo?autoplay=1&mute=1&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3"
                    title="AI Course Creator"
                    // allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allow="autoplay"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Price and CTA Section */}
              <div className="mb-8">
                <div className="inline-block mb-4">
                  <p className="text-gray-500">
                    <span className="text-2xl line-through">$97</span>
                    <span className="ml-2 text-3xl font-bold text-blue-600">
                      $50
                    </span>
                    <span className="text-sm text-gray-500 ml-1">/month</span>
                  </p>
                </div>

                <div className="flex flex-col md:flex-row gap-4 justify-center">
                  <button
                    onClick={() => handleCTAClick("vip")}
                    className="bg-blue-500 hover:bg-blue-600 text-white text-xl font-bold py-4 px-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    Get VIP Access - $50/month
                  </button>

                  <button
                    onClick={() => handleCTAClick("free")}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xl font-bold py-4 px-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    Start For Free
                  </button>
                </div>
                <p className="mt-2 text-amber-600 font-medium text-sm">
                  Limited time offer - Price increases soon
                </p>
              </div>

              {/* Email Capture for Free Guide */}
              <div className="mt-12 max-w-xl mx-auto">
                <form
                  className="flex flex-col sm:flex-row gap-2 mb-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    console.log("Free guide requested");
                  }}
                >
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="flex-grow px-4 py-3 rounded-full border border-gray-200 focus:outline-none focus:border-gray-300"
                    required
                  />
                  <button
                    type="submit"
                    className="bg-gray-900 hover:bg-black text-white font-medium py-3 px-6 rounded-full transition-colors duration-300"
                  >
                    Get Free Course Guide
                  </button>
                </form>

                {/* Social proof */}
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
                    Join 3,000+ course creators
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problem Section */}
        <section id="problem" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <div className="inline-block bg-red-50 text-red-600 px-4 py-1 rounded-full mb-2 font-medium text-sm">
                  THE CHALLENGE
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  Creating Courses The Traditional Way Is{" "}
                  <span className="text-red-600">Hard...</span> Until Now
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {problems.map((problem, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                  >
                    <div className="mb-6 text-red-500 group-hover:scale-110 transform transition-transform duration-300">
                      {problem.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {problem.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {problem.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-16 p-6 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border-l-4 border-blue-500">
                <div className="flex items-center gap-4">
                  <div className="text-blue-600 text-4xl">💡</div>
                  <p className="text-lg text-gray-800 font-medium">
                    Our AI Course Creator solves these exact problems with a
                    revolutionary system that works for non-experts,
                    non-techies, and even complete beginners.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="benefits" className="py-16 bg-blue-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <div className="inline-block bg-green-50 text-green-600 px-4 py-1 rounded-full mb-2 font-medium text-sm">
                  THE SOLUTION
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  What You&rsquo;ll{" "}
                  <span className="text-green-600">Learn</span> With AI Course
                  Creator
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                  >
                    <div className="p-6 border-b border-gray-100">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="text-green-600">{benefit.icon}</div>
                        <h3 className="text-xl font-bold text-gray-900">
                          {benefit.title}
                        </h3>
                      </div>
                      <p className="text-gray-700 leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                    <div className="bg-gray-50 px-6 py-3">
                      <div className="flex items-center text-sm text-gray-600">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5 text-green-500 mr-2"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span>Included in VIP Membership</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Features Comparison Section */}
        <section id="features" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <div className="inline-block bg-blue-50 px-6 py-2 rounded-full mb-6 border-b-4 border-blue-500">
                  <span className="text-blue-800 font-bold">
                    CHOOSE YOUR PLAN
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  Free vs VIP: Find Your{" "}
                  <span className="text-blue-600">Perfect Fit</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* FREE COLUMN */}
                <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300">
                  <div className="bg-gray-100 p-6 text-center border-b border-gray-200">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">
                      FREE
                    </h3>
                    <p className="text-black-600 mb-4">
                      Get started with the basics
                    </p>
                    <div className="text-2xl font-bold text-gray-900">$0</div>
                  </div>

                  <div className="p-6">
                    <ul className="space-y-4">
                      {freeFeatures.map((feature, index) => (
                        <li key={index} className="flex items-start">
                          <div className="text-green-500 mt-1 mr-3">
                            <FaCheckCircle />
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">
                              {feature.title}
                            </div>
                            <div className="text-gray-600 text-sm">
                              {feature.description}
                            </div>
                          </div>
                        </li>
                      ))}

                      {/* Missing VIP features */}
                      {[
                        "Weekly Office Hours",
                        "Complete Launch System",
                        "Profitable Niche Finder",
                        "VIP Community",
                      ].map((feature, index) => (
                        <li
                          key={`missing-${index}`}
                          className="flex items-start opacity-60"
                        >
                          <div className="text-red-500 mt-1 mr-3">
                            <FaTimesCircle />
                          </div>
                          <div className="text-gray-500">{feature}</div>
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => handleCTAClick("free")}
                      className="w-full mt-8 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-4 rounded-lg transition-colors duration-300"
                    >
                      Start For Free
                    </button>
                  </div>
                </div>

                {/* VIP COLUMN */}
                <div className="bg-white rounded-xl overflow-hidden shadow-xl border-2 border-blue-500 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 relative">
                  <div className="absolute top-0 right-0 bg-blue-500 text-white text-xs font-bold px-3 py-1 uppercase">
                    Recommended
                  </div>

                  <div className="bg-blue-50 p-6 text-center border-b border-blue-200">
                    <h3 className="text-2xl font-bold text-blue-800 mb-2">
                      VIP
                    </h3>
                    <p className="text-black-700 mb-4 text-lg bold italic">
                      Complete course creation system
                    </p>
                    <div className="text-3xl font-bold text-blue-800">
                      <span className="text-lg line-through text-red-900 mr-2">
                        $97
                      </span>
                      $50
                      <span className="text-lg text-blue-600">/month</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <ul className="space-y-4">
                      {vipFeatures.map((feature, index) => (
                        <li key={index} className="flex items-start">
                          <div className="text-green-500 mt-1 mr-3">
                            <FaCheckCircle />
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">
                              {feature.title}
                            </div>
                            <div className="text-gray-600 text-sm">
                              {feature.description}
                            </div>
                          </div>
                        </li>
                      ))}

                      {/* Free features also included */}
                      {freeFeatures.slice(0, 3).map((feature, index) => (
                        <li key={`also-${index}`} className="flex items-start">
                          <div className="text-green-500 mt-1 mr-3">
                            <FaCheckCircle />
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">
                              {feature.title}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => handleCTAClick("vip")}
                      className="w-full mt-8 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-colors duration-300"
                    >
                      Get VIP Access
                    </button>

                    <p className="text-center mt-2 text-sm text-gray-600">
                      15-day money-back guarantee
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Module Section */}
        <section
          id="modules"
          className="py-20 bg-gradient-to-b from-white to-blue-50"
        >
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <div className="inline-block bg-blue-50 px-6 py-2 rounded-full mb-6 border-b-4 border-blue-500">
                  <span className="text-blue-800 font-bold">
                    COMPLETE SYSTEM
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  Your 5-Module Journey To{" "}
                  <span className="text-blue-600">Course Creator Success</span>
                </h2>
              </div>

              {/* Module list */}
              <div className="relative">
                {/* Vertical connecting line */}
                <div className="absolute left-[31px] top-10 bottom-10 w-1 bg-blue-200 rounded-full hidden md:block"></div>

                <div className="space-y-8">
                  {modules.map((module, index) => (
                    <div key={index} className="relative">
                      <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-100 transform hover:-translate-y-1">
                        <div className="flex flex-col md:flex-row p-6">
                          {/* Module number */}
                          <div className="mr-6 mb-4 md:mb-0 flex-shrink-0 flex items-start">
                            <div className="h-16 w-16 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center shadow-md text-2xl relative z-10">
                              <span>{module.number}</span>
                            </div>
                          </div>

                          {/* Module content */}
                          <div className="flex-1">
                            <div className="flex flex-wrap justify-between items-center mb-3">
                              <h3 className="text-xl font-bold text-gray-900 mb-1 md:mb-0">
                                {module.title}
                              </h3>
                              <span className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full font-medium">
                                Included in VIP
                              </span>
                            </div>
                            <p className="text-gray-600 mb-4">
                              {module.description}
                            </p>

                            {/* Module features */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                              {module.features.map((feature, featureIndex) => (
                                <div
                                  key={featureIndex}
                                  className="flex items-center"
                                >
                                  <span className="text-green-600 mr-2">✓</span>
                                  <span className="text-gray-700">
                                    {feature}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bonus content */}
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
                      Join our private community of AI course creators where you
                      can ask questions, share progress, and get direct feedback
                      from successful course entrepreneurs.
                    </p>
                    <div className="inline-block bg-white/20 px-3 py-1 rounded-md text-white font-medium">
                      Included with your VIP membership at no extra cost
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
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
                  {/* Image column */}
                  <div className="md:w-2/5 relative">
                    <div className="h-72 md:h-full relative">
                      <Image
                        src="/pfp.jpg"
                        layout="fill"
                        objectFit="cover"
                        alt="Creator of AI Course Creator"
                        priority
                        className="hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/10 to-blue-900/30"></div>
                    </div>

                    {/* Stats overlay */}
                    <div className="absolute bottom-4 left-4 right-4 flex justify-around">
                      <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-lg shadow-md">
                        <div className="text-blue-600 font-bold text-xl">
                          10+
                        </div>
                        <div className="text-xs text-gray-600 font-medium">
                          Courses Created
                        </div>
                      </div>
                      <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-lg shadow-md">
                        <div className="text-blue-600 font-bold text-xl">
                          500+
                        </div>
                        <div className="text-xs text-gray-600 font-medium">
                          Students
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content column */}
                  <div className="md:w-3/5 p-6 md:p-10">
                    <h2 className="text-2xl md:text-3xl font-bold mb-5">
                      From{" "}
                      <span className="text-blue-600">Course Struggler</span> to{" "}
                      <span className="text-blue-600">
                        Course Creation Expert
                      </span>
                    </h2>

                    <div className="space-y-4 text-gray-700">
                      <p className="leading-relaxed">
                        Three years ago, I tried to create my first online
                        course. After months of frustration, thousands spent on
                        equipment, and endless technical headaches, I nearly
                        gave up.
                      </p>

                      <div className="my-5 bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
                        <p className="italic text-gray-700">
                          &ldquo;I knew there had to be a better way to create
                          professional courses without the massive learning
                          curve. When I discovered AI tools, everything
                          changed.&ldquo;
                        </p>
                      </div>

                      <p className="leading-relaxed">
                        I developed a system that leverages AI to create
                        professional course content without technical expertise.
                        Using this method, I&rsquo;ve now built over 50
                        successful courses and helped thousands of students
                        globally.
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
                          Now I&rsquo;m sharing this exact system with you
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonial Section */}

        <TestimonialCarousel />

        {/* FAQ Section */}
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
                  Common Questions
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

        {/* Final CTA Section */}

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
                Start Your Course Creation Journey Today
              </h2>
              <p className="text-xl mb-10 text-black">
                Join Hundreds of successful course creators who&rsquo;ve turned
                their ideas into profitable online courses without technical
                expertise.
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
                      $97
                    </span>
                    <span className="text-4xl font-extrabold text-white">
                      $50
                    </span>
                    <span className="bg-yellow-400 text-yellow-800 text-xs font-bold px-2 py-1 rounded-md">
                      SAVE 50%
                    </span>
                  </div>

                  <div className="flex flex-col md:flex-row gap-4 justify-center">
                    <button
                      onClick={() => handleCTAClick("vip")}
                      className="bg-white text-blue-700 text-xl font-bold py-4 px-8 rounded-lg shadow-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 border-b-4 border-gray-200"
                    >
                      Get VIP Access
                    </button>

                    <button
                      onClick={() => handleCTAClick("free")}
                      className="bg-transparent text-white text-xl font-bold py-4 px-8 rounded-lg border-2 border-white hover:bg-white/10 transition-all duration-300"
                    >
                      Start For Free
                    </button>
                  </div>

                  <p className="mt-4 flex items-center justify-center gap-1 text-sm text-black">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-8 w-8"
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
                    15-day money back guarantee.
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
}
