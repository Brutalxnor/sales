"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";

export default function TermsPage() {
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
            {language === "en" ? "Terms of Service" : "شروط الخدمة"}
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
          <p className="text-[#05fa88] font-medium">
            {language === "en" 
              ? "Last updated: January 2025" 
              : "آخر تحديث: يناير 2025"}
          </p>
          
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">
              {language === "en" ? "1. Agreement to Terms" : "1. الموافقة على الشروط"}
            </h2>
            <p>
              {language === "en"
                ? "By accessing or using our services, you agree to be bound by these Terms of Service and all applicable laws and regulations."
                : "من خلال الوصول إلى خدماتنا أو استخدامها، فإنك توافق على الالتزام بشروط الخدمة هذه وجميع القوانين واللوائح المعمول بها."}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">
              {language === "en" ? "2. Intelectual Property" : "2. الملكية الفكرية"}
            </h2>
            <p>
              {language === "en"
                ? "The Service and its original content, features and functionality are and will remain the exclusive property of Prime Softworks and its licensors."
                : "تظل الخدمة ومحتواها الأصلي وميزاتها ووظائفها ملكية حصرية لشركة برايم سوفت وركس ومرخصيها."}
            </p>
          </section>
          
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}
