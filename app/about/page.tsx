"use client";

import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { Building2, Target, Lightbulb, Trophy, Users, History } from "lucide-react";

export default function AboutPage() {
  const { language } = useLanguage();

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
            {language === "en" ? "Since 2012" : "منذ ٢٠١٢"}
          </motion.div>
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {language === "en" ? "We Are Prime Softworks" : "نحن برايم سوفت وركس"}
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-white/70 leading-relaxed max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {language === "en"
              ? "Egypt's premier software house, crafting digital masterpieces that redefine industries and empower businesses."
              : "شركة البرمجيات الرائدة في مصر، نصنع روائع رقمية تعيد تعريف الصناعات وتمكن الشركات."}
          </motion.p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
                { label: language === "en" ? "Projects Delivered" : "مشروع تم تسليمه", value: "200+" },
                { label: language === "en" ? "Happy Clients" : "عميل سعيد", value: "150+" },
                { label: language === "en" ? "Team Members" : "عضو في الفريق", value: "50+" },
                { label: language === "en" ? "Years Experience" : "سنوات خبرة", value: "12+" },
            ].map((stat, i) => (
                <div key={i} className="text-center">
                    <div className="text-4xl md:text-5xl font-bold text-[#05fa88] mb-2">{stat.value}</div>
                    <div className="text-white/60 text-sm md:text-base">{stat.label}</div>
                </div>
            ))}
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: History,
              title: language === "en" ? "Our History" : "تاريخنا",
              desc: language === "en"
                ? "Started as a small passionate team, we've grown into a full-scale digital powerhouse, trusted by global brands."
                : "بدأنا كفريق صغير شغوف، ونمونا لنصبح قوة رقمية شاملة، تحظى بثقة العلامات التجارية العالمية."
            },
            {
              icon: Target,
              title: language === "en" ? "Our Mission" : "مهمتنا",
              desc: language === "en"
                ? "To bridge the gap between complex technology and user-friendly solutions, enabling growth for our partners."
                : "سد الفجوة بين التكنولوجيا المعقدة والحلول سهلة الاستخدام، مما يتيح النمو لشركائنا."
            },
            {
              icon: Lightbulb,
              title: language === "en" ? "Our Vision" : "رؤيتنا",
              desc: language === "en"
                ? "To be the catalyst for digital innovation in the MENA region, setting new standards for software excellence."
                : "أن نكون المحفز للابتكار الرقمي في منطقة الشرق الأوسط وشمال أفريقيا، واضعين معايير جديدة للتميز البرمجي."
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              className="bg-[#112935] border border-white/10 p-10 rounded-3xl hover:border-[#009952] hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#009952]/10 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-[#009952]/20 transition-colors" />
              <div className="w-16 h-16 bg-[#009952]/10 rounded-2xl flex items-center justify-center mb-8 border border-[#009952]/20 text-[#05fa88]">
                  <item.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-white/70 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
