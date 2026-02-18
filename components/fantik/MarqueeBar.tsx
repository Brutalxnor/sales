"use client";

export default function MarqueeBar() {
  const text =
    "PRIME SOFTWORKS® — BRANDING, WEB & MOTION — AWARD WINNING STUDIO® — ";

  return (
    <div className="fixed bottom-0 left-0 w-full h-[28px] bg-white/[3] border-t border-black z-[9000] overflow-hidden flex items-center backdrop-blur-sm">
      <div className="flex animate-marquee whitespace-nowrap">
        {Array(20)
          .fill(text)
          .map((t, i) => (
            <span
              key={i}
              className="text-[10px] font-normal text-black uppercase tracking-[0.2em] mx-6 font-mono"
            >
              {t}
            </span>
          ))}
      </div>
    </div>
  );
}
