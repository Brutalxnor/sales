"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  Check,
  ChevronLeft,
  Clock,
  Mail,
  MapPin,
  Paperclip,
  Phone,
  Send,
  Trash2,
  User,
  Loader2,
  ChevronDown,
} from "lucide-react";
import { useSpace } from "@/contexts/SpaceContext";
import { useLanguage } from "@/contexts/LanguageContext";

const TRAVEL_PER_SECTION = 3500;
const SECTION_COUNT = 4;

type ContactStep = "date" | "time" | "details" | "confirmation";

export default function SpaceContactPage() {
  const { language } = useLanguage();
  const { scrollRef, setTargetScroll, sectionCount: globalSectionCount } = useSpace();

  const sectionsRef = useRef<(HTMLDivElement | null)[]>([]);
  const scrollThumbRef = useRef<HTMLDivElement>(null);
  const scrollIconRef = useRef<HTMLDivElement>(null);
  const animFrameRef = useRef<number>(0);

  const [step, setStep] = useState<ContactStep>("date");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    projectDescription: "",
    budget: "",
    timeline: "",
  });

  const projectTypes = useMemo(
    () => [
      {
        value: "web-development",
        label: language === "en" ? "Web Development" : "تطوير الويب",
      },
      {
        value: "mobile-app",
        label: language === "en" ? "Mobile App Development" : "تطوير تطبيقات الجوال",
      },
      {
        value: "ai-ml",
        label: language === "en" ? "AI & Machine Learning" : "الذكاء الاصطناعي والتعلم الآلي",
      },
      {
        value: "ecommerce",
        label: language === "en" ? "E-commerce Platform" : "منصة التجارة الإلكترونية",
      },
      {
        value: "consulting",
        label: language === "en" ? "Technical Consulting" : "الاستشارات التقنية",
      },
    ],
    [language]
  );

  const budgetRanges = useMemo(
    () => [
      { value: "$200-1k", label: "$200 - $1,000" },
      { value: "$5k-10k", label: "$5,000 - $10,000" },
      { value: "$10k-25k", label: "$10,000 - $25,000" },
      { value: "$25k-50k", label: "$25,000 - $50,000" },
      { value: "$50k+", label: "$50,000+" },
      {
        value: "discuss",
        label: language === "en" ? "Let's Discuss" : "دعنا نناقش",
      },
    ],
    [language]
  );

  const timelineOptions = useMemo(
    () => [
      { value: "asap", label: language === "en" ? "ASAP" : "في أسرع وقت" },
      { value: "1-month", label: language === "en" ? "Within 1 Month" : "خلال شهر" },
      { value: "2-3-months", label: language === "en" ? "2-3 Months" : "2-3 أشهر" },
      { value: "3-6-months", label: language === "en" ? "3-6 Months" : "3-6 أشهر" },
      { value: "flexible", label: language === "en" ? "Flexible" : "مرن" },
    ],
    [language]
  );

  const allTimeSlots = useMemo(
    () => [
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
    ],
    []
  );

  const availableDates = useMemo(() => {
    const dates: Date[] = [];
    const today = new Date();

    for (let i = 1; i <= 45; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      if (date.getDay() !== 5 && date.getDay() !== 6) dates.push(date);
    }

    return dates;
  }, []);

  useEffect(() => {
    setTargetScroll(0);
    globalSectionCount.current = SECTION_COUNT;
  }, [setTargetScroll, globalSectionCount]);

  useEffect(() => {
    if (!selectedDate) return;

    const fetchBookedSlots = async () => {
      try {
        const response = await fetch(
          `/api/book-meeting?date=${selectedDate.toLocaleDateString("en-CA")}`
        );
        const data = await response.json();
        setBookedSlots(data.bookedSlots || []);
      } catch {
        setBookedSlots([]);
      }
    };

    fetchBookedSlots();
  }, [selectedDate]);

  useEffect(() => {
    const N = SECTION_COUNT;

    const animate = () => {
      const scroll = scrollRef.current;
      const pct = `${scroll * 100}%`;

      if (scrollThumbRef.current) scrollThumbRef.current.style.height = pct;
      if (scrollIconRef.current) scrollIconRef.current.style.top = pct;

      sectionsRef.current.forEach((el, i) => {
        if (!el) return;

        const center = N > 1 ? i / (N - 1) : 0;
        const delta = scroll - center;
        const effectiveZ = delta * TRAVEL_PER_SECTION;
        const absZ = Math.abs(effectiveZ);

        let opacity: number;
        if (i === 0 && delta <= 0) {
          opacity = 1;
        } else if (effectiveZ > 0) {
          opacity = Math.max(0, 1 - absZ / 600);
        } else {
          opacity = Math.max(0, 1 - absZ / 800);
        }

        let extraScale = 1;
        if (effectiveZ > 0) extraScale = 1 + effectiveZ / 800;

        const clamped = Math.max(0, Math.min(1, opacity));
        el.style.transform = `translateZ(${effectiveZ}px) scale(${extraScale})`;
        el.style.opacity = String(clamped);
        el.style.visibility = clamped > 0.01 ? "visible" : "hidden";
        el.style.pointerEvents = clamped > 0.4 ? "auto" : "none";
      });

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [scrollRef]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.projectType ||
      !formData.projectDescription
    ) {
      setError(language === "en" ? "Please fill in all required fields." : "من فضلك أكمل كل الحقول المطلوبة.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    const payload = new FormData();
    payload.append("name", formData.name);
    payload.append("email", formData.email);
    payload.append("phone", formData.phone);
    payload.append("date", selectedDate?.toLocaleDateString("en-CA") || "");
    payload.append("timeSlot", selectedTime || "");
    payload.append("projectType", formData.projectType);
    payload.append("projectDescription", formData.projectDescription);
    payload.append("budget", formData.budget);
    payload.append("timeline", formData.timeline);

    if (attachedFile) payload.append("attachment", attachedFile);

    try {
      const response = await fetch("/api/book-meeting", {
        method: "POST",
        body: payload,
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Failed to book meeting");

      setStep("confirmation");
    } catch (err: any) {
      setError(err?.message || "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="space-viewport">
        <div ref={(el) => { sectionsRef.current[0] = el; }} className="space-section">
          <div className="flex flex-col items-center text-center gap-5 px-4 max-w-3xl w-full">
            <p className="section-subtitle">Open a Comms Channel</p>
            <h1 className="section-title text-[6vw] sm:text-[4.5vw] md:text-[3.8vw]">
              {language === "en" ? "Contact" : "تواصل"}
            </h1>
            <p className="text-white/45 max-w-md text-sm">
              {language === "en"
                ? "Schedule your discovery call, send your brief, and we’ll map the mission together."
                : "احجز مكالمة استكشافية، أرسل فكرة مشروعك، وسنضع خطة التنفيذ معًا."}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link href="/" className="fantik-btn interactive text-xs px-4 py-2">
                <ArrowLeft className="w-3 h-3" />
                <span>{language === "en" ? "Back Home" : "العودة للرئيسية"}</span>
              </Link>
            </div>
            <div className="flex flex-col items-center gap-2 mt-6" style={{ marginBottom: "20px" }}>
              <p className="text-white/30 text-xs font-mono uppercase tracking-wider">
                {language === "en" ? "Scroll to continue" : "مرر للمتابعة"}
              </p>
              <div className="animate-bounce">
                <ChevronDown className="w-5 h-5 text-white/40" />
              </div>
            </div>
          </div>
        </div>

        <div ref={(el) => { sectionsRef.current[1] = el; }} className="space-section">
          <div className="w-full max-w-5xl px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  icon: Phone,
                  title: language === "en" ? "Phone" : "الهاتف",
                  value: "+201150618507",
                  subtitle: language === "en" ? "Sun-Thu, 9AM-6PM" : "الأحد-الخميس، 9ص-6م",
                  href: "tel:+201150618507",
                },
                {
                  icon: Mail,
                  title: language === "en" ? "Email" : "البريد",
                  value: "ahmed@primesoftworks.com",
                  subtitle: language === "en" ? "Reply within 24h" : "نرد خلال 24 ساعة",
                  href: "mailto:ahmed@primesoftworks.com",
                },
                {
                  icon: MapPin,
                  title: language === "en" ? "Office" : "المكتب",
                  value: language === "en" ? "New Fustat, Cairo" : "الفسطاط الجديدة، القاهرة",
                  subtitle: language === "en" ? "Visit by appointment" : "بموعد مسبق",
                  href: "#map",
                },
              ].map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-white/30 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center mb-4">
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-white text-lg font-semibold mb-1">{item.title}</h3>
                  <p className="text-white/90 text-sm mb-1">{item.value}</p>
                  <p className="text-white/45 text-xs">{item.subtitle}</p>
                </a>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center">
              <p className="text-white/70 text-sm mb-3">
                {language === "en"
                  ? "Prefer direct communication? Email or call us and we will respond within 24 hours."
                  : "تفضل التواصل المباشر؟ راسلنا عبر البريد أو الاتصال وسنرد خلال 24 ساعة."}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a href="mailto:ahmed@primesoftworks.com" className="fantik-btn interactive text-xs px-4 py-2">
                  <Mail className="w-3 h-3" />
                  <span>{language === "en" ? "Send Email" : "أرسل بريدًا"}</span>
                </a>
                <a href="tel:+201150618507" className="fantik-btn interactive text-xs px-4 py-2">
                  <Phone className="w-3 h-3" />
                  <span>{language === "en" ? "Call Us" : "اتصل بنا"}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div ref={(el) => { sectionsRef.current[2] = el; }} className="space-section">
          <div className="w-full max-w-6xl px-4 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 min-h-[620px] mb-[25px]">
              {step === "date" && (
                <div className="flex flex-col h-full">
                  <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    {language === "en" ? "Select Date" : "اختر التاريخ"}
                  </h2>
                  <p className="text-white/50 text-sm mb-5">
                    {language === "en" ? "Available days for your consultation." : "الأيام المتاحة للاستشارة."}
                  </p>
                  <div className="grid grid-cols-4 gap-2 overflow-y-auto">
                    {availableDates.slice(0, 32).map((date) => (
                      <button
                        key={date.toString()}
                        onClick={() => {
                          setSelectedDate(date);
                          setStep("time");
                        }}
                        className="border border-white/15 rounded-lg p-2 hover:border-white/40 hover:bg-white/10 transition-all"
                      >
                        <div className="text-[10px] text-white/50">
                          {date.toLocaleDateString(language === "ar" ? "ar-EG" : "en-US", { weekday: "short" })}
                        </div>
                        <div className="text-white font-semibold">{date.getDate()}</div>
                        <div className="text-[10px] text-white/40">
                          {date.toLocaleDateString(language === "ar" ? "ar-EG" : "en-US", { month: "short" })}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === "time" && (
                <div className="flex flex-col h-full">
                  <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    {language === "en" ? "Select Time" : "اختر الوقت"}
                  </h2>
                  <p className="text-white/50 text-sm mb-5">
                    {selectedDate?.toLocaleDateString(language === "ar" ? "ar-EG" : "en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                  <div className="grid grid-cols-2 gap-2 overflow-y-auto">
                    {allTimeSlots.map((time) => {
                      const booked = bookedSlots.includes(time);
                      return (
                        <button
                          key={time}
                          disabled={booked}
                          onClick={() => {
                            if (booked) return;
                            setSelectedTime(time);
                            setStep("details");
                          }}
                          className={`rounded-lg p-2 text-sm border transition-all ${
                            booked
                              ? "border-red-400/30 bg-red-500/10 text-red-300 cursor-not-allowed"
                              : "border-white/15 text-white hover:bg-white/10 hover:border-white/40"
                          }`}
                        >
                          {time.split(" - ")[0]}
                        </button>
                      );
                    })}
                  </div>
                  <button
                    onClick={() => setStep("date")}
                    className="mt-5 text-sm text-white/70 hover:text-white inline-flex items-center gap-1"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    {language === "en" ? "Back to dates" : "العودة للتواريخ"}
                  </button>
                </div>
              )}

              {step === "details" && (
                <div className="flex flex-col h-full">
                  <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                    <User className="w-5 h-5" />
                    {language === "en" ? "Project Details" : "تفاصيل المشروع"}
                  </h2>

                  <div className="space-y-3 overflow-y-auto">
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        name="name"
                        placeholder={language === "en" ? "Full Name *" : "الاسم *"}
                        onChange={handleInputChange}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-white/30"
                      />
                      <input
                        type="email"
                        name="email"
                        placeholder={language === "en" ? "Email *" : "البريد *"}
                        onChange={handleInputChange}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-white/30"
                      />
                    </div>

                    <input
                      type="tel"
                      name="phone"
                      placeholder={language === "en" ? "Phone Number *" : "رقم الهاتف *"}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-white/30"
                    />

                    <select
                      name="projectType"
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-white/30"
                    >
                      <option value="">{language === "en" ? "Project Type *" : "نوع المشروع *"}</option>
                      {projectTypes.map((type) => (
                        <option key={type.value} value={type.value}>{type.label}</option>
                      ))}
                    </select>

                    <div className="grid grid-cols-2 gap-3">
                      <select
                        name="budget"
                        onChange={handleInputChange}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-white/30"
                      >
                        <option value="">{language === "en" ? "Budget" : "الميزانية"}</option>
                        {budgetRanges.map((budget) => (
                          <option key={budget.value} value={budget.value}>{budget.label}</option>
                        ))}
                      </select>
                      <select
                        name="timeline"
                        onChange={handleInputChange}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-white/30"
                      >
                        <option value="">{language === "en" ? "Timeline" : "المدة"}</option>
                        {timelineOptions.map((timeline) => (
                          <option key={timeline.value} value={timeline.value}>{timeline.label}</option>
                        ))}
                      </select>
                    </div>

                    <textarea
                      name="projectDescription"
                      rows={4}
                      placeholder={language === "en" ? "Tell us about your project... *" : "أخبرنا عن مشروعك... *"}
                      onChange={handleInputChange}
                      className="w-full resize-none bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-white/30"
                    />

                    <div className="border-2 border-dashed border-white/20 rounded-xl p-3">
                      <input
                        type="file"
                        id="contact-file"
                        className="hidden"
                        accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.zip"
                        onChange={(e) => {
                          if (e.target.files?.[0]) setAttachedFile(e.target.files[0]);
                        }}
                      />
                      {!attachedFile ? (
                        <label htmlFor="contact-file" className="cursor-pointer flex items-center justify-center gap-2 text-white/70 text-sm">
                          <Paperclip className="w-4 h-4" />
                          {language === "en" ? "Attach file (optional)" : "إرفاق ملف (اختياري)"}
                        </label>
                      ) : (
                        <div className="flex items-center justify-between text-white/80 text-sm">
                          <span className="truncate">{attachedFile.name}</span>
                          <button type="button" onClick={() => setAttachedFile(null)} className="text-red-300 hover:text-red-200">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10 space-y-3">
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={
                        isSubmitting ||
                        !formData.name ||
                        !formData.email ||
                        !formData.phone ||
                        !formData.projectType ||
                        !formData.projectDescription
                      }
                      className="w-full rounded-lg bg-white text-black py-3 text-sm font-semibold hover:bg-white/90 transition disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          {language === "en" ? "Booking..." : "جارٍ الحجز..."}
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          {language === "en" ? "Book Meeting" : "احجز اجتماعًا"}
                        </>
                      )}
                    </button>
                    {!!error && <p className="text-red-300 text-xs text-center">{error}</p>}
                    <button
                      type="button"
                      onClick={() => setStep("time")}
                      className="w-full text-center text-sm text-white/70 hover:text-white inline-flex items-center justify-center gap-1"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      {language === "en" ? "Back to times" : "العودة للأوقات"}
                    </button>
                  </div>
                </div>
              )}

              {step === "confirmation" && (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-20 h-20 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-5">
                    <Check className="w-10 h-10 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-3">
                    {language === "en" ? "Booked Successfully" : "تم الحجز بنجاح"}
                  </h2>
                  <p className="text-white/70 mb-6 text-sm max-w-md">
                    {language === "en"
                      ? "Your meeting is confirmed. We’ll contact you shortly with all details."
                      : "تم تأكيد اجتماعك وسنتواصل معك قريبًا بكل التفاصيل."}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStep("date");
                      setSelectedDate(null);
                      setSelectedTime(null);
                      setFormData({
                        name: "",
                        email: "",
                        phone: "",
                        projectType: "",
                        projectDescription: "",
                        budget: "",
                        timeline: "",
                      });
                      setAttachedFile(null);
                    }}
                    className="fantik-btn interactive"
                  >
                    <span>{language === "en" ? "Book Another" : "احجز مرة أخرى"}</span>
                    <ArrowRight className="arrow w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {language === "en" ? "Working Hours" : "ساعات العمل"}
                </h3>
                <div className="text-sm text-white/70 space-y-2">
                  <p>{language === "en" ? "Sunday - Thursday: 9:00 AM - 6:00 PM" : "الأحد - الخميس: 9:00 ص - 6:00 م"}</p>
                  <p>{language === "en" ? "Saturday: 9:00 AM - 4:00 PM" : "السبت: 9:00 ص - 4:00 م"}</p>
                  <p>{language === "en" ? "Friday: Closed" : "الجمعة: مغلق"}</p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  {language === "en" ? "Headquarters" : "المقر الرئيسي"}
                </h3>
                <p className="text-white">Prime Softworks</p>
                <p className="text-white/70 text-sm">{language === "en" ? "New Fustat City, Cairo, Egypt" : "مدينة الفسطاط الجديدة، القاهرة، مصر"}</p>
              </div>

              <div id="map" className="rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden min-h-[270px] relative">
                <iframe
                  title="Prime Softworks Office Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3455.070260359799!2d31.248175076249776!3d30.00613887494305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1458470017cabcbb%3A0x61d06a9572ca698c!2sPrime%20Softworks!5e0!3m2!1sen!2seg!4v1711234567890!5m2!1sen!2seg"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>

        <div ref={(el) => { sectionsRef.current[3] = el; }} className="space-section">
          <div className="flex flex-col items-center text-center gap-5 px-4 max-w-3xl w-full">
            <p className="section-subtitle">Mission Brief Complete</p>
            <h2 className="section-title text-[6vw] sm:text-[4.5vw] md:text-[3.5vw]">
              {language === "en" ? "Ready to Build?" : "جاهز نبدأ؟"}
            </h2>
            <p className="text-white/45 text-sm sm:text-base max-w-lg">
              {language === "en"
                ? "If you already have a project scope, send us your files and timeline. We’ll return with a clear production plan."
                : "إذا كانت لديك خطة مشروع واضحة، أرسل لنا الملفات والمدة الزمنية وسنعود لك بخطة تنفيذ دقيقة."}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href="mailto:ahmed@primesoftworks.com" className="fantik-btn interactive">
                <Mail className="w-4 h-4" />
                <span>{language === "en" ? "Send Email" : "أرسل بريدًا"}</span>
              </a>
              <Link href="/projects" className="fantik-btn interactive">
                <span>{language === "en" ? "See Our Work" : "شاهد أعمالنا"}</span>
                <ArrowRight className="arrow w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-track hidden lg:block">
        <div ref={scrollThumbRef} className="scroll-thumb" style={{ height: "0%" }} />
        <div
          ref={scrollIconRef}
          className="scroll-indicator-icon text-white"
          style={{ top: "0%" }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="-translate-x-[7px]"
          >
            <path d="M12 2L12 22M12 22L5 15M12 22L19 15" />
          </svg>
        </div>
      </div>
    </>
  );
}
