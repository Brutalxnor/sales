"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { TbClipboardCheck } from "react-icons/tb";
import { X } from "lucide-react";
import { motion } from "framer-motion";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { jwtDecode } from "jwt-decode";
import Image from "next/image";

declare global {
  interface Window {
    google?: any;
  }
}

const BookBtn = () => {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [selectedCode, setSelectedCode] = useState("+20");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [projectType, setProjectType] = useState("");
  const [message, setMessage] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [isGoogleLoaded, setIsGoogleLoaded] = useState(false);
  const [isCountryOpen, setIsCountryOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Country list with flags, ISO codes, and validation rules
  const countryCodes = [
    { code: "+20", iso: "eg", country: "Egypt", regex: /^[0-9]{10}$/, digits: 10 },
    { code: "+966", iso: "sa", country: "Saudi Arabia", regex: /^[0-9]{9}$/, digits: 9 },
    { code: "+971", iso: "ae", country: "UAE", regex: /^[0-9]{9}$/, digits: 9 },
    { code: "+90", iso: "tr", country: "Turkey", regex: /^[0-9]{10}$/, digits: 10 },
    { code: "+965", iso: "kw", country: "Kuwait", regex: /^[0-9]{8}$/, digits: 8 },
    { code: "+974", iso: "qa", country: "Qatar", regex: /^[0-9]{8}$/, digits: 8 },
    { code: "+968", iso: "om", country: "Oman", regex: /^[0-9]{8}$/, digits: 8 },
    { code: "+973", iso: "bh", country: "Bahrain", regex: /^[0-9]{8}$/, digits: 8 },
    { code: "+962", iso: "jo", country: "Jordan", regex: /^[0-9]{9}$/, digits: 9 },
    { code: "+961", iso: "lb", country: "Lebanon", regex: /^[0-9]{8}$/, digits: 8 },
  ];

  // Validate phone number based on selected country
  const validatePhone = (phone: string, countryCode: string): { isValid: boolean; message: string } => {
    const country = countryCodes.find((c) => c.code === countryCode);
    if (!country) {
      return {
        isValid: false,
        message: language === "en" ? "Invalid country code" : "كود الدولة غير صحيح",
      };
    }

    if (!phone || phone.length === 0) {
      return {
        isValid: false,
        message: language === "en" ? "Please enter a phone number" : "من فضلك أدخل رقم التليفون",
      };
    }

    if (!country.regex.test(phone)) {
      return {
        isValid: false,
        message:
          language === "en"
            ? `${country.country} numbers must be ${country.digits} digits`
            : `رقم ${country.country} يجب أن يكون ${country.digits} أرقام`,
      };
    }

    return { isValid: true, message: "" };
  };

  const projectOptions = [
    { value: "ios", label: "iOS", en: "iOS" },
    { value: "android", label: "Android", en: "Android" },
    { value: "web", label: "ويب", en: "Web" },
  ];

  useEffect(() => {
    const storedEmail = localStorage.getItem("userEmail");
    if (storedEmail) setEmail(storedEmail);
  }, []);

  const validateEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleClose = () => {
    setIsOpen(false);
    setMessage("");
    setEmailError("");
    setPhoneError("");
    setPhoneNumber("");
    setProjectType("");
    setIsCountryOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setEmailError(
        language === "en"
          ? "Please enter a valid email address"
          : "من فضلك أدخل بريد إلكتروني صحيح"
      );
      return;
    }

    // Country-specific phone validation
    const phoneValidation = validatePhone(phoneNumber, selectedCode);
    if (!phoneValidation.isValid) {
      setPhoneError(phoneValidation.message);
      return;
    }

    if (!projectType) {
      setMessage(
        language === "en"
          ? "Please select a project type"
          : "من فضلك اختر نوع المشروع"
      );
      return;
    }

    const fullPhone = selectedCode + phoneNumber;

    setEmailError("");
    setPhoneError("");
    localStorage.setItem("userEmail", email);

    setMessage(
      language === "en" ? "Sending your request..." : "جاري إرسال طلبك..."
    );
    setIsLoading(true);

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          phone: fullPhone,
          projectType,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        if (typeof window !== "undefined" && window.gtag) {
          window.gtag("event", "conversion", {
            send_to: "AW-17171136875/aaNtCLy7zOAbEOuC6_s_",
            phone_conversion_number: fullPhone,
          });
        }

        setMessage(
          language === "en"
            ? "Thank you! We'll contact you soon."
            : "شكراً! سنتواصل معك قريباً."
        );
      } else {
        setMessage(
          language === "en"
            ? "Something went wrong. Please try again."
            : "حدث خطأ، حاول مرة أخرى."
        );
      }
    } catch (error) {
      setMessage(
        language === "en"
          ? "Connection error. Please check your internet."
          : "خطأ في الاتصال، تأكد من الإنترنت."
      );
    } finally {
        setIsLoading(false);
    }

    setTimeout(() => handleClose(), 3000);
  };

  return (
    <>
      {/* Fixed Book Button */}
      <div className="flex justify-center w-full">
        <div
          onClick={() => setIsOpen(true)}
          className="fixed bottom-5 z-50 group h-14 max-sm:w-48 mx-3 flex items-center justify-center
            bg-transparent/80 border-2 border-[#05fa88]/50 hover:border-[#05fa88]
            text-white text-lg font-black shadow-2xl hover:scale-105 hover:shadow-green-400/30
            ring-2 ring-[#05fa88]/40 cursor-pointer hover:ring-[#00b35e] transition-all duration-300
            rounded-full px-6 backdrop-blur-sm"
        >
          <div className="flex flex-row items-center gap-3">
            <TbClipboardCheck
              size={40}
              className="text-[#05fa88] group-hover:scale-110 transition-transform"
            />
            <h1 className="text-center">
              {language === "en"
                ? "Book Free Consultation"
                : "احجز استشارة مجانية"}
            </h1>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md px-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 50, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 50, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full md:max-w-lg rounded-2xl md:rounded-3xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Background Layer with Clipping - Fixes Green Border Radius */}
            <div className="absolute inset-0 rounded-2xl md:rounded-3xl overflow-hidden border border-[#05fa88]/30 bg-gradient-to-br from-[#112935]/95 to-[#0a1f2c]/95 backdrop-blur-xl pointer-events-none">
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#05fa88] via-[#00b35e] to-[#05fa88]" />
            </div>

            {/* Content Layer - Allows Dropdown Overflow */}
            <button
              onClick={handleClose}
              className="absolute top-3 right-3 md:top-4 md:right-4 z-10 text-white/60 hover:text-white transition-colors"
            >
              <X size={24} className="md:w-7 md:h-7" />
            </button>

            <div className="relative p-5 pt-10 md:p-8 md:pt-12">
              <div className="text-center mb-6 md:mb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-[#05fa88] to-[#00b35e] mb-4 md:mb-6 shadow-lg shadow-[#05fa88]/50"
                >
                  <TbClipboardCheck className="text-white w-8 h-8 md:w-11 md:h-11" />
                </motion.div>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-black bg-gradient-to-r from-[#05fa88] to-white bg-clip-text text-transparent">
                  {language === "en" ? "Free Consultation" : "استشارة مجانية"}
                </h2>
                <p className="text-white/70 mt-2 md:mt-3 text-xs sm:text-sm md:text-base px-2">
                  {language === "en"
                    ? "Tell us about your project and we'll get back to you within 24 hours."
                    : "أخبرنا عن مشروعك وسنرد عليك خلال 24 ساعة."}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                {/* Email Input */}
                <div>
                  <label className="block text-white/90 text-xs md:text-sm font-medium mb-1.5 md:mb-2">
                    {language === "en" ? "Email Address" : "البريد الإلكتروني"}{" "}
                    *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setEmailError("");
                    }}
                    placeholder="example@domain.com"
                    className="w-full px-4 py-3 md:px-5 md:py-4 rounded-xl bg-white/10 border border-white/20 focus:border-[#05fa88] focus:ring-2 focus:ring-[#05fa88]/50 text-white text-sm md:text-base placeholder-white/40 transition-all duration-300 outline-none"
                  />
                  {emailError && (
                    <p className="text-red-400 text-xs md:text-sm mt-1 md:mt-2">{emailError}</p>
                  )}
                </div>

                {/* Custom Phone Input - Enhanced for Mobile & PC */}
                <div>
                  <label className="block text-white/90 text-xs md:text-sm font-medium mb-1.5 md:mb-2">
                    {language === "en" ? "Phone Number" : "رقم التليفون"} *
                  </label>
                  <div className="flex gap-2 md:gap-3">
                    {/* Country Code Dropdown */}
                    <div className="relative w-[115px] sm:w-[140px] md:w-[160px]">
                      <button
                        type="button"
                        onClick={() => setIsCountryOpen(!isCountryOpen)}
                        className="w-full bg-white/10 backdrop-blur-xl border border-white/20 hover:border-white/40 focus:border-[#05fa88] focus:ring-2 focus:ring-[#05fa88]/40 text-white rounded-xl px-3 py-3 md:px-4 md:py-4 flex items-center justify-between transition-all duration-300 outline-none"
                      >
                        <div className="flex items-center gap-2 overflow-hidden">
                          <div className="relative w-6 h-4 md:w-8 md:h-6 flex-shrink-0 shadow-sm rounded-sm overflow-hidden">
                            <Image
                              src={`https://flagcdn.com/w40/${
                                countryCodes.find(
                                  (c) => c.code === selectedCode
                                )?.iso || "eg"
                              }.png`}
                              alt="flag"
                              fill
                              className="object-cover"
                            />
                          </div>
                          <span className="font-semibold truncate text-xs md:text-base">
                            {selectedCode}
                          </span>
                        </div>
                        <svg
                          className={`w-3 h-3 md:w-4 md:h-4 text-white/60 transition-transform duration-300 flex-shrink-0 ${
                            isCountryOpen ? "rotate-180" : ""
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
                      </button>

                      {/* Dropdown List */}
                      {isCountryOpen && (
                        <div className="absolute top-full mt-2 left-0 w-full max-h-48 md:max-h-60 overflow-y-auto bg-[#0f1f2a] border border-[#05fa88]/30 rounded-xl shadow-2xl z-50 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                          {countryCodes.map((c) => (
                            <button
                              key={c.code}
                              type="button"
                              onClick={() => {
                                setSelectedCode(c.code);
                                setIsCountryOpen(false);
                              }}
                              className={`w-full px-4 py-2.5 md:py-3 flex items-center gap-3 transition-all duration-200 text-left ${
                                selectedCode === c.code
                                  ? "bg-[#05fa88]/20 text-[#05fa88]"
                                  : "hover:bg-white/10 text-white"
                              }`}
                            >
                              <div className="relative w-6 h-4 md:w-8 md:h-6 flex-shrink-0 shadow-sm rounded-sm overflow-hidden">
                                <Image
                                  src={`https://flagcdn.com/w40/${c.iso}.png`}
                                  alt={c.country}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                              <div className="flex flex-col">
                                <span className="font-bold text-xs md:text-sm tracking-wide truncate">
                                  {c.country}
                                </span>
                                <span className="text-[10px] md:text-xs opacity-70">
                                  {c.code}
                                </span>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Phone Number Input */}
                    <input
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => {
                        setPhoneNumber(e.target.value.replace(/\D/g, ""));
                        setPhoneError("");
                      }}
                      placeholder={
                        language === "en" ? "1234567890" : "١٢٣٤٥٦٧٨٩٠"
                      }
                      className="flex-1 px-4 py-3 md:px-5 md:py-4 rounded-xl bg-white/10 border border-white/20 focus:border-[#05fa88] focus:ring-2 focus:ring-[#05fa88]/50 text-white text-sm md:text-base placeholder-white/40 transition-all duration-300 outline-none min-w-0"
                    />
                  </div>
                  {phoneError && (
                    <p className="text-red-400 text-xs md:text-sm mt-1 md:mt-2">{phoneError}</p>
                  )}
                </div>

                {/* Project Type */}
                <div>
                  <label className="block text-white/90 text-xs md:text-sm font-medium mb-2 md:mb-4">
                    {language === "en" ? "Project Type" : "نوع المشروع"} *
                  </label>
                  <div className="grid grid-cols-3 gap-2 md:gap-3">
                    {projectOptions.map((type) => (
                      <label
                        key={type.value}
                        className={`relative flex items-center justify-center py-3 md:py-4 rounded-xl cursor-pointer transition-all duration-300 border-2 ${
                          projectType === type.value
                            ? "border-[#05fa88] bg-[#05fa88]/20 shadow-lg shadow-[#05fa88]/30"
                            : "border-white/20 bg-white/5 hover:border-white/40"
                        }`}
                      >
                        <input
                          type="radio"
                          name="projectType"
                          value={type.value}
                          checked={projectType === type.value}
                          onChange={(e) => setProjectType(e.target.value)}
                          className="sr-only"
                          required
                        />
                        <span className="text-white font-semibold text-xs sm:text-sm md:text-base">
                          {language === "en" ? type.en : type.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {message && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-[#05fa88] font-medium text-sm md:text-lg"
                  >
                    {message}
                  </motion.div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full py-3 md:py-4 mt-4 md:mt-6 bg-gradient-to-r from-[#05fa88] to-[#00b35e] hover:from-[#00b35e] hover:to-[#05fa88] text-white font-black text-base md:text-lg rounded-xl shadow-lg hover:shadow-[#05fa88]/50 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 md:gap-3 ${
                    isLoading ? "opacity-70 cursor-not-allowed grayscale" : ""
                  }`}
                >
                  {isLoading ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      {language === "en" ? "Sending..." : "جاري الإرسال..."}
                    </>
                  ) : (
                    <>
                      {language === "en" ? "Submit Request" : "إرسال الطلب"}
                      <svg
                        className="w-4 h-4 md:w-5 md:h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export default BookBtn;
