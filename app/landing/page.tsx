"use client";
import {
  AnimatePresence,
  motion,
  useAnimation,
  useInView,
} from "framer-motion";
import {
  Database,
  Smartphone,
  Globe,
  Layers,
  Zap,
  Target,
  Users,
  Eye,
  TrendingUp,
  Star,
  Quote as QuoteIcon,
  Award,
  Sparkles,
  ArrowRight,
  Code,
  Rocket,
  Calendar,
  Clock,
  Building2,
  Check,
  ChevronLeft,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Paperclip,
  Phone,
  Send,
  Trash2,
  User,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useProjects } from "@/data";
import { useLanguage } from "@/contexts/LanguageContext";
import { Key, useEffect, useMemo, useRef, useState } from "react";

export default function Landing() {
  const { projects } = useProjects();
  const featuredProjects = projects.slice(0, 3);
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

      // Google Ads Conversion Tracking
      if (typeof window.gtag === "function") {
        window.gtag("event", "conversion", {
          send_to: "AW-17171136875/1vRvCKOY2NYaEOuC6_s_",
          value: formData.budget.includes("$")
            ? parseFloat(formData.budget.replace(/[$,k+]/g, ""))
            : 10000,
          currency: "USD",
          transaction_id: result.bookingId,
        });
      }

      setStep("confirmation");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getProjectCategory = (skills: string): string => {
    const skillsLower = skills.toLowerCase();
    if (skillsLower.includes("unity") || skillsLower.includes("vr"))
      return language === "en" ? "Game" : "الألعاب";
    if (skillsLower.includes("react native") || skillsLower.includes("flutter"))
      return language === "en" ? "Mobile" : "موبايل";
    if (
      skillsLower.includes("python") ||
      skillsLower.includes("ai") ||
      skillsLower.includes("machine learning")
    )
      return language === "en" ? "AI/ML" : "ذكاء اصطناعي/تعلم آلي";
    return language === "en" ? "Web" : "ويب";
  };

  useEffect(() => {
    if (
      !document.querySelector(
        'script[src="https://techbehemoths.com/scripts/embedded/awards.js"]'
      )
    ) {
      const script = document.createElement("script");
      script.src = "https://techbehemoths.com/scripts/embedded/awards.js";
      script.async = true;
      script.type = "text/javascript";
      document.body.appendChild(script);

      return () => {
        if (script.parentNode) {
          script.parentNode.removeChild(script);
        }
      };
    }
  }, []);

  const [blogPosts, setBlogPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      const { createClient } = await import("@/lib/supabase/client");
      const supabase = createClient();
      const { data, error } = await supabase
        .from("blogs")
        .select("*")
        .order("created_at", { ascending: false });

      if (data) {
        const mappedPosts = data.map((post: any) => ({
          id: post.id,
          title: language === "en" ? post.title_en : post.title_ar,
          description:
            language === "en" ? post.description_en : post.description_ar,
          category: language === "en" ? post.category_en : post.category_ar,
          image: post.image || "/imgBlog1.png", // Fallback
          date: new Date(post.created_at).toLocaleDateString(
            language === "en" ? "en-US" : "ar-EG",
            { year: "numeric", month: "short", day: "numeric" }
          ),
          readTime: language === "en" ? post.read_time_en : post.read_time_ar,
          author: post.author || "Admin",
          slug: post.slug,
          // Store raw for filtering if needed
          raw: post,
        }));
        setBlogPosts(mappedPosts);
      }
      setLoading(false);
    };

    fetchPosts();
  }, [language]);

  return (
    <div className="min-h-screen text-white overflow-x-hidden relative">
      {/* Background Image - Mobile */}
      <div
        className="absolute inset-0 w-full h-full -z-10 md:hidden"
        style={{
          backgroundImage: "url('/Home 2 (1).png')",
          backgroundSize: "100% 100%",
          backgroundPosition: "top center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Background Image - Desktop */}
      <div
        className="hidden md:block absolute inset-0 w-full h-full -z-10"
        style={{
          backgroundImage: "url('/Homee.png')",
          backgroundSize: "100% 100%",
          backgroundPosition: "top center",
          backgroundRepeat: "no-repeat",
        }}
      />

      <Header />

      {/* Enhanced Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-32">
        {/* Animated Gradient Orbs - Calmer */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-[#05fa88]/15 to-[#009952]/15 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-[#009952]/15 to-[#05fa88]/15 rounded-full blur-3xl"
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.3, 0.2, 0.3],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />

        {/* Hero Content */}
        <motion.div
          className="relative z-10 text-center px-4 max-w-[900px] mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Main Heading with Glow Effect */}
          <motion.div
            className="mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight mb-2">
              <span className="bg-gradient-to-r from-white via-white to-white/80 bg-clip-text text-transparent block drop-shadow-2xl">
                {language === "en" ? "We Engineer" : "نحن نصمم ونطور"}
              </span>
              <span className="relative inline-block">
                <span className="absolute inset-0 blur-2xl bg-gradient-to-r from-[#6df8b7] to-[#05e17a] opacity-50" />
                <span className="relative bg-gradient-to-r from-[#6df8b7] via-[#05fa88] to-[#05e17a] bg-clip-text text-transparent animate-pulse">
                  {language === "en" ? "Digital Dominance" : "الهيمنة الرقمية"}
                </span>
              </span>
            </h1>
          </motion.div>

          {/* Subtitle with Typewriter Effect */}
          <motion.p
            className="text-white/80 text-lg md:text-xl lg:text-2xl mb-10 max-w-[700px] mx-auto font-light leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {language === "en"
              ? "Prime Softworks transforms complex business challenges into streamlined digital reality. We build high-performance ecosystems for forward-thinking brands."
              : "برايم سوفت وركس تحوّل تحديات الأعمال المعقدة إلى واقع رقمي بسلاسة. نبني منظومات عالية الأداء للعلامات التجارية الطموحة."}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Link
              href="/projects"
              className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-[#009952] to-[#00b35e] hover:from-[#00b35e] hover:to-[#009952] px-8 py-4 rounded-xl transition-all hover:shadow-2xl hover:shadow-[#009952]/50 hover:-translate-y-1 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#05fa88]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <Database className="w-6 h-6 relative z-10" />
              <span className="text-xl font-bold relative z-10">
                {language === "en" ? "View Works" : "شاهد الأعمال"}
              </span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" />
            </Link>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-xl border-2 border-[#05fa88]/50 hover:border-[#05fa88] bg-transparent hover:bg-[#05fa88]/10 transition-all backdrop-blur-sm"
            >
              <Sparkles className="w-6 h-6 text-[#05fa88]" />
              <span className="text-xl font-bold text-[#05fa88]">
                {language === "en" ? "Start Project" : "ابدأ مشروع"}
              </span>
            </Link>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            {[
              {
                number: "50+",
                label: language === "en" ? "Projects" : "مشروع",
              },
              { number: "30+", label: language === "en" ? "Clients" : "عميل" },
              {
                number: "100%",
                label: language === "en" ? "Satisfaction" : "رضا",
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-[#05fa88] to-[#009952] bg-clip-text text-transparent mb-1">
                  {stat.number}
                </div>
                <div className="text-white/60 text-sm md:text-base font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="w-[70pc] my-12 px-4 sm:px-6 -mx-28 lg:px-8">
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
                  className="absolute inset-0 w-full h-full rounded-lg shadow-2xl shadow-emerald-500/30"
                  frameBorder="0"
                  scrolling="no"
                  title="Prime Softworks TechBehemoths 2025 Award"
                  allowTransparency={true}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section - Why Choose Us */}
      {/* <section className="relative py-20 md:py-28">
        <div className="max-w-[1024px] mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-white/70 mb-2">
              {language === "en" ? "Why Choose Us" : "لماذا تختارنا"}
            </p>
            <h2 className="text-3xl md:text-4xl">
              {language === "en"
                ? "What sets us apart from the competition"
                : "ما الذي يميزنا عن المنافسين"}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                Icon: Target,
                title:
                  language === "en"
                    ? "Local Market Expertise"
                    : "خبرة بالسوق المحلي",
                desc:
                  language === "en"
                    ? "Deep understanding of the Egyptian market and business landscape"
                    : "فهم عميق لسوق الأعمال المصرية",
              },
              {
                Icon: Zap,
                title: language === "en" ? "Agile Delivery" : "سرعة التنفيذ",
                desc:
                  language === "en"
                    ? "Fast turnaround times without compromising quality"
                    : "سرعة في الإنجاز مع ضمان الجودة",
              },
              {
                Icon: Users,
                title: language === "en" ? "Senior Team" : "فريق خبراء",
                desc:
                  language === "en"
                    ? "Experienced professionals with proven track records"
                    : "محترفون ذوو خبرة وسجل ناجح",
              },
              {
                Icon: Eye,
                title: language === "en" ? "Transparency" : "الشفافية",
                desc:
                  language === "en"
                    ? "Clear communication and regular project updates"
                    : "تواصل واضح وتحديثات مستمرة",
              },
              {
                Icon: TrendingUp,
                title:
                  language === "en"
                    ? "Measurable Results"
                    : "نتائج قابلة للقياس",
                desc:
                  language === "en"
                    ? "Data-driven approach with trackable outcomes"
                    : "نهج يستند للبيانات ونتائج واضحة",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="bg-transparent border border-white/10 rounded-2xl p-6 hover:border-[#009952] hover:-translate-y-2 transition-all group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-12 h-12 rounded-2xl bg-[#04e77a]/20 flex items-center justify-center mb-4">
                  <feature.Icon className="w-6 h-6 text-[#04e77a]" />
                </div>
                <h3 className="text-white mb-2">{feature.title}</h3>
                <p className="text-white/70 text-xs leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Services Section */}
      {/* <section className="relative py-20 md:py-28">
        <div className="max-w-[1024px] mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-white/70 mb-2">
              {language === "en" ? "Our Services" : "خدماتنا"}
            </p>
            <h2 className="text-3xl md:text-4xl">
              {language === "en"
                ? "Comprehensive solutions for your digital needs"
                : "حلول رقمية متكاملة لاحتياجاتك"}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                Icon: Smartphone,
                title:
                  language === "en"
                    ? "Mobile App Development"
                    : "تطوير تطبيقات الجوال",
                desc:
                  language === "en"
                    ? "Native and cross-platform apps built for performance and user experience"
                    : "تطبيقات أصلية ومتعددة المنصات بأداء وتجربة فائقة",
              },
              {
                Icon: Globe,
                title: language === "en" ? "Web Development" : "تطوير المواقع",
                desc:
                  language === "en"
                    ? "Modern web applications, e-commerce platforms, and custom dashboards"
                    : "تطبيقات ويب حديثة، متاجر إلكترونية ولوحات تحكم مخصصة",
              },
              {
                Icon: Layers,
                title:
                  language === "en"
                    ? "Software Solutions"
                    : "حلول برمجية مخصصة",
                desc:
                  language === "en"
                    ? "Custom ERP, CRM, HR systems tailored to your business"
                    : "نظم ERP وCRM وHR مخصصة لأعمالك",
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                className="bg-[rgba(17,41,53,0.5)] border border-white/10 rounded-2xl p-6 hover:-translate-y-2 transition-all group relative overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#009952]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#04e77a] to-[#0f94a0] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <service.Icon className="w-7 h-7 text-[#112935]" />
                  </div>
                  <h3 className="text-white mb-3">{service.title}</h3>
                  <p className="text-white/70">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Featured Projects Section */}
      <section className="relative py-20 md:py-28">
        <div className="max-w-[1024px] mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl">
              {language === "en"
                ? "Success Stories That Speak for Themselves"
                : "قصص نجاح تتحدث عن نفسها"}
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {featuredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                className="group bg-transparent rounded-2xl overflow-hidden border border-white/10 hover:border-[#009952] hover:-translate-y-2 transition-all"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                {/* Image*/}
                <div className="relative h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#112935] via-transparent to-transparent z-10" />
                  <Image
                    src={project.img}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <span className="px-3 py-1 bg-[#009952] text-white rounded-full text-xs">
                      {getProjectCategory(project.skills)}
                    </span>
                  </div>
                </div>
                {/* Content */}
                <div className="p-6 relative">
                  <h3 className="text-white text-lg mb-2">{project.title}</h3>
                  <p className="text-white/70 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {project.skills
                      ?.split(",")
                      .slice(0, 3)
                      .map((skill: string, idx2: Key | null | undefined) => (
                        <span
                          key={idx2}
                          className="px-2 py-1 bg-[#009952]/20 border border-[#009952]/30 text-[#04e77a] rounded-md text-xs"
                        >
                          {skill.trim()}
                        </span>
                      ))}
                  </div>
                  {project.link && (
                    <Link
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 border border-[#009952] text-[#009952] hover:bg-[#009952] hover:text-white rounded-lg mt-2 transition-all"
                    >
                      <span>
                        {language === "en" ? "View Project" : "عرض المشروع"}
                      </span>
                    </Link>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div
            className="text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-[#009952] hover:text-[#00b35e] transition-colors group"
            >
              <span>
                {language === "en" ? "See all Projects" : "شاهد كل المشاريع"}
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="relative py-20 md:py-28">
        <div className="max-w-[1024px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {blogPosts?.slice(0, 3).map((post, index) => (
              <motion.article
                key={post.id}
                className="group bg-[#112935] border border-white/10 rounded-2xl overflow-hidden hover:border-[#009952] hover:-translate-y-2 transition-all"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ delay: index * 0.1 }}
                layout
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#112935] via-transparent to-transparent z-10" />
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${
                        post.category ===
                        (language === "en" ? "Technology" : "التقنية")
                          ? "bg-[#009952]"
                          : post.category ===
                            (language === "en" ? "UI/UX Design" : "تصميم UI/UX")
                          ? "bg-[#00b4d8]"
                          : post.category ===
                            (language === "en" ? "Business" : "الأعمال")
                          ? "bg-[#ff9500]"
                          : "bg-[#9d4edd]"
                      } text-white`}
                    >
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Meta Info */}
                  <div className="flex items-center gap-4 text-white/60 text-xs mb-3">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-white text-lg mb-2 line-clamp-2 group-hover:text-[#009952] transition-colors">
                    {post.title}
                  </h3>

                  {/* Description */}
                  <p className="text-white/70 text-sm mb-4 line-clamp-3">
                    {post.description}
                  </p>

                  {/* Author */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#04e77a] to-[#009952] flex items-center justify-center">
                        <span className="text-white text-xs font-bold">
                          {post.author
                            .split(" ")
                            .map((n: any[]) => n[0])
                            .join("")}
                        </span>
                      </div>
                      <span className="text-white/80 text-sm">
                        {post.author}
                      </span>
                    </div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="w-8 h-8 rounded-full border border-[#009952] text-[#009952] hover:bg-[#009952] hover:text-white flex items-center justify-center transition-all"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
          <motion.div
            className="text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-[#009952] hover:text-[#00b35e] transition-colors group"
            >
              <span>
                {language === "en" ? "See all Blogs" : "شاهد كل المدونه"}
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative py-20 md:py-28">
        <div className="max-w-[1024px] mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-white/70 mb-2">
              {language === "en" ? "What Our Clients Say" : "آراء عملائنا"}
            </p>
            <h2 className="text-3xl md:text-4xl">
              {language === "en"
                ? "Real Feedback from Real Partners"
                : "تقييمات حقيقية من شركاء حقيقيين"}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              {
                name: "Sarah Johnson",
                role:
                  language === "en"
                    ? "CEO, TechCorp"
                    : "الرئيس التنفيذي - تيك كورب",
                quote:
                  language === "en"
                    ? "Prime Softworks delivered a product that exceeded our expectations. Their attention to detail and professionalism is unmatched."
                    : "برايم سوفت وركس قدمت منتجًا يفوق توقعاتنا، مع دقة غير مسبوقة واحترافية كبيرة.",
              },
              {
                name: "Mohamed Ali",
                role:
                  language === "en"
                    ? "CTO, FinanceHub"
                    : "المدير التقني - فاينانس هب",
                quote:
                  language === "en"
                    ? "The platform they built transformed our business operations. Highly recommend for any serious digital project."
                    : "المنصة التي تم بناؤها غيّرت عمليات شركتنا. أنصح بها لأي مشروع رقمي جاد.",
              },
              {
                name: "Linda Chen",
                role:
                  language === "en"
                    ? "Founder, HealthPlus"
                    : "المؤسسة - هيلث بلس",
                quote:
                  language === "en"
                    ? "Outstanding experience from start to finish. The team was responsive, creative, and delivered on time."
                    : "تجربة رائعة من البداية للنهاية، فريق متجاوب ومبدع والتسليم دائمًا في الموعد.",
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-[rgba(17,41,53,0.5)] border border-white/10 rounded-2xl p-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-10 h-10 rounded-full bg-[#009952]/20 flex items-center justify-center mb-4">
                  <QuoteIcon className="w-5 h-5 text-[#009952]" />
                </div>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#009952] text-[#009952]"
                    />
                  ))}
                </div>
                <p className="text-white/80 mb-6 text-sm leading-relaxed">
                  {testimonial.quote}
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#04e77a] to-[#009952] flex items-center justify-center">
                    <span className="text-white text-sm font-medium">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <p className="text-white text-sm">{testimonial.name}</p>
                    <p className="text-white/60 text-xs">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center gap-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${
                  i === 1 ? "bg-[#009952] w-8" : "bg-white/20"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Mosha */}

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
              className="space-y-6"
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
                className="bg-[rgba(17,41,53,0.8)] border border-white/10 rounded-3xl overflow-hidden shadow-xl"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <iframe
                  title="Prime Softworks Office Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3455.070260359799!2d31.248175076249776!3d30.00613887494305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1458470017cabcbb%3A0x61d06a9572ca698c!2sPrime%20Softworks!5e0!3m2!1sen!2seg!4v1748908711611!5m2!1sen!2seg"
                  width="100%"
                  height="450"
                  frameBorder="0"
                  allowFullScreen
                  aria-hidden="false"
                  tabIndex={0}
                  className="w-full"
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
