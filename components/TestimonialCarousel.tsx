import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const TestimonialCarousel = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const animationId = useRef<number>(0);
  const scrollPosition = useRef(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const cloneItems = () => {
      const originalItems = Array.from(scrollContainer.children);
      originalItems.forEach((item) => {
        const clone = item.cloneNode(true);
        scrollContainer.appendChild(clone);
      });
    };

    const scroll = () => {
      if (isDragging.current) {
        animationId.current = requestAnimationFrame(scroll);
        return;
      }

      const totalWidth = scrollContainer.scrollWidth;
      const containerWidth = scrollContainer.offsetWidth;

      if (totalWidth <= containerWidth) {
        animationId.current = requestAnimationFrame(scroll);
        return;
      }

      scrollPosition.current += 0.5;

      if (scrollPosition.current >= totalWidth / 2) {
        scrollPosition.current = 0;
      }

      scrollContainer.style.transform = `translateX(-${scrollPosition.current}px)`;
      animationId.current = requestAnimationFrame(scroll);
    };

    const startAnimation = () => {
      cloneItems();

      setTimeout(() => {
        const totalWidth = scrollContainer.scrollWidth;
        const containerWidth = scrollContainer.offsetWidth;

        if (totalWidth > containerWidth) {
          setIsReady(true);
          animationId.current = requestAnimationFrame(scroll);
        } else {
          setTimeout(() => {
            if (scrollContainer.scrollWidth > scrollContainer.offsetWidth) {
              setIsReady(true);
              animationId.current = requestAnimationFrame(scroll);
            }
          }, 100);
        }
      }, 50);
    };

    const handleMouseEnter = () => {
      cancelAnimationFrame(animationId.current);
    };

    const handleMouseLeave = () => {
      if (isReady) {
        animationId.current = requestAnimationFrame(scroll);
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      isDragging.current = true;
      startX.current = e.pageX - scrollContainer.offsetLeft;
      scrollLeft.current = scrollPosition.current;
      scrollContainer.style.transition = "none";
      document.body.style.userSelect = "none";
    };

    const handleMouseUp = () => {
      isDragging.current = false;
      scrollContainer.style.transition = "transform 0.3s ease";
      document.body.style.userSelect = "";
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      e.preventDefault();
      const x = e.pageX - scrollContainer.offsetLeft;
      const walk = x - startX.current;
      scrollPosition.current = scrollLeft.current - walk;

      const maxScroll = scrollContainer.scrollWidth / 2;
      if (scrollPosition.current < 0)
        scrollPosition.current = maxScroll - Math.abs(scrollPosition.current);
      if (scrollPosition.current > maxScroll)
        scrollPosition.current = scrollPosition.current - maxScroll;

      scrollContainer.style.transform = `translateX(-${scrollPosition.current}px)`;
    };

    scrollContainer.addEventListener("mouseenter", handleMouseEnter);
    scrollContainer.addEventListener("mouseleave", handleMouseLeave);
    scrollContainer.addEventListener("mousedown", handleMouseDown);
    scrollContainer.addEventListener("mouseup", handleMouseUp);
    scrollContainer.addEventListener("mouseleave", handleMouseUp);
    scrollContainer.addEventListener("mousemove", handleMouseMove);

    startAnimation();

    return () => {
      cancelAnimationFrame(animationId.current);
      scrollContainer.removeEventListener("mouseenter", handleMouseEnter);
      scrollContainer.removeEventListener("mouseleave", handleMouseLeave);
      scrollContainer.removeEventListener("mousedown", handleMouseDown);
      scrollContainer.removeEventListener("mouseup", handleMouseUp);
      scrollContainer.removeEventListener("mouseleave", handleMouseUp);
      scrollContainer.removeEventListener("mousemove", handleMouseMove);
      document.body.style.userSelect = "";
    };
  }, [isReady]);

  const testimonials = [
    {
      name: "Eduardo C.",
      image: "/avatars/avatar12.jpg",
      text: "I closed my first deal for $3,552 (35% upfront, $1,776). It feels poetic. This wouldn't have happened without this amazing community.",
    },
    {
      name: "Bruce M.",
      image: "/avatars/avatar2.jpg",
      text: "$12K November - Cold Email Systems. I managed to close off November with $12K and a few deals pending which are almost certain to close in December.",
    },
    {
      name: "Kevin M.",
      image: "/avatars/avatar3.jpg",
      text: "Huge client incoming (€6700). We've landed some smaller clients that we managed to upsell into retaining us, but now we've landed a potential big fish.",
    },
    {
      name: "Saad B.",
      image: "/avatars/avatar4.jpg",
      text: "Officially $80K month as a one-man agency! First time seeing this much in a month in Stripe which feels great!",
    },
    {
      name: "Nick L.",
      image: "/avatars/avatar5.jpg",
      text: "Just hit $25K this month using the exact framework from the playbook. I had zero AI experience before this!",
    },
    {
      name: "Michael R.",
      image: "/avatars/avatar11.jpg",
      text: "Built my first AI tool in 2 weeks and already have 3 paying customers at $49/month each. This system works!",
    },
    {
      name: "Sarah K.",
      image: "/avatars/avatar7.jpg",
      text: "Started from scratch 3 months ago and just crossed $5K MRR. The section on user acquisition was absolutely gold.",
    },
    {
      name: "Leila W.",
      image: "/avatars/avatar8.jpg",
      text: "My AI writing assistant now has 200+ subscribers. Couldn't have built this without the technical shortcuts in the playbook.",
    },
    {
      name: "Scott H.",
      image: "/avatars/avatar9.jpg",
      text: "Launched my AI analytics tool last month - already at $3.2K MRR! The pricing strategy section alone was worth 10x the cost.",
    },
    {
      name: "Robert J.",
      image: "/avatars/avatar10.jpg",
      text: "Followed the system exactly and went from idea to launched product in 10 days. Already have 7 paying customers!",
    },
  ];

  return (
    <section className="py-16 bg-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <div className="inline-block bg-blue-50 px-6 py-2 rounded-full mb-6 border-b-4 border-blue-500">
            <span className="text-blue-800 font-bold">SUCCESS STORIES</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            From Our Community
          </h2>
        </div>

        <div className="overflow-hidden">
          <div
            ref={scrollRef}
            className="flex py-4 cursor-grab"
            style={{ willChange: "transform" }}
          >
            {testimonials.map((item, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[350px] mx-4 bg-white p-6 rounded-lg shadow-md"
              >
                <div className="flex items-center mb-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden mr-3">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={48}
                      height={48}
                      objectFit="cover"
                    />
                  </div>
                  <div className="font-semibold text-gray-800">{item.name}</div>
                </div>
                <p className="text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;
