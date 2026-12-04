
import React, { useEffect, useState, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Wallet,
  Smartphone,
  Sparkles,
  Wrench,
  Store,
  MapPin,
  Clock,
  Users,
  ShieldCheck,
  Zap,
} from "lucide-react";

/* =========================================
   FEATURED SERVICES
========================================= */

const FEATURED_ITEMS = [
  {
    id: 1,
    imageTitle: "Telebirr Wallet Master Agent",
    imageDescription:
      "Access convenient digital financial services through our nationwide Telebirr master agent network.",
    category: "DIGITAL FINANCIAL SERVICES",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=85",
    background:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=85",
    icon: Wallet,
    iconColor: "text-emerald-400",
    metric: "Digital payments",
    metricDescription: "Fast and convenient wallet services",
    feature: "Telebirr Master Agent",
    tag: "Digital Finance",
    number: "01",
  },
  {
    id: 2,
    imageTitle: "EVD Voucher Distribution",
    imageDescription:
      "Reliable electronic voucher distribution, helping customers access airtime and telecom services across Ethiopia.",
    category: "ELECTRONIC VOUCHER DISTRIBUTION",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1400&q=85",
    background:
      "https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=1800&q=85",
    icon: Smartphone,
    iconColor: "text-sky-400",
    metric: "Nationwide distribution",
    metricDescription: "Accessible electronic airtime vouchers",
    feature: "EVD Distribution",
    tag: "Telecom Services",
    number: "02",
  },
  {
    id: 3,
    imageTitle: "Professional Cleaning Service",
    imageDescription:
      "Professional cleaning solutions designed to create clean, comfortable, and welcoming environments.",
    category: "CLEANING SERVICES",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1400&q=85",
    background:
      "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1800&q=85",
    icon: Sparkles,
    iconColor: "text-cyan-400",
    metric: "Professional care",
    metricDescription: "Reliable cleaning and maintenance",
    feature: "Cleaning Solutions",
    tag: "Facility Services",
    number: "03",
  },
  {
    id: 4,
    imageTitle: "Garage and Automotive Service",
    imageDescription:
      "Dependable garage services and vehicle maintenance solutions delivered with professional care.",
    category: "GARAGE SERVICES",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1400&q=85",
    background:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1800&q=85",
    icon: Wrench,
    iconColor: "text-orange-400",
    metric: "Automotive solutions",
    metricDescription: "Vehicle maintenance and garage support",
    feature: "Garage Services",
    tag: "Automotive Services",
    number: "04",
  },
  {
    id: 5,
    imageTitle: "Ethio Telecom Franchise Shop",
    imageDescription:
      "Official franchised Ethio Telecom services through more than 800 shops serving customers throughout Ethiopia.",
    category: "ETHIO TELECOM FRANCHISE",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=85",
    background:
      "https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=1800&q=85",
    icon: Store,
    iconColor: "text-amber-400",
    metric: "800+ shops",
    metricDescription: "Serving customers across Ethiopia",
    feature: "Nationwide Franchise Network",
    tag: "Franchise Network",
    number: "05",
  },
];

/* =========================================
   ANIMATION VARIANTS
========================================= */

const imageVariants = {
  initial: {
    opacity: 0,
    scale: 1.08,
  },
  animate: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    scale: 1.04,
    transition: {
      duration: 0.5,
      ease: "easeInOut",
    },
  },
};

const cardVariants = {
  initial: {
    opacity: 0,
    x: -35,
    y: 10,
  },
  animate: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    x: -20,
    transition: {
      duration: 0.3,
    },
  },
};

const notificationVariants = {
  initial: {
    opacity: 0,
    x: 30,
    scale: 0.95,
  },
  animate: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      delay: 0.15,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    x: 20,
    transition: {
      duration: 0.3,
    },
  },
};

/* =========================================
   HERO SECTION
========================================= */

export default function HeroSection({
  items = FEATURED_ITEMS,
  autoPlayMs = 5500,
}) {
  const slides = items.slice(0, 5);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const reduceMotion = useReducedMotion();

  const current = slides[activeIndex];

  const goTo = useCallback(
    (index) => {
      if (!slides.length) return;

      setActiveIndex(
        (index + slides.length) % slides.length
      );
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
    if (isPaused || reduceMotion || slides.length <= 1) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, autoPlayMs);

    return () => clearInterval(timer);
  }, [isPaused, reduceMotion, slides.length, autoPlayMs]);

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") nextSlide();
    if (e.key === "ArrowLeft") previousSlide();
  };

  if (!current) return null;

  const CurrentIcon = current.icon;

  return (
    <section
      id="home"
      aria-label="Hidasie Telecom featured services"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsPaused(false);
        }
      }}
      className="
        relative isolate w-full overflow-hidden
        bg-[#0358A1] text-white
        min-h-[650px]
        lg:min-h-[calc(100svh-80px)]
        xl:min-h-[calc(100svh-80px)]
        2xl:min-h-[calc(100svh-80px)]
        focus:outline-none
      "
    >
      {/* =====================================
          ORIGINAL BLUE BACKGROUND
      ===================================== */}

      <div className="absolute inset-0 bg-[#0358A1]" />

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

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 z-[1]
          bg-gradient-to-b
          from-black/10 via-transparent to-black/20
        "
      />

      {/* =====================================
          MAIN HERO LAYOUT
      ===================================== */}

      <div
        className="
          relative z-10 mx-auto grid w-full
          max-w-[1920px]
          grid-cols-1 items-center
          gap-8 px-4 py-12
          sm:px-8 md:px-10
          lg:min-h-[inherit]
          lg:grid-cols-12
          lg:gap-6 lg:px-12 lg:py-8
          xl:px-16
          2xl:px-24
        "
      >
        {/* =================================
            LEFT SIDE - ORIGINAL STATIC CONTENT
        ================================= */}

        <div
          className="
            relative z-20
            w-full max-w-xl
            md:max-w-[620px]
            lg:col-span-5
            lg:max-w-[650px]
            2xl:max-w-[780px]
          "
        >
          {/* BADGE */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="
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
          </motion.div>

          {/* HEADING */}
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="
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
          </motion.h1>

          {/* DESCRIPTION */}
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="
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
          </motion.p>

          {/* CTA BUTTONS */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="
              mt-5 flex flex-col gap-3 w-full
              sm:mt-6 sm:w-auto
              sm:flex-row sm:flex-wrap
              sm:items-center sm:gap-4
              lg:mt-5
            "
          >
            <motion.a
              href="#solutions"
              whileHover={reduceMotion ? {} : { y: -3, scale: 1.02 }}
              whileTap={reduceMotion ? {} : { scale: 0.96 }}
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
              "
            >
              Check Our Services
              <ArrowDown size={16} />
            </motion.a>

            <motion.a
              href="#about"
              whileHover={reduceMotion ? {} : { y: -3, scale: 1.02 }}
              whileTap={reduceMotion ? {} : { scale: 0.96 }}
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
            </motion.a>
          </motion.div>

          {/* TRUST INDICATORS */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="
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
          </motion.div>
        </div>

        
{/* =================================
    RIGHT SIDE - RESPONSIVE DYNAMIC VISUAL
================================= */}

<div
  className="
    relative flex w-full
    min-h-[650px]
    items-center justify-center
    sm:min-h-[660px]
    md:min-h-[680px]
    lg:col-span-7
    lg:min-h-[530px]
    xl:min-h-[580px]
  "
  onMouseEnter={() => setIsPaused(true)}
  onMouseLeave={() => setIsPaused(false)}
>
  {/* BACKGROUND IMAGE */}
  <AnimatePresence mode="wait">
    <motion.div
      key={`background-${current.id}`}
      variants={imageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="
        absolute
        inset-x-0 top-[100px] bottom-[75px]
        overflow-hidden rounded-[22px]
        border border-white/10
        shadow-2xl
        sm:inset-y-0 sm:left-[5%] sm:right-0
        sm:rounded-[26px]
        lg:left-auto lg:right-0 lg:w-[88%]
        lg:rounded-[30px]
      "
    >
      <img
        src={current.background}
        alt=""
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[#0358A1]/20" />
    </motion.div>
  </AnimatePresence>

  {/* DECORATIVE GLOW */}
  <motion.div
    animate={
      reduceMotion
        ? {}
        : {
            scale: [1, 1.15, 1],
            opacity: [0.15, 0.3, 0.15],
          }
    }
    transition={{
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="
      pointer-events-none absolute
      right-5 top-10
      h-48 w-48 rounded-full
      bg-[#FBA71C]/20 blur-[90px]
      sm:right-10 sm:h-64 sm:w-64
    "
  />

  {/* MAIN IMAGE PANEL */}
  <AnimatePresence mode="wait">
    <motion.div
      key={`main-image-${current.id}`}
      initial={{ opacity: 0, y: 25, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -15, scale: 0.98 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="
        absolute
        left-0 right-0
        top-[115px]
        z-10 mx-auto
        w-[96%] max-w-[650px]
        overflow-hidden
        rounded-[20px]
        border border-white/30
        bg-white/10
        shadow-2xl
        sm:top-[145px]
        sm:w-[88%]
        sm:rounded-[24px]
        md:top-[145px]
        md:w-[85%]
        lg:relative lg:left-auto lg:right-auto
        lg:top-auto lg:mx-0
        lg:w-full lg:translate-x-[-25px]
      "
    >
      <div className="
        relative h-[255px]
        xs:h-[280px]
        sm:h-[330px]
        md:h-[390px]
        lg:h-[420px]
      ">
        <motion.img
          src={current.image}
          alt={current.imageTitle}
          initial={reduceMotion ? false : { scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="
          absolute inset-0
          bg-gradient-to-t
          from-[#032B50]/90
          via-[#032B50]/10
          to-transparent
        " />

        <div className="
          absolute bottom-4 left-3
          flex max-w-[75%] items-center gap-2
          rounded-full border border-white/25
          bg-black/30 px-3 py-2
          text-[9px] font-bold uppercase
          tracking-wider text-white
          backdrop-blur-md
          sm:bottom-7 sm:left-7
          sm:text-xs
        ">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#FBA71C]" />
          <span className="truncate">{current.category}</span>
        </div>

        <div className="
          absolute bottom-4 right-3
          text-2xl font-extrabold text-white/60
          sm:bottom-7 sm:right-7 sm:text-5xl
        ">
          {current.number}
        </div>
      </div>
    </motion.div>
  </AnimatePresence>

  {/* FLOATING SERVICE DESCRIPTION CARD */}
  <AnimatePresence mode="wait">
    <motion.div
      key={`service-card-${current.id}`}
      variants={cardVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="
        absolute left-0 right-0
        top-0 z-30 mx-auto
        w-[94%] max-w-[520px]
        rounded-[18px]
        border border-white/20
        bg-[#024A83]/95
        p-3 text-white
        shadow-2xl backdrop-blur-xl
        sm:left-0 sm:right-auto
        sm:top-[35px] sm:w-[78%]
        sm:rounded-[22px] sm:p-5
        md:top-[45px] md:p-6
        lg:left-[-5px] lg:right-auto
        lg:top-[8%] lg:w-[78%]
      "
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="
            text-[9px] font-semibold
            uppercase tracking-widest
            text-white/60
            sm:text-xs
          ">
            {current.category}
          </p>

          <h2 className="
            mt-1.5 max-w-[410px]
            text-lg font-light leading-tight
            sm:mt-3 sm:text-2xl
            lg:text-3xl
          ">
            {current.imageTitle}
          </h2>

          <p className="
            mt-1.5 max-w-[380px]
            text-[10px] leading-relaxed
            text-white/75
            sm:mt-2 sm:text-sm
          ">
            {current.imageDescription}
          </p>
        </div>

        <motion.div
          animate={
            reduceMotion
              ? {}
              : { rotate: [0, 8, -8, 0], y: [0, -4, 0] }
          }
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            flex h-10 w-10 shrink-0
            items-center justify-center
            rounded-xl border border-white/20
            bg-white/15
            sm:h-14 sm:w-14 sm:rounded-2xl
          "
        >
          <CurrentIcon
            size={22}
            className={`${current.iconColor} sm:hidden`}
          />
          <CurrentIcon
            size={29}
            className={`${current.iconColor} hidden sm:block`}
          />
        </motion.div>
      </div>
    </motion.div>
  </AnimatePresence>

  {/* FLOATING SERVICE NOTIFICATION */}
  <AnimatePresence mode="wait">
    <motion.div
      key={`notification-${current.id}`}
      variants={notificationVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="
        absolute
        right-0 top-[390px]
        z-30 flex
        w-[88%] max-w-[290px]
        items-center gap-2
        rounded-xl
        border border-white/30
        bg-white/90
        p-2.5 text-[#024A83]
        shadow-xl backdrop-blur-xl
        sm:right-0 sm:top-[18%]
        sm:w-[265px] sm:gap-3
        sm:rounded-2xl sm:p-3
        md:top-[17%]
      "
    >
      <div className="
        flex h-9 w-9 shrink-0
        items-center justify-center
        rounded-full bg-[#0358A1]
        text-white
        sm:h-11 sm:w-11
      ">
        <CurrentIcon size={20} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-[10px] font-bold sm:text-sm">
          {current.feature}
        </p>

        <p className="
          mt-1 flex items-center gap-1
          text-[9px] text-[#024A83]/70
          sm:text-[10px]
        ">
          <Zap size={11} className="text-[#FBA71C]" />
          Nationwide service
        </p>
      </div>

      <div className="
        flex h-7 w-7 shrink-0
        items-center justify-center
        rounded-lg bg-[#FBA71C]
        text-[#024A83]
        sm:h-8 sm:w-8
      ">
        <ArrowRight size={15} />
      </div>
    </motion.div>
  </AnimatePresence>

  {/* FLOATING ICON */}
  <motion.div
    animate={
      reduceMotion
        ? {}
        : { y: [0, -12, 0], rotate: [0, 5, 0] }
    }
    transition={{
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="
      absolute left-[5%] top-[280px]
      z-30 flex h-11 w-11
      items-center justify-center
      rounded-xl border border-white/30
      bg-[#FBA71C] text-[#024A83]
      shadow-xl
      sm:left-[13%] sm:top-[43%]
      sm:h-[76px] sm:w-[76px]
      sm:rounded-[22px]
    "
  >
    <CurrentIcon size={23} className="sm:hidden" />
    <CurrentIcon size={35} className="hidden sm:block" />
  </motion.div>

  {/* 800+ SHOPS INFORMATION CARD */}
  <motion.div
    animate={reduceMotion ? {} : { y: [0, -7, 0] }}
    transition={{
      duration: 4.5,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="
      absolute bottom-[65px] left-0
      z-30 flex
      w-[75%] max-w-[250px]
      items-center gap-2
      rounded-xl
      border border-white/25
      bg-[#024A83]/95
      p-3 text-white
      shadow-2xl backdrop-blur-xl
      sm:bottom-[7%] sm:left-auto
      sm:right-0 sm:w-auto
      sm:max-w-[290px] sm:gap-3
      sm:rounded-2xl sm:p-4
    "
  >
    <div className="
      flex h-10 w-10 shrink-0
      items-center justify-center
      rounded-lg bg-[#FBA71C]
      text-[#024A83]
      sm:h-12 sm:w-12 sm:rounded-xl
    ">
      <Store size={22} />
    </div>

    <div className="min-w-0">
      <div className="flex items-center gap-2">
        <span className="text-xl font-extrabold text-[#FBA71C] sm:text-2xl">
          800+
        </span>
        <span className="text-[10px] font-bold text-white sm:text-xs">
          Shops
        </span>
      </div>

      <p className="mt-1 text-[9px] leading-relaxed text-white/70 sm:text-xs">
        Nationwide presence across Ethiopia
      </p>
    </div>
  </motion.div>

  {/* FLOATING LOCATION MARKER */}
  <motion.div
    animate={
      reduceMotion
        ? {}
        : { y: [0, -8, 0], rotate: [0, 5, 0] }
    }
    transition={{
      duration: 3.5,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="
      absolute bottom-[135px] right-[10%]
      z-30 flex h-10 w-10
      items-center justify-center
      rounded-full border-[3px] border-white
      bg-[#FBA71C] text-[#024A83]
      shadow-xl
      sm:bottom-[27%] sm:left-[20%]
      sm:right-auto sm:h-12 sm:w-12
      sm:border-4
    "
  >
    <MapPin size={19} />
  </motion.div>

  {/* SLIDE NAVIGATION */}
  {slides.length > 1 && (
    <div className="
      absolute bottom-0 right-0
      z-40 flex items-center gap-2
      sm:bottom-0 sm:right-0 sm:gap-3
    ">
      {/* <motion.button
        type="button"
        onClick={previousSlide}
        whileHover={reduceMotion ? {} : { scale: 1.1 }}
        whileTap={reduceMotion ? {} : { scale: 0.9 }}
        aria-label="Previous service"
        className="
          flex h-8 w-8 items-center justify-center
          rounded-full border border-white/60
          bg-[#024A83]/80 text-white
          backdrop-blur-md
          transition hover:bg-[#FBA71C]
          hover:text-[#024A83]
          sm:h-9 sm:w-9
        "
      >
        <ChevronLeft size={18} />
      </motion.button> */}

      <div
        className="flex items-center gap-1.5 sm:gap-2"
        role="group"
        aria-label="Choose featured service"
      >
        {slides.map((item, index) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`Show ${item.imageTitle}`}
            aria-current={
              index === activeIndex ? "true" : undefined
            }
            animate={{
              width: index === activeIndex ? 25 : 7,
              opacity: index === activeIndex ? 1 : 0.5,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.3,
            }}
            className="
              h-2 rounded-full bg-white
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#FBA71C]
              sm:w-auto
            "
          />
        ))}
      </div>

      {/* <motion.button
        type="button"
        onClick={nextSlide}
        whileHover={reduceMotion ? {} : { scale: 1.1 }}
        whileTap={reduceMotion ? {} : { scale: 0.9 }}
        aria-label="Next service"
        className="
          flex h-8 w-8 items-center justify-center
          rounded-full border border-white/60
          bg-[#024A83]/80 text-white
          backdrop-blur-md
          transition hover:bg-[#FBA71C]
          hover:text-[#024A83]
          sm:h-9 sm:w-9
        "
      >
        <ChevronRight size={18} />
      </motion.button> */}
    </div>
  )}
</div>

      </div>
    </section>
  );
}
