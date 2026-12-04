
import React, { useEffect, useState, useCallback } from "react";
import { ArrowDown, ArrowRight, CheckCircle2 } from "lucide-react";

const FEATURED_ITEMS = [
  {
    id: 1,
    imageTitle: "Ethio Telecom Franchised Services",
    imageDescription:
      "Access reliable telecom services through our nationwide network of authorized outlets.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToNed4Ndn1ykuPKUPRxN0-5EmC5lCoG_Djimp8y6oTdA&s",
  },
  {
    id: 2,
    imageTitle: "Telebirr Digital Payments",
    imageDescription:
      "Experience fast, secure, and convenient digital payments and financial services.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=2000&q=85",
  },
  {
    id: 3,
    imageTitle: "Next Generation Connectivity",
    imageDescription:
      "Enjoy reliable high-speed internet and advanced connectivity solutions.",
    image:
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=2000&q=85",
  },
  {
    id: 4,
    imageTitle: "Enterprise Digital Solutions",
    imageDescription:
      "Empowering businesses with cloud hosting and managed network services.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2000&q=85",
  },
  {
    id: 5,
    imageTitle: "Smart Mobile Services",
    imageDescription:
      "Discover mobile services, flexible data packages, and digital experiences.",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=2000&q=85",
  },
];

export default function HeroSection({
  items = FEATURED_ITEMS,
  autoPlayMs = 5000,
}) {
  const slides = items.slice(0, 5);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const current = slides[activeIndex];

  const goTo = useCallback(
    (index) => {
      if (!slides.length) return;
      setActiveIndex((index + slides.length) % slides.length);
    },
    [slides.length]
  );

  const nextSlide = useCallback(() => {
    goTo(activeIndex + 1);
  }, [activeIndex, goTo]);

  const previousSlide = useCallback(() => {
    goTo(activeIndex - 1);
  }, [activeIndex, goTo]);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, autoPlayMs);

    return () => clearInterval(timer);
  }, [isPaused, slides.length, autoPlayMs]);

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") nextSlide();
    if (e.key === "ArrowLeft") previousSlide();
  };

  if (!current) return null;

  return (
    

<section
  id="home"
  aria-label="Hidasie Telecom featured services"
  aria-roledescription="carousel"
  tabIndex={0}
  onKeyDown={handleKeyDown}
  onMouseEnter={() => setIsPaused(true)}
  onMouseLeave={() => setIsPaused(false)}
  onFocus={() => setIsPaused(true)}
  onBlur={(e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsPaused(false);
    }
  }}
  className="
    relative isolate w-full overflow-hidden
    bg-[#0358A1] text-white
    min-h-[600px]
    lg:min-h-[calc(100svh-80px)]
    xl:min-h-[calc(100svh-80px)]
    2xl:min-h-[calc(100svh-80px)]
    focus:outline-none
  "
>
  {/* BACKGROUND IMAGE SLIDES */}
  {slides.map((item, index) => (
    <div
      key={item.id}
      aria-hidden="true"
      className={`
        absolute inset-0
        transition-opacity duration-[1500ms] ease-in-out
        ${index === activeIndex ? "opacity-100" : "opacity-0"}
      `}
    >
      <img
        src={item.image}
        alt={item.imageDescription}
        className="
          absolute inset-0 h-full w-full
          object-cover
          object-[65%_center]
          sm:object-[70%_center]
          lg:object-center
          transition-transform duration-[6000ms] ease-out
        "
        style={{
          transform:
            index === activeIndex ? "scale(1.06)" : "scale(1)",
        }}
      />
    </div>
  ))}

  {/* BLUE GRADIENT OVERLAY */}
  <div
    aria-hidden="true"
    className="
      pointer-events-none absolute inset-0 z-[1]
      bg-gradient-to-b
      from-[#0358A1]/90
      via-[#0358A1]/70
      to-[#0358A1]/90
      md:bg-gradient-to-r
      md:from-[#0358A1]
      md:via-[#0358A1]/80
      md:via-50%
      md:to-transparent
    "
  />

  {/* IMAGE BLENDING */}
  <div
    aria-hidden="true"
    className="
      pointer-events-none absolute inset-0 z-[1]
      bg-gradient-to-r
      from-transparent
      via-[#0358A1]/20
      to-transparent
    "
  />

  {/* TOP AND BOTTOM CONTRAST */}
  <div
    aria-hidden="true"
    className="
      pointer-events-none absolute inset-0 z-[1]
      bg-gradient-to-b
      from-black/10 via-transparent to-black/20
    "
  />

  {/* MAIN CONTENT */}
  <div
    className="
  relative z-10 flex min-h-[inherit] items-center
  -translate-y-3
  px-4 py-10
  sm:px-8 sm:py-12
  md:px-10 md:py-10
  lg:-translate-y-5 lg:px-12 lg:py-6
  xl:-translate-y-6 xl:px-16 xl:py-8
  2xl:-translate-y-8 2xl:px-24 2xl:py-10
  min-[1920px]:px-32
"
  >
    <div
      className="
        w-full max-w-xl
        md:max-w-[620px]
        lg:max-w-[55%]
        xl:max-w-[650px]
        2xl:max-w-[780px]
        min-[1920px]:max-w-[900px]
      "
    >
      {/* BADGE */}
      <div
        className="
  hero-animate hero-delay-1
  inline-flex items-center gap-2
  px-3 py-1 rounded-full
  bg-white/10 backdrop-blur-sm
  border border-white/30
  text-[10px] sm:text-xs
  font-semibold text-white
  tracking-wide uppercase
  mb-3 sm:mb-4 lg:mb-3
"
      >
        <span className="w-2 h-2 shrink-0 rounded-full bg-[#FBA71C] animate-pulse" />
        Ethiopia's Leading Telecom Partner
      </div>

      {/* HEADING */}
      <h1
        className="
  hero-animate hero-delay-2
  max-w-[900px]
  text-3xl leading-tight
  font-extrabold tracking-tight
  text-white drop-shadow-md
  sm:text-4xl md:text-5xl
  lg:text-[42px] lg:leading-[1.1]
  xl:text-5xl 2xl:text-7xl
  min-[1920px]:text-8xl
"
      >
        Get where you're going with{" "}
        <span className="text-[#FBA71C]">
          Hidasie Telecom
        </span>
      </h1>

      {/* DESCRIPTION */}
      <p
        className="
  hero-animate hero-delay-3
  mt-3 max-w-[720px]
  text-sm leading-relaxed
  font-medium text-white/90
  sm:mt-4 sm:text-base
  lg:mt-3 lg:text-[15px]
  xl:text-base 2xl:text-xl
"
      >
        We are at the forefront of revolutionizing nationwide
        telecom accessibility. Delivering official franchised
        ethio telecom services, digital vouchers, electronics,
        and smart utility solutions across 800+ branches
        throughout Ethiopia.
      </p>

      {/* CTA BUTTONS */}
      <div
       className="
  hero-animate hero-delay-4
  mt-5 flex flex-col gap-3 w-full
  sm:mt-6 sm:w-auto
  sm:flex-row sm:flex-wrap
  sm:items-center sm:gap-4
  lg:mt-5
"
      >
        <a
          href="#solutions"
          className="
            w-full sm:w-auto
            px-6 py-3
            lg:px-6 lg:py-2.5
            rounded-xl
            text-sm font-bold
            text-[#024A83]
            bg-[#FBA71C]
            hover:bg-[#D98A10]
            hover:text-white
            shadow-lg transition duration-300
            text-center
            flex items-center justify-center gap-2
            active:scale-95
          "
        >
          Check Our Services
          <ArrowDown size={16} />
        </a>

        <a
          href="#about"
          className="
            w-full sm:w-auto
            px-6 py-3
            lg:px-6 lg:py-2.5
            rounded-xl
            text-sm font-semibold
            text-white
            bg-white/10
            hover:bg-white/20
            border border-white/40
            backdrop-blur-sm
            transition duration-300
            text-center
            flex items-center justify-center gap-3
            active:scale-95
          "
        >
          <span
            className="
              inline-flex w-7 h-7 shrink-0
              rounded-full
              bg-[#FBA71C]
              text-[#024A83]
              items-center justify-center
            "
          >
            <ArrowRight size={13} />
          </span>
          Watch Overview
        </a>
      </div>

      {/* TRUST INDICATORS */}
      <div
        className="
  hero-animate hero-delay-5
  mt-5 pt-4 border-t border-white/25
  w-full flex flex-col items-start gap-3
  text-xs text-white/90
  sm:mt-6 sm:pt-5
  sm:flex-row sm:flex-wrap
  sm:items-center sm:gap-6
  lg:mt-5 lg:pt-4 lg:text-xs
"
      >
        <div className="flex items-center gap-2">
          <CheckCircle2
            size={18}
            className="shrink-0 text-[#FBA71C]"
          />
          Authorized Master Agent
        </div>

        <div className="flex items-center gap-2">
          <CheckCircle2
            size={18}
            className="shrink-0 text-[#FBA71C]"
          />
          Nationwide Infrastructure
        </div>
      </div>
    </div>
  </div>

  {/* RIGHT SIDE IMAGE DETAILS */}
  <div
    key={`details-${current.id}`}
    aria-live="polite"
    className="
      hidden lg:block
      absolute bottom-20 right-8
      z-10 max-w-[280px]
      animate-[heroFadeIn_700ms_ease-out]
      text-right
      xl:right-12 xl:max-w-[350px]
      2xl:right-20 2xl:max-w-[480px]
      min-[1920px]:right-32
      min-[1920px]:max-w-[550px]
    "
  >
    <h2
      className="
        text-lg font-bold tracking-wide
        text-white drop-shadow-lg
        xl:text-2xl
        2xl:text-4xl
        min-[1920px]:text-5xl
      "
    >
      {current.imageTitle}
    </h2>

    <p
      className="
        mt-2 text-xs leading-relaxed
        text-white drop-shadow-md
        xl:text-base
        2xl:text-lg
        min-[1920px]:text-xl
      "
    >
      {current.imageDescription}
    </p>
  </div>

  {/* SLIDE NAVIGATION */}
  {slides.length > 1 && (
    <div
      className="
        absolute bottom-4
        left-1/2 -translate-x-1/2
        z-20 flex items-center gap-3
        sm:left-auto sm:right-8 sm:translate-x-0
        lg:right-12
        2xl:right-20
      "
    >
      <div
        className="flex items-center gap-2"
        role="group"
        aria-label="Choose featured slide"
      >
        {slides.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`Show slide ${index + 1}`}
            aria-current={
              index === activeIndex ? "true" : undefined
            }
            className={`
              h-2 rounded-full transition-all duration-300
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#FBA71C]
              focus-visible:ring-offset-2
              focus-visible:ring-offset-[#0358A1]
              ${
                index === activeIndex
                  ? "w-8 bg-white"
                  : "w-2 bg-white/50 hover:bg-white"
              }
            `}
          />
        ))}
      </div>
    </div>
  )}
</section>


  );
}
