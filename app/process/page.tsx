"use client";

import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { Search, PenTool, Code2, TestTube2, Rocket, ArrowDown } from "lucide-react";

export default function ProcessPage() {
  const { language } = useLanguage();

  const steps = [
    {
      icon: Search,
      title: language === "en" ? "Discovery" : "الاستكشاف",
      desc: language === "en"
        ? "We start by understanding your business goals and requirements to build a solid foundation."
        : "نبدأ بفهم أهداف عملك ومتطلباتك لبناء أساس متين."
    },
    {
      icon: PenTool,
      title: language === "en" ? "Design" : "التصميم",
      desc: language === "en"
        ? "Our designers create intuitive, user-centric interfaces that align with your brand identity."
        : "يقوم مصممونا بإنشاء واجهات بديهية تركز على المستخدم وتتوافق مع هوية علامتك التجارية."
    },
    {
      icon: Code2,
      title: language === "en" ? "Development" : "التطوير",
      desc: language === "en"
        ? "We build scalable, high-performance solutions using the latest technologies and best practices."
        : "نقوم ببناء حلول قابلة للتوسع وعالية الأداء باستخدام أحدث التقنيات وأفضل الممارسات."
    },
    {
      icon: TestTube2,
      title: language === "en" ? "Testing" : "الاختبار",
      desc: language === "en"
        ? "Rigorous testing ensures your product is bug-free, secure, and ready for launch."
        : "تضمن عمليات الاختبار الصارمة أن منتجك خالٍ من الأخطاء وآمن وجاهز للإطلاق."
    },
    {
      icon: Rocket,
      title: language === "en" ? "Deployment" : "الإطلاق",
      desc: language === "en"
        ? "We handle the deployment process and provide ongoing support to ensure smooth operation."
        : "نتولى عملية الإطلاق ونقدم دعمًا مستمرًا لضمان التشغيل السلس."
    }
  ];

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

      <section className="pt-40 pb-20 px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
            <motion.div
             initial={{ opacity: 0, y: -20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-[#05fa88] font-bold text-sm tracking-widest uppercase mb-4"
          >
            {language === "en" ? "How We Work" : "كيف نعمل"}
          </motion.div>
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {language === "en" ? "Our Process" : "عمليتنا"}
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-white/70 leading-relaxed max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {language === "en"
              ? "A streamlined workflow ensuring transparency, quality, and timely delivery."
              : "سير عمل مبسط يضمن الشفافية والجودة والتسليم في الوقت المحدد."}
          </motion.p>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {steps.map((step, i) => (
              <div key={i} className="relative">
                {/* Connecting Line */}
                {i !== steps.length - 1 && (
                    <div className="absolute left-10 md:left-[3.25rem] top-24 bottom-[-2rem] w-[2px] bg-gradient-to-b from-[#009952] to-transparent z-0 opacity-30" />
                )}

                <motion.div
                  className="relative z-10 flex gap-6 md:gap-10 items-start bg-[#112935] border border-white/10 p-8 rounded-3xl hover:border-[#009952] transition-colors shadow-lg"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="w-20 h-20 flex-shrink-0 bg-[#009952]/10 rounded-2xl flex items-center justify-center border border-[#009952]/20 shadow-[0_0_20px_rgba(0,153,82,0.15)]">
                    <step.icon className="w-9 h-9 text-[#05fa88]" />
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-3 flex items-center gap-4">
                      {step.title}
                      <span className="text-white/20 text-lg font-mono">STEP 0{i + 1}</span>
                    </h3>
                    <p className="text-white/70 leading-relaxed text-lg">{step.desc}</p>
                  </div>
                </motion.div>
                
                {i !== steps.length - 1 && (
                    <div className="flex justify-center my-4 md:hidden">
                        <ArrowDown className="text-white/20 animate-bounce" />
                    </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
