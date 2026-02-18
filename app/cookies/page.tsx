"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";

export default function CookiesPage() {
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
      
      <section className="pt-40 pb-16 px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
            <motion.div
             initial={{ opacity: 0, y: -20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-[#05fa88] font-bold text-sm tracking-widest uppercase mb-4"
          >
            {language === "en" ? "Legal" : "قانوني"}
          </motion.div>
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {language === "en" ? "Cookie Policy" : "سياسة ملفات تعريف الارتباط"}
          </motion.h1>
        </div>
      </section>

      <div className="pb-20 px-4 max-w-4xl mx-auto relative z-10">
        <motion.div 
            className="prose prose-invert prose-lg max-w-none space-y-8 text-white/80 bg-[#112935]/50 p-8 md:p-12 rounded-3xl border border-white/10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
        >
          
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">
              {language === "en" ? "What are cookies?" : "ما هي ملفات تعريف الارتباط؟"}
            </h2>
            <p>
              {language === "en"
                ? "Cookies are small text files that are used to store small pieces of information. They are stored on your device when the website is loaded on your browser."
                : "ملفات تعريف الارتباط هي ملفات نصية صغيرة تستخدم لتخزين أجزاء صغيرة من المعلومات. يتم تخزينها على جهازك عند تحميل الموقع على متصفحك."}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">
              {language === "en" ? "How we use cookies" : "كيف نستخدم ملفات تعريف الارتباط"}
            </h2>
            <p>
              {language === "en"
                ? "We use cookies to make our website work correctly, make it more secure, and provide better user experience."
                : "نستخدم ملفات تعريف الارتباط لضمان عمل موقعنا بشكل صحيح، وجعله أكثر أمانًا، وتوفير تجربة مستخدم أفضل."}
            </p>
          </section>
          
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}
