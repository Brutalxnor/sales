"use client";

export { default } from "./space-contact";

import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  motion,
  useAnimation,
  useInView,
  AnimatePresence,
} from "framer-motion";
import { useRef, useEffect, useState, useMemo } from "react";
import {
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Clock,
  Building2,
  Send,
  Calendar,
  User,
  Briefcase,
  DollarSign,
  FileText,
  Paperclip,
  Trash2,
  ChevronLeft,
  Check,
  Loader2,
  Sparkles,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BsWhatsapp } from "react-icons/bs";

declare global {
  interface Window {
    gtag: (
      command: "event",
      action: "conversion",
      params: { send_to: string; [key: string]: any }
    ) => void;
  }
}

function LegacyContact() {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const isInView = useInView(sectionRef, { once: false, amount: 0.1 });

  const [step, setStep] = useState<
    "date" | "time" | "details" | "confirmation"
  >("date");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    projectDescription: "",
    budget: "",
    timeline: "",
  });
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  // Enhanced project types
  const projectTypes = [
    {
      value: "web-development",
      label: language === "en" ? "Web Development" : "تطوير الويب",
    },
    {
      value: "mobile-app",
      label:
        language === "en" ? "Mobile App Development" : "تطوير تطبيقات الجوال",
    },
    {
      value: "ai-ml",
      label:
        language === "en"
          ? "AI & Machine Learning"
          : "الذكاء الاصطناعي والتعلم الآلي",
    },
    {
      value: "ecommerce",
      label:
        language === "en" ? "E-commerce Platform" : "منصة التجارة الإلكترونية",
    },
    {
      value: "saas",
      label: language === "en" ? "SaaS Development" : "تطوير منصة SaaS",
    },
    {
      value: "enterprise",
      label: language === "en" ? "Enterprise Software" : "برمجيات المؤسسات",
    },
    {
      value: "consulting",
      label: language === "en" ? "Technical Consulting" : "الاستشارات التقنية",
    },
  ];

  const budgetRanges = [
    { value: "$200-1k", label: "$200 - $1,000" },
    { value: "$5k-10k", label: "$5,000 - $10,000" },
    { value: "$10k-25k", label: "$10,000 - $25,000" },
    { value: "$25k-50k", label: "$25,000 - $50,000" },
    { value: "$50k+", label: "$50,000+" },
    {
      value: "discuss",
      label: language === "en" ? "Let's Discuss" : "دعنا نناقش",
    },
  ];

  const timelineOptions = [
    { value: "asap", label: language === "en" ? "ASAP" : "في أسرع وقت" },
    {
      value: "1-month",
      label: language === "en" ? "Within 1 Month" : "خلال شهر",
    },
    {
      value: "2-3-months",
      label: language === "en" ? "2-3 Months" : "2-3 أشهر",
    },
    {
      value: "3-6-months",
      label: language === "en" ? "3-6 Months" : "3-6 أشهر",
    },
    {
      value: "6-months+",
      label: language === "en" ? "6+ Months" : "أكثر من 6 أشهر",
    },
    { value: "flexible", label: language === "en" ? "Flexible" : "مرن" },
  ];

  const allTimeSlots = [
    "08:00 AM - 08:30 AM",
    "08:30 AM - 09:00 AM",
    "09:00 AM - 09:30 AM",
    "09:30 AM - 10:00 AM",
    "10:00 AM - 10:30 AM",
    "10:30 AM - 11:00 AM",
    "11:00 AM - 11:30 AM",
    "11:30 AM - 12:00 PM",
    "12:00 PM - 12:30 PM",
    "12:30 PM - 01:00 PM",
    "01:00 PM - 01:30 PM",
    "01:30 PM - 02:00 PM",
    "02:00 PM - 02:30 PM",
    "02:30 PM - 03:00 PM",
    "03:00 PM - 03:30 PM",
    "03:30 PM - 04:00 PM",
    "04:00 PM - 04:30 PM",
    "04:30 PM - 05:00 PM",
    "05:00 PM - 05:30 PM",
    "05:30 PM - 06:00 PM",
    "06:00 PM - 06:30 PM",
    "06:30 PM - 07:00 PM",
    "07:00 PM - 07:30 PM",
    "07:30 PM - 08:00 PM",
  ];

  const availableDates = useMemo(() => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 45; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      if (date.getDay() !== 5 && date.getDay() !== 6) {
        dates.push(date);
      }
    }
    return dates;
  }, []);

  useEffect(() => {
    if (selectedDate) {
      fetchBookedSlots(selectedDate.toLocaleDateString("en-CA"));
    }
  }, [selectedDate]);

  const fetchBookedSlots = async (date: string) => {
    try {
      const response = await fetch(`/api/book-meeting?date=${date}`);
      const data = await response.json();
      setBookedSlots(data.bookedSlots || []);
    } catch (error) {
      console.error("Error fetching booked slots:", error);
    }
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setStep("time");
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setStep("details");
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAttachedFile(e.target.files[0]);
    }
  };

  const removeFile = () => {
    setAttachedFile(null);
  };

  // const handleSubmit = async () => {
  //   if (
  //     !formData.name ||
  //     !formData.email ||
  //     !formData.phone ||
  //     !formData.projectType ||
  //     !formData.projectDescription
  //   ) {
  //     setError("Please fill in all required fields.");
  //     return;
  //   }

  //   setIsSubmitting(true);
  //   setError(null);

  //   const submitFormData = new FormData();
  //   submitFormData.append("name", formData.name);
  //   submitFormData.append("email", formData.email);
  //   submitFormData.append("phone", formData.phone);
  //   submitFormData.append(
  //     "date",
  //     selectedDate?.toLocaleDateString("en-CA") || ""
  //   );
  //   submitFormData.append("timeSlot", selectedTime || "");
  //   submitFormData.append("projectType", formData.projectType);
  //   submitFormData.append("projectDescription", formData.projectDescription);
  //   submitFormData.append("budget", formData.budget);
  //   submitFormData.append("timeline", formData.timeline);

  //   if (attachedFile) {
  //     submitFormData.append("attachment", attachedFile);
  //   }

  //   try {
  //     const response = await fetch("/api/book-meeting", {
  //       method: "POST",
  //       body: submitFormData,
  //     });

  //     const result = await response.json();

  //     if (!response.ok) {
  //       throw new Error(result.message || "Failed to book meeting.");
  //     }

  //     // Google Ads Conversion Tracking
  //     if (typeof window.gtag === "function") {
  //       window.gtag("event", "conversion", {
  //         send_to: "AW-17171136875/1vRvCKOY2NYaEOuC6_s_",
  //         value: formData.budget.includes("$")
  //           ? parseFloat(formData.budget.replace(/[$,k+]/g, ""))
  //           : 10000,
  //         currency: "USD",
  //         transaction_id: result.bookingId,
  //       });
  //     }

  //     setStep("confirmation");
  //   } catch (err: any) {
  //     setError(err.message);
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // };

  const handleSubmit = async () => {
    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.projectType ||
      !formData.projectDescription
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    const submitFormData = new FormData();
    submitFormData.append("name", formData.name);
    submitFormData.append("email", formData.email);
    submitFormData.append("phone", formData.phone);
    submitFormData.append(
      "date",
      selectedDate?.toLocaleDateString("en-CA") || ""
    );
    submitFormData.append("timeSlot", selectedTime || "");
    submitFormData.append("projectType", formData.projectType);
    submitFormData.append("projectDescription", formData.projectDescription);
    submitFormData.append("budget", formData.budget);
    submitFormData.append("timeline", formData.timeline);

    if (attachedFile) {
      submitFormData.append("attachment", attachedFile);
    }

    try {
      const response = await fetch("/api/book-meeting", {
        method: "POST",
        body: submitFormData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to book meeting.");
      }

      // ✅ Google Ads Conversion (صح لـ Next.js)
      if (typeof window !== "undefined") {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: "Book Meeting",
        });
      }

      // عرض صفحة التأكيد
      setStep("confirmation");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen text-white overflow-x-hidden relative">
      {/* Background Image - Mobile */}
      <div
        className="absolute inset-0 w-full h-full -z-10 md:hidden"
        style={{
          backgroundImage: "url('/Projects (1).png')",
          backgroundSize: "100% 100%",
          backgroundPosition: "top center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Background Image - Desktop */}
      <div
        className="hidden md:block absolute inset-0 w-full h-full -z-10"
        style={{
          backgroundImage: "url('/Projects 1 (2).png')",
          backgroundSize: "100% 100%",
          backgroundPosition: "top center",
          backgroundRepeat: "no-repeat",
        }}
      />
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="relative z-10 max-w-[1024px] mx-auto px-4 text-center">
          <motion.div
            className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#05fa88] rounded-2xl mb-7"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Sparkles className="w-4 h-4 text-[#05FA88]" />
            <span className="text-[#05fa88]">
              {language === "en"
                ? "Schedule Your Consultation"
                : "احجز استشارتك"}
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl mb-4 font-bold"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <span className="bg-gradient-to-r from-white to-[#999999] bg-clip-text text-transparent">
              {language === "en" ? "Book Your " : "احجز "}
            </span>
            <span className="bg-gradient-to-r from-[#6df8b7] to-[#05e17a] bg-clip-text text-transparent">
              {language === "en" ? "Dream Project" : "مشروع أحلامك"}
            </span>
          </motion.h1>

          <motion.p
            className="text-white text-lg max-w-[432px] mx-auto mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {language === "en"
              ? "Schedule a discovery call to discuss your project. Let's build something amazing together."
              : "حدد موعدًا لمكالمة استكشافية لمناقشة مشروعك. دعنا نبني شيئًا مذهلاً معًا."}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <a
              href="https://wa.me/201150618507"
              className="inline-flex items-center gap-3 bg-[#009952] hover:bg-[#00b35e] px-8 py-3 rounded-lg transition-all hover:shadow-lg hover:shadow-[#009952]/50 hover:-translate-y-1"
            >
              <BsWhatsapp size={40} className="font-bold" />
              <span className="text-2xl font-bold w-full p-3 text-center flex justify-center">
                {language === "en" ? "Let's Talk" : "دعنا نتحدث"}
              </span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods Section */}
      <section className="py-12">
        <div className="max-w-[1024px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Phone,
                title: language === "en" ? "Phone" : "الهاتف",
                value: "+201150618507",
                subtitle:
                  language === "en"
                    ? "Sun-Thur, 9AM-6PM"
                    : "الأحد-الخميس، 9ص-6م",
                href: "tel:+201150618507",
              },
              {
                icon: Mail,
                title: language === "en" ? "Email" : "البريد",
                value: "ahmed@primesoftworks.com",
                subtitle:
                  language === "en"
                    ? "We reply within 24 hours"
                    : "نرد خلال 24 ساعة",
                href: "mailto:ahmed@primesoftworks.com",
              },
              // {
              //   icon: MessageCircle,
              //   title: language === "en" ? "WhatsApp" : "واتساب",
              //   value: "+201150618507",
              //   subtitle: language === "en" ? "Quick support" : "دعم سريع",
              //   href: "https://wa.me/201150618507",
              // },
              {
                icon: MapPin,
                title: language === "en" ? "Office" : "المكتب",
                value:
                  language === "en"
                    ? "New Fustat, Cairo"
                    : "الفسطاط الجديدة، القاهرة",
                subtitle:
                  language === "en" ? "Visit by appointment" : "بموعد مسبق",
                href: "#map",
              },
            ].map((method, index) => (
              <motion.a
                key={index}
                href={method.href}
                className="relative bg-transparent border border-white/10 rounded-2xl p-6 hover:border-[#009952] transition-all text-center block"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="flex justify-center mb-6">
                  <div className="w-14 h-14 rounded-3xl bg-[rgba(4,231,122,0.2)] flex items-center justify-center">
                    <method.icon className="w-7 h-7 text-[#05E17A]" />
                  </div>
                </div>
                <h3 className="text-white mb-2 font-semibold">
                  {method.title}
                </h3>
                <p className="text-[#05e17a] mb-2 text-sm font-medium">
                  {method.value}
                </p>
                <p className="text-white/60 text-xs">{method.subtitle}</p>
              </motion.a>
            ))}
          </div>
        </div>
        <div className="w-full my-12 px-4 sm:px-6  lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div
              className="
        relative 
        w-[145%]            /* للشاشات الكبيرة */
        sm:w-[130%]         /* لشاشات الطبقة المتوسطة */
        xs:w-[115%]         /* لو عندك breakpoint xs */
        max-w-full          /* علشان متعديش الشاشة أبداً */
        h-[200px] sm:h-24 md:h-20 lg:h-24
        mx-auto
      "
            >
              <iframe
                src="https://techbehemoths.com/awards/embedded/2025?style=banner&company-id=prime-softworks&referrer=https://primesoftworks.com"
                className="absolute inset-0 w-full h-full rounded-lg"
                frameBorder="0"
                scrolling="no"
                title="Prime Softworks TechBehemoths 2025 Award"
                allowTransparency={true}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Booking System & Info Section */}
      <section className="py-16" ref={sectionRef}>
        <div className="max-w-[1024px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Side - Booking System */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="bg-[rgba(17,41,53,0.8)] border border-white/10 rounded-3xl p-8 shadow-xl min-h-[600px] flex flex-col">
                <AnimatePresence mode="wait">
                  {/* Step 1: Date Selection */}
                  {step === "date" && (
                    <motion.div
                      key="date"
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                      transition={{ duration: 0.4 }}
                      className="flex flex-col h-full"
                    >
                      <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                        <Calendar className="text-[#05fa88]" />
                        {language === "en"
                          ? "Select Your Date"
                          : "اختر التاريخ"}
                      </h2>
                      <p className="text-white/60 mb-6 text-sm">
                        {language === "en"
                          ? "Choose from available dates (weekends excluded)"
                          : "اختر من التواريخ المتاحة (باستثناء عطلة نهاية الأسبوع)"}
                      </p>

                      <div className="grid grid-cols-4 gap-3 flex-1 overflow-y-auto">
                        {availableDates.slice(0, 32).map((date) => (
                          <button
                            key={date.toString()}
                            onClick={() => handleDateSelect(date)}
                            className="group text-center p-3 rounded-xl border border-white/10 hover:bg-[#009952] hover:text-white hover:border-[#009952] transition-all duration-300 hover:scale-105"
                          >
                            <div className="font-semibold text-xs text-white/60 group-hover:text-white mb-1">
                              {date.toLocaleDateString(
                                language === "ar" ? "ar-EG" : "en-US",
                                { weekday: "short" }
                              )}
                            </div>
                            <div className="text-xl font-bold text-white group-hover:text-white">
                              {date.getDate()}
                            </div>
                            <div className="text-xs text-white/40 group-hover:text-white/80">
                              {date.toLocaleDateString(
                                language === "ar" ? "ar-EG" : "en-US",
                                { month: "short" }
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2: Time Selection */}
                  {step === "time" && (
                    <motion.div
                      key="time"
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                      transition={{ duration: 0.4 }}
                      className="flex flex-col h-full"
                    >
                      <h2 className="text-2xl font-bold text-white mb-3 flex items-center gap-3">
                        <Clock className="text-[#05fa88]" />
                        {language === "en" ? "Select Time" : "اختر الوقت"}
                      </h2>
                      <p className="text-sm text-white/60 mb-6">
                        {selectedDate?.toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>

                      <div className="grid grid-cols-2 gap-3 flex-1 overflow-y-auto">
                        {allTimeSlots.map((time) => {
                          const isBooked = bookedSlots.includes(time);
                          return (
                            <button
                              key={time}
                              onClick={() =>
                                !isBooked && handleTimeSelect(time)
                              }
                              disabled={isBooked}
                              className={`p-3 rounded-xl border font-semibold transition-all duration-300 text-sm ${
                                isBooked
                                  ? "border-red-500/30 bg-red-500/10 text-red-400 cursor-not-allowed"
                                  : "border-white/10 text-white hover:bg-[#009952] hover:border-[#009952] hover:scale-105"
                              }`}
                            >
                              {isBooked && (
                                <span className="block text-xs mb-1">🚫</span>
                              )}
                              {time.split(" - ")[0]}
                            </button>
                          );
                        })}
                      </div>

                      <button
                        onClick={() => setStep("date")}
                        className="mt-6 text-sm text-[#05fa88] font-semibold hover:underline flex items-center gap-2"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        {language === "en"
                          ? "Back to dates"
                          : "العودة للتواريخ"}
                      </button>
                    </motion.div>
                  )}

                  {/* Step 3: Project Details */}
                  {step === "details" && (
                    <motion.div
                      key="details"
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                      transition={{ duration: 0.4 }}
                      className="flex flex-col h-full"
                    >
                      <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                        <User className="text-[#05fa88]" />
                        {language === "en"
                          ? "Project Details"
                          : "تفاصيل المشروع"}
                      </h2>

                      <div className="space-y-4 flex-1 overflow-y-auto">
                        {/* Name & Email */}
                        <div className="grid grid-cols-2 gap-3">
                          <input
                            type="text"
                            name="name"
                            placeholder={
                              language === "en" ? "Full Name *" : "الاسم *"
                            }
                            onChange={handleInputChange}
                            className="w-full bg-[rgba(17,41,53,0.5)] border border-white/10 focus:border-[#009952] rounded-lg px-4 py-3 text-white placeholder:text-white/40 outline-none transition-colors text-sm"
                            required
                          />
                          <input
                            type="email"
                            name="email"
                            placeholder={
                              language === "en" ? "Email *" : "البريد *"
                            }
                            onChange={handleInputChange}
                            className="w-full bg-[rgba(17,41,53,0.5)] border border-white/10 focus:border-[#009952] rounded-lg px-4 py-3 text-white placeholder:text-white/40 outline-none transition-colors text-sm"
                            required
                          />
                        </div>

                        {/* Phone */}
                        <input
                          type="tel"
                          name="phone"
                          placeholder={
                            language === "en"
                              ? "Phone Number *"
                              : "رقم الهاتف *"
                          }
                          onChange={handleInputChange}
                          className="w-full bg-[rgba(17,41,53,0.5)] border border-white/10 focus:border-[#009952] rounded-lg px-4 py-3 text-white placeholder:text-white/40 outline-none transition-colors text-sm"
                          required
                        />

                        {/* Project Type */}
                        <select
                          name="projectType"
                          onChange={handleInputChange}
                          className="w-full bg-[rgba(17,41,53,0.5)] border border-white/10 focus:border-[#009952] rounded-lg px-4 py-3 text-white outline-none transition-colors text-sm"
                          required
                        >
                          <option value="">
                            {language === "en"
                              ? "Project Type *"
                              : "نوع المشروع *"}
                          </option>
                          {projectTypes.map((type) => (
                            <option key={type.value} value={type.value}>
                              {type.label}
                            </option>
                          ))}
                        </select>

                        {/* Budget & Timeline */}
                        <div className="grid grid-cols-2 gap-3">
                          <select
                            name="budget"
                            onChange={handleInputChange}
                            className="w-full bg-[rgba(17,41,53,0.5)] border border-white/10 focus:border-[#009952] rounded-lg px-4 py-3 text-white outline-none transition-colors text-sm"
                          >
                            <option value="">
                              {language === "en" ? "Budget" : "الميزانية"}
                            </option>
                            {budgetRanges.map((budget) => (
                              <option key={budget.value} value={budget.value}>
                                {budget.label}
                              </option>
                            ))}
                          </select>

                          <select
                            name="timeline"
                            onChange={handleInputChange}
                            className="w-full bg-[rgba(17,41,53,0.5)] border border-white/10 focus:border-[#009952] rounded-lg px-4 py-3 text-white outline-none transition-colors text-sm"
                          >
                            <option value="">
                              {language === "en" ? "Timeline" : "المدة"}
                            </option>
                            {timelineOptions.map((timeline) => (
                              <option
                                key={timeline.value}
                                value={timeline.value}
                              >
                                {timeline.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Description */}
                        <textarea
                          name="projectDescription"
                          placeholder={
                            language === "en"
                              ? "Tell us about your project... *"
                              : "أخبرنا عن مشروعك... *"
                          }
                          onChange={handleInputChange}
                          rows={4}
                          className="w-full bg-[rgba(17,41,53,0.5)] border border-white/10 focus:border-[#009952] rounded-lg px-4 py-3 text-white placeholder:text-white/40 outline-none transition-colors resize-none text-sm"
                          required
                        />

                        {/* File Upload */}
                        <div className="border-2 border-dashed border-white/20 rounded-xl p-4 text-center hover:border-[#009952] transition-colors">
                          <input
                            type="file"
                            id="file-upload"
                            onChange={handleFileChange}
                            className="hidden"
                            accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.zip"
                          />

                          {!attachedFile ? (
                            <label
                              htmlFor="file-upload"
                              className="cursor-pointer"
                            >
                              <Paperclip className="mx-auto text-3xl text-[#05fa88] mb-2" />
                              <p className="text-white/80 text-sm font-medium">
                                {language === "en"
                                  ? "Attach files (optional)"
                                  : "إرفاق ملفات (اختياري)"}
                              </p>
                              <p className="text-xs text-white/40 mt-1">
                                PDF, DOC, Images, ZIP
                              </p>
                            </label>
                          ) : (
                            <div className="flex items-center justify-between bg-[#009952]/20 p-3 rounded-lg">
                              <div className="flex items-center gap-2">
                                <Paperclip className="text-[#05fa88] text-sm" />
                                <span className="text-sm font-medium text-white truncate">
                                  {attachedFile.name}
                                </span>
                              </div>
                              <button
                                onClick={removeFile}
                                className="text-red-400 hover:text-red-300"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Submit Section */}
                      <div className="mt-6 pt-6 border-t border-white/10 space-y-4">
                        <button
                          onClick={handleSubmit}
                          disabled={
                            isSubmitting ||
                            !formData.name ||
                            !formData.email ||
                            !formData.phone ||
                            !formData.projectType ||
                            !formData.projectDescription
                          }
                          className="w-full bg-[#009952] hover:bg-[#00b35e] text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:shadow-lg hover:shadow-[#009952]/30"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="w-5 h-5 animate-spin" />
                              {language === "en"
                                ? "Booking..."
                                : "جاري الحجز..."}
                            </>
                          ) : (
                            <>
                              <Send className="w-5 h-5" />
                              {language === "en"
                                ? "Book Meeting"
                                : "احجز الاجتماع"}
                            </>
                          )}
                        </button>

                        {error && (
                          <p className="text-red-400 text-sm text-center">
                            {error}
                          </p>
                        )}

                        <button
                          onClick={() => setStep("time")}
                          className="text-sm text-[#05fa88] font-semibold hover:underline w-full text-center flex items-center justify-center gap-1"
                        >
                          <ChevronLeft className="w-4 h-4" />
                          {language === "en"
                            ? "Back to times"
                            : "العودة للأوقات"}
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 4: Confirmation */}
                  {step === "confirmation" && (
                    <motion.div
                      key="confirmation"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, type: "spring" }}
                      className="text-center flex flex-col items-center justify-center h-full"
                    >
                      <div className="w-24 h-24 bg-[#009952]/20 rounded-full flex items-center justify-center mb-8">
                        <Check className="w-12 h-12 text-[#05fa88]" />
                      </div>
                      <h2 className="text-3xl font-black text-white mb-4">
                        {language === "en"
                          ? "🚀 Booked Successfully!"
                          : "🚀 تم الحجز بنجاح!"}
                      </h2>
                      <div className="bg-[rgba(4,231,122,0.1)] border border-[#05fa88]/30 p-6 rounded-2xl mb-6">
                        <p className="text-white mb-3 text-lg">
                          <strong>{formData.name}</strong>,{" "}
                          {language === "en"
                            ? "your meeting is confirmed!"
                            : "تم تأكيد اجتماعك!"}
                        </p>
                        <p className="text-white/80 mb-2">
                          📅{" "}
                          <strong>{selectedDate?.toLocaleDateString()}</strong>{" "}
                          at <strong>{selectedTime?.split(" - ")[0]}</strong>
                        </p>
                        <p className="text-white/80">
                          💼{" "}
                          <strong>
                            {
                              projectTypes.find(
                                (pt) => pt.value === formData.projectType
                              )?.label
                            }
                          </strong>
                        </p>
                      </div>
                      <p className="text-white/60 mb-6">
                        {language === "en"
                          ? "Confirmation email sent! We'll contact you shortly."
                          : "تم إرسال بريد التأكيد! سنتواصل معك قريبًا."}
                      </p>
                      <button
                        onClick={() => window.location.reload()}
                        className="px-8 py-3 bg-[#009952] hover:bg-[#00b35e] text-white rounded-lg font-bold transition-all"
                      >
                        {language === "en" ? "Book Another" : "احجز آخر"}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Right Side - Info Cards */}
            <motion.div
              className="flex flex-col gap-6 h-full"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              {/* Working Hours */}
              <div className="bg-[rgba(17,41,53,0.8)] border border-white/10 rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[rgba(4,231,122,0.2)] flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-[#05E17A]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white text-lg font-bold mb-4">
                      {language === "en" ? "Working Hours" : "ساعات العمل"}
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-white/60">
                          {language === "en"
                            ? "Sunday - Thursday:"
                            : "الأحد - الخميس:"}
                        </span>
                        <span className="text-white font-semibold">
                          9:00 AM - 6:00 PM
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60">
                          {language === "en" ? "Saturday:" : "السبت:"}
                        </span>
                        <span className="text-white font-semibold">
                          9:00 AM - 4:00 PM
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60">
                          {language === "en" ? "Friday:" : "الجمعة:"}
                        </span>
                        <span className="text-white font-semibold">
                          {language === "en" ? "Closed" : "مغلق"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Headquarters */}
              <div className="bg-[rgba(17,41,53,0.8)] border border-white/10 rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[rgba(4,231,122,0.2)] flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-6 h-6 text-[#05E17A]" />
                  </div>
                  <div>
                    <h3 className="text-white text-lg font-bold mb-3">
                      {language === "en" ? "Headquarters" : "المقر الرئيسي"}
                    </h3>
                    <p className="text-white/90 font-semibold mb-1">
                      Prime Softworks
                    </p>
                    <p className="text-white/60 text-sm">
                      {language === "en"
                        ? "New Fustat City"
                        : "مدينة الفسطاط الجديدة"}
                    </p>
                    <p className="text-white/60 text-sm">
                      {language === "en" ? "Cairo, Egypt" : "القاهرة، مصر"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Contact Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <a
                  href="https://wa.me/201150618507"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-4 bg-transparent border-2 border-[#009952] text-[#05fa88] hover:bg-[#009952] hover:text-white rounded-xl transition-all font-semibold"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="tel:+201150618507"
                  className="flex items-center justify-center gap-2 px-6 py-4 bg-transparent border-2 border-[#009952] text-[#05fa88] hover:bg-[#009952] hover:text-white rounded-xl transition-all font-semibold"
                >
                  <Phone className="w-5 h-5" />
                  <span>{language === "en" ? "Call Us" : "اتصل بنا"}</span>
                </a>
              </div>

              <motion.div
                className="bg-[rgba(17,41,53,0.8)] border border-white/10 rounded-3xl overflow-hidden shadow-xl flex-1 relative min-h-[300px]"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                <iframe
                  title="Prime Softworks Office Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3455.070260359799!2d31.248175076249776!3d30.00613887494305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1458470017cabcbb%3A0x61d06a9572ca698c!2sPrime%20Softworks!5e0!3m2!1sen!2seg!4v1711234567890!5m2!1sen!2seg"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
