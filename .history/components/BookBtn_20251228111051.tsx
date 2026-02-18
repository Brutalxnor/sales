"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { TbClipboardCheck } from "react-icons/tb";
import { X } from "lucide-react";
import { motion } from "framer-motion";
import React, { useState, useEffect, useRef } from "react";
import { jwtDecode } from "jwt-decode";

const BookBtn = () => {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("");
  const [message, setMessage] = useState("");
  const [emailError, setEmailError] = useState("");
  const [googleReady, setGoogleReady] = useState(false); // جديد: نتأكد إن جوجل جاهز
  const googleButtonRef = useRef<HTMLDivElement>(null);

  const projectOptions = [
    { value: "ios", label: "iOS", en: "iOS" },
    { value: "android", label: "Android", en: "Android" },
    { value: "web", label: "ويب", en: "Web" },
  ];

  useEffect(() => {
    const storedEmail = localStorage.getItem("userEmail");
    if (storedEmail) setEmail(storedEmail);
  }, []);

  // تحميل Google Script وتهيئته
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;

    script.onload = () => {
      // @ts-ignore
      if (window.google && window.google.accounts) {
        // @ts-ignore
        window.google.accounts.id.initialize({
          client_id: "YOUR_CLIENT_ID_HERE.apps.googleusercontent.com", // غيرها بتاعتك
          callback: handleGoogleResponse,
        });
        setGoogleReady(true); // دلوقتي جاهز
      }
    };

    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  // معالج الرد من جوجل
  const handleGoogleResponse = (response: any) => {
    try {
      // @ts-ignore
      const userObject: any = jwt_decode(response.credential);
      const googleEmail = userObject.email;

      if (googleEmail) {
        setEmail(googleEmail);
        localStorage.setItem("userEmail", googleEmail);
        setEmailError("");
      }
    } catch (error) {
      console.error("Error decoding Google token:", error);
    }
  };

  // رسم زر جوجل بس لما يكون جاهز والمودال مفتوح
  useEffect(() => {
    if (isOpen && googleReady && googleButtonRef.current) {
      if (
        (window as any).google &&
        (window as any).google.accounts &&
        (window as unknown as { google?: { accounts?: { id?: any } } }).google
          ?.accounts?.id
      ) {
        (
          window as unknown as { google?: { accounts?: { id?: any } } }
        ).google?.accounts?.id?.renderButton(googleButtonRef.current, {
          theme: "outline",
          size: "large",
          text: "signin_with",
          width: "100%",
          logo_alignment: "left",
        });
      }
    }
  }, [isOpen, googleReady]);

  const validateEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleClose = () => {
    setIsOpen(false);
    setMessage("");
    setEmailError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setEmailError(
        language === "en"
          ? "Please enter a valid email address"
          : "من فضلك أدخل بريد إلكتروني صحيح"
      );
      return;
    }
    if (!projectType) return;

    localStorage.setItem("userEmail", email);

    setMessage(
      language === "en"
        ? "Thank you! We'll contact you soon."
        : "شكراً! سنتواصل معك قريباً."
    );
    setEmailError("");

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
            className="relative w-full max-w-lg bg-gradient-to-br from-[#112935]/95 to-[#0a1f2c]/95 border border-[#05fa88]/30 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#05fa88] via-[#00b35e] to-[#05fa88]" />
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 z-10 text-white/60 hover:text-white transition-colors"
            >
              <X size={28} />
            </button>

            <div className="p-8 pt-12">
              <div className="text-center mb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#05fa88] to-[#00b35e] mb-6 shadow-lg shadow-[#05fa88]/50"
                >
                  <TbClipboardCheck size={44} className="text-white" />
                </motion.div>
                <h2 className="text-3xl md:text-4xl font-black bg-gradient-to-r from-[#05fa88] to-white bg-clip-text text-transparent">
                  {language === "en" ? "Free Consultation" : "استشارة مجانية"}
                </h2>
                <p className="text-white/70 mt-3 text-sm md:text-base">
                  {language === "en"
                    ? "Tell us about your project and we'll get back to you within 24 hours."
                    : "أخبرنا عن مشروعك وسنرد عليك خلال 24 ساعة."}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Google Sign In Button */}
                <div className="text-center">
                  <div
                    ref={googleButtonRef}
                    className="mx-auto w-full max-w-xs h-12"
                  />
                  <div className="my-6 text-white/50 text-sm">أو</div>
                </div>

                {/* Email Input */}
                <div>
                  <label className="block text-white/90 text-sm font-medium mb-2">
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
                    className="w-full px-5 py-4 rounded-xl bg-white/10 border border-white/20 focus:border-[#05fa88] focus:ring-2 focus:ring-[#05fa88]/50 text-white placeholder-white/40 transition-all duration-300 outline-none"
                  />
                  {emailError && (
                    <p className="text-red-400 text-sm mt-2">{emailError}</p>
                  )}
                </div>

                {/* Project Type */}
                <div>
                  <label className="block text-white/90 text-sm font-medium mb-4">
                    {language === "en" ? "Project Type" : "نوع المشروع"} *
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {projectOptions.map((type) => (
                      <label
                        key={type.value}
                        className={`relative flex items-center justify-center py-4 rounded-xl cursor-pointer transition-all duration-300 border-2 ${
                          projectType === type.value
                            ? "border-[#05fa88] bg-[#05fa88]/20 shadow-lg shadow-[#05fa88]/30"
                            : "border-white/20 bg-white/5 hover:border-white/40"
                        }`}
                      >
                        <input
                          type="radio"
                          name="projectType"
                          value={type.value}
                          required
                          checked={projectType === type.value}
                          onChange={(e) => setProjectType(e.target.value)}
                          className="sr-only"
                        />
                        <span className="text-white font-semibold text-sm md:text-base">
                          {language === "en" ? type.en : type.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Success Message */}
                {message && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-[#05fa88] font-medium text-lg"
                  >
                    {message}
                  </motion.div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-4 mt-6 bg-gradient-to-r from-[#05fa88] to-[#00b35e] hover:from-[#00b35e] hover:to-[#05fa88] text-white font-black text-lg rounded-xl shadow-lg hover:shadow-[#05fa88]/50 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-3"
                >
                  {language === "en" ? "Submit Request" : "إرسال الطلب"}
                  <svg
                    className="w-5 h-5"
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
