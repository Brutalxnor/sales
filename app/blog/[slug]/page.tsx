"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, ArrowLeft, Share2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function BlogPost() {
  const { language } = useLanguage();
  const params = useParams();
  // Decode the slug to handle Arabic characters or special symbols
  const slug = decodeURIComponent(params.slug as string);
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("blogs")
        .select("*")
        .eq("slug", slug)
        .single();
      
      console.log('Fetching slug:', slug);
      console.log('Supabase Data:', data);
      console.log('Supabase Error:', error);

      if (data) {
        setPost({
          id: data.id,
          title: language === "en" ? data.title_en : data.title_ar,
          description:
            language === "en" ? data.description_en : data.description_ar,
          category: language === "en" ? data.category_en : data.category_ar,
          image: data.image,
          date: new Date(data.created_at).toLocaleDateString(
            language === "en" ? "en-US" : "ar-EG",
            { year: "numeric", month: "short", day: "numeric" }
          ),
          readTime: language === "en" ? data.read_time_en : data.read_time_ar,
          author: data.author || (language === "en" ? "Admin" : "أدمن"),
          slug: data.slug,
          content: language === "en" ? data.content_en : data.content_ar || (language === 'en' ? data.description_en : data.description_ar), // Fallback to description if content missing
        });
      }
      setLoading(false);
    };

    if (slug) {
      fetchPost();
    }
  }, [slug, language]);

  if (loading) {
     return (
      <div className="min-h-screen bg-[#000319] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#CBACF9] border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-[#000319] text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl mb-4">
            {language === "en" ? "Post Not Found" : "المقال غير موجود"}
          </h1>
          <Link
            href="/blog"
            className="text-[#009952] hover:text-[#00b35e] transition-colors"
          >
            {language === "en" ? "← Back to Blog" : "← العودة للمدونة"}
          </Link>
        </div>
      </div>
    );
  }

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
          backgroundImage: "url('/blogg.png')",
          backgroundSize: "100% 100%",
          backgroundPosition: "top center",
          backgroundRepeat: "no-repeat",
        }}
      />

      <Header />

      {/* Back Button */}
      <section className="pt-32 pb-8">
        <div className="max-w-[900px] mx-auto px-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[#009952] hover:text-[#00b35e] transition-colors mb-8"
          >
            <ArrowLeft className={`w-5 h-5 ${language === 'ar' ? 'rotate-180' : ''}`} />
            <span>{language === "en" ? "Back to Blog" : "العودة للمدونة"}</span>
          </Link>
        </div>
      </section>

      {/* Article Header */}
      <article className="pb-16">
        <div className="max-w-[900px] mx-auto px-4">
          {/* Category Badge */}
          <motion.div
            className="inline-block mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span
              className={`px-4 py-2 rounded-full text-sm ${
                post.category === (language === "en" ? "Technology" : "التقنية")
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
          </motion.div>

          {/* Title */}
          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            {post.title}
          </motion.h1>

          {/* Meta Info */}
          <motion.div
            className="flex flex-wrap items-center gap-6 text-white/60 mb-8 pb-8 border-b border-white/10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#04e77a] to-[#009952] flex items-center justify-center">
                <span className="text-white text-sm font-bold">
                  {post.author
                    .split(" ")
                    .map((n: string) => n[0])
                    .join("")}
                </span>
              </div>
              <span className="text-white">{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{post.readTime}</span>
            </div>
            <button className="ml-auto flex items-center gap-2 px-4 py-2 border border-[#009952] text-[#009952] hover:bg-[#009952] hover:text-white rounded-lg transition-all">
              <Share2 className="w-4 h-4" />
              <span>{language === "en" ? "Share" : "مشاركة"}</span>
            </button>
          </motion.div>

          {/* Featured Image */}
          <motion.div
            className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Image
              src={post.image || '/imgBlog1.png'}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 900px) 100vw, 900px"
              priority
            />
          </motion.div>

          {/* Article Content */}
          <motion.div
            className="prose prose-invert prose-lg max-w-none mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            dangerouslySetInnerHTML={{ __html: post.content }}
            style={{
              fontSize: "1.125rem",
              lineHeight: "1.75",
              color: "rgba(255, 255, 255, 0.9)",
            }}
          />

          {/* Share Section */}
          <motion.div
            className="bg-[rgba(17,41,53,0.6)] backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h3 className="text-2xl font-bold mb-4">
              {language === "en" ? "Found this helpful?" : "وجدت هذا مفيدًا؟"}
            </h3>
            <p className="text-white/70 mb-6">
              {language === "en"
                ? "Share it with your network!"
                : "شاركه مع شبكتك!"}
            </p>
            <button className="px-8 py-3 bg-[#009952] hover:bg-[#00b35e] text-white rounded-lg transition-all hover:shadow-lg hover:shadow-[#009952]/50 hover:-translate-y-1">
              <Share2 className="w-5 h-5 inline mr-2" />
              {language === "en" ? "Share Article" : "مشاركة المقال"}
            </button>
          </motion.div>
        </div>
      </article>

      <Footer />
    </div>
  );
}
