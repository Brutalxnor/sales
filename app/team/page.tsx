"use client";

import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { Users, Code, PenTool, Radio, Linkedin, Twitter, Mail } from "lucide-react";
import Image from "next/image";

export default function TeamPage() {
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
            {language === "en" ? "The Brains Behind" : "العقول المدبرة"}
          </motion.div>
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {language === "en" ? "Meet The Team" : "تعرف على الفريق"}
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-white/70 leading-relaxed max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {language === "en"
              ? "A diverse group of passionate experts working together to build existing digital experiences."
              : "مجموعة متنوعة من الخبراء الشغوفين يعملون معًا لبناء تجارب رقمية استثنائية."}
          </motion.p>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { name: "Ahmed", role: "CTO", icon: Code, color: "from-blue-500 to-cyan-400" },
            { name: "Youssef", role: "Head of Marketing", icon: Radio, color: "from-purple-500 to-pink-500" },
            { name: "Sarah", role: "Lead Designer", icon: PenTool, color: "from-orange-500 to-yellow-500" },
            { name: "Omar", role: "Senior Developer", icon: Code, color: "from-[#009952] to-[#04e77a]" },
          ].map((member, i) => (
            <motion.div
              key={i}
              className="group relative bg-[#112935] border border-white/10 p-8 rounded-3xl text-center hover:border-transparent transition-all overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              {/* Gradient Border on Hover */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#05fa88] to-[#009952] opacity-0 group-hover:opacity-100 transition-opacity -z-10 p-[1px]" />
              <div className="absolute inset-[1px] rounded-[23px] bg-[#112935] -z-10" />

              <div className={`w-32 h-32 mx-auto bg-gradient-to-br ${member.color} rounded-full flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 transition-transform duration-500`}>
                 <member.icon className="w-14 h-14 text-white drop-shadow-md" />
              </div>
              
              <h3 className="text-2xl font-bold mb-2 group-hover:text-[#05fa88] transition-colors">{member.name}</h3>
              <p className="text-white/60 text-sm mb-6 uppercase tracking-wider font-medium">{member.role}</p>
              
              <div className="flex justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0">
                  <a href="#" className="text-white/40 hover:text-white transition-colors"><Linkedin size={20} /></a>
                  <a href="#" className="text-white/40 hover:text-white transition-colors"><Twitter size={20} /></a>
                  <a href="#" className="text-white/40 hover:text-white transition-colors"><Mail size={20} /></a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
