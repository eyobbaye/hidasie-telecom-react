import React from "react";
import {
  ArrowRight,
  Building2,
  BriefcaseBusiness,
  CircleDollarSign,
  CreditCard,
  Radio,
  Smartphone,
  Store,
  Users,
  Wifi,
  Wrench,
  Zap,
} from "lucide-react";

import Hero from "../components/Hero"; 
import { Reveal, RevealItem } from "../components/Reveal";
const solutions = [
  [
    "Electronic Airtime & E-Vouchers",
    "Instant digital recharge and bulk physical recharge vouchers distributed seamlessly across our 800+ branch footprint nationwide.",
    "View distribution channels",
  ],
  [
    "Telebirr Master Agent",
    "Official master agency facilitating seamless cash-in, cash-out, merchant onboarding, and institutional payment ecosystems.",
    "Explore agent services",
  ],
  [
    "Mobile Devices & Accessories",
    "Direct nationwide retail distribution of genuine multi-brand smartphones, feature phones, warranties, and certified accessories.",
    "View catalog details",
  ],
  [
    "Ethio Telecom Franchised Outlets",
    "Official SIM card registration, replacement, eSIM activation, enterprise subscription, and broadband connectivity.",
    "Locate a franchise branch",
  ],
  [
    "Vehicle Maintenance Services",
    "Professional maintenance workshop facilities dedicated to commercial telecom fleets, logistics operations, and private partners.",
    "Workshop specifications",
  ],
  [
    "Renewable Energy & Facility Care",
    "Off-grid solar solutions, renewable equipment, alongside premium corporate janitorial and commercial sanitization provisions.",
    "Read operational scope",
  ],
];

const articles = [
  [
    "Nov 29, 2023",
    "Electronics Airtime E-Air Get Mobile Distribution Expanded to Regions",
    "Upgraded digital transaction capabilities will empower merchant points and rural consumers to instantly acquire digital tokens securely.",
    "Distribution",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDtAD5x33SoC5goHMZxVn7n7HrnsfUHf_JEViUtK6De16MDHI4VkSbEQzEvv3jmL1Xu9J8__QVruYsnIg-G1Xm66FTorWQLj7uDxEDF5bgKbR3ObQZXk6iZv8JNOYW8e5oKL1_toWpBtFLpvd-2Jyk9NY_RyWBGZRHunhXvTrSbe14M917T8Y8Gs65n1Pgd5Py2yrbNX-JxjnPTkiqSF7kyj_hLYNzDdwSS5QWAUxJtTNP8dCGvI4n1",
  ],
  [
    "Nov 21, 2023",
    "Integrated Janitorial and Office Facility Services Launched",
    "Expanding beyond telecom logistics into certified hygiene, facility management, and green corporate spaces for corporate clients.",
    "Corporate Care",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBrmiUB-FSJ55eHhTI3lHRpEaMA5rgWAX8pZCbfySmDEiJC9BiEmEPNFa3SecfXagQvqz3DImEbrR1Zo5Y4ge5WOkNKpRIwkUUkcYVrVWSozVXL3He3BMm50cb4oEVVhQ39mEWn9cL5ud6v4ANRdO2Duaml7uigJhKpKO01zZwH_myOFxSEl0V60ZGSi3o4tyiT4QKA-Sa9fCg_HgoCOg4sOFDRzq5bVSP99qiRMZ3rbsgn4amMMpzY",
  ],
  [
    "Nov 23, 2023",
    "Ethio Telecom Franchised Services Milestone: 800 Stores Unified",
    "Hidasie reinforces its position as the premier master retailer supporting Ethiopian digital infrastructure and customer care standards.",
    "Franchise",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuB0byS-W1INhB12ASOTtu6TNE6r_cy27am5MislBf4RlM39T9VMBHoZmxUB8Yr-_ZKBLl_wn39U5HB5qoMpJGuIXTk2wK6gmIqZZ-ETB-xmtb_eCLI74XChNyM1Gc_GoJk-ufnJWnP9XR7e6xdJTh42kRhcEBltyR_QKs9Ku26oGGJIVprDOL7C_xKEWCsGbFndRzEH4E4voMhLZi_qI2-hGtinV-W9j9IN1xMMuw8RTzbHf44X1LZe",
  ],
];

function KPIBar() {
  const kpis = [
    ["800+", "Shops Nationwide", Building2, "secondary"],
    ["20K+", "Loyal Sales-Agents", Users, "primary"],
    ["450K+", "Creative Staff", BriefcaseBusiness, "secondary"],
    ["28K+", "Shareholders", CircleDollarSign, "primary"],
  ];
  return (
    <Reveal as="section" className="relative -mt-8 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Reveal as="div" stagger={0.08} className="bg-white rounded-2xl shadow-custom border border-slate-100 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-100 p-2 sm:p-4">
        {kpis.map(([num, label, Icon, tone]) => (
          <RevealItem
            key={label}
            className="flex items-center gap-4 p-4 sm:p-6 hover:bg-[#0358A1]/[0.04] rounded-xl transition-all duration-200 group"
          >
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 ${
                tone === "primary"
                  ? "bg-[#0358A1]/10 text-[#0358A1] group-hover:bg-[#024A83] group-hover:text-white"
                  : "bg-[#FBA71C]/15 text-[#FBA71C] group-hover:bg-[#D98A10] group-hover:text-white"
              }`}
            >
              <Icon size={24} strokeWidth={1.9} />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#0358A1] group-hover:text-[#024A83] transition-colors">
                {num}
              </div>
              <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                {label}
              </div>
            </div>
          </RevealItem>
        ))}
      </Reveal>
    </Reveal>
  );
}

function Solutions() {
  const solutions = [
    [
      "Electronic Airtime & E-Vouchers",
      "Instant digital recharge and bulk physical recharge vouchers distributed seamlessly across our 800+ branch footprint nationwide.",
      "View distribution channels",
      Smartphone,
    ],
    [
      "Telebirr Master Agent",
      "Official master agency facilitating seamless cash-in, cash-out, merchant onboarding, and institutional payment ecosystems.",
      "Explore agent services",
      CreditCard,
    ],
    [
      "Mobile Devices & Accessories",
      "Direct nationwide retail distribution of genuine multi-brand smartphones, feature phones, warranties, and certified accessories.",
      "View catalog details",
      Radio,
    ],
    [
      "Ethio Telecom Franchised Outlets",
      "Official SIM card registration, replacement, eSIM activation, enterprise subscription, and broadband connectivity.",
      "Locate a franchise branch",
      Wifi,
    ],
    [
      "Vehicle Maintenance Services",
      "Professional maintenance workshop facilities dedicated to commercial telecom fleets, logistics operations, and private partners.",
      "Workshop specifications",
      Wrench,
    ],
    [
      "Renewable Energy & Facility Care",
      "Off-grid solar solutions, renewable equipment, alongside premium corporate janitorial and commercial sanitization provisions.",
      "Read operational scope",
      Zap,
    ],
  ];
  return (
    <Reveal as="section" className="py-20 lg:py-28 bg-[#F8FAFC]" id="solutions">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FBA71C] mb-2">
              National Ethiotelecom Products & Services
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0358A1] tracking-tight">
              Comprehensive Telecom Solutions{" "}
              <br className="hidden sm:inline" />
              Tailored for You
            </h2>
          </div>
          <p className="text-slate-600 max-w-md text-sm leading-relaxed">
            Hidasie Telecom bridges urban centers and rural communities through
            our trusted distribution of airtime, smart phones, mobile money, and
            enterprise services.
          </p>
        </div>
        <Reveal as="div" stagger={0.08} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map(([title, description, link, Icon], i) => {
            const blueIcon = i === 1 || i === 3 || i === 5;
            return (
              <RevealItem
                key={title}
                className="group bg-white hover:bg-[#0358A1]/[0.02] rounded-2xl p-7 shadow-custom hover:shadow-custom-hover transition-all duration-300 border border-slate-100 hover:border-[#FBA71C]/70 hover:-translate-y-1 flex flex-col justify-between min-h-[330px]"
              >
                <div>
                  <div
                    className={`relative w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                      blueIcon
                        ? "bg-[#0358A1]/10 text-[#0358A1] group-hover:bg-[#024A83]"
                        : "bg-[#FBA71C]/15 text-[#FBA71C] group-hover:bg-[#D98A10]"
                    } group-hover:text-white`}
                  >
                    <Icon
                      size={28}
                      strokeWidth={1.9}
                      className="transition-transform duration-300 group-hover:scale-110"
                    />
                    <span
                      className={`absolute inset-0 rounded-xl ring-0 transition-all duration-300 group-hover:ring-4 ${
                        blueIcon
                          ? "ring-[#0358A1]/0 group-hover:ring-[#0358A1]/15"
                          : "ring-[#FBA71C]/0 group-hover:ring-[#FBA71C]/20"
                      }`}
                    />
                  </div>
                  <h3 className="text-xl font-bold text-[#0358A1] mb-3 group-hover:text-[#024A83] transition-colors">
                    {title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {description}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center text-xs font-semibold text-[#0358A1] group-hover:text-[#D98A10] transition-colors">
                  {link}
                  <ArrowRight
                    size={15}
                    className="ml-2 group-hover:translate-x-1 transition-transform duration-300"
                  />
                </div>
              </RevealItem>
            );
          })}
        </Reveal>
      </div>
    </Reveal>
  );
}

function About() {
  return (
    <Reveal
      as="section"
      className="py-20 lg:py-28 bg-white border-t border-b border-slate-200"
      id="about"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#D98A10] bg-[#FBA71C]/10 px-3 py-1 rounded-md border border-[#FBA71C]/30">
              About Hidasie Telecom
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0358A1] tracking-tight">
              Our Story & Pioneering Journey
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Founded on the belief that digital connectivity empowers
              societies, Hidasie Telecom has expanded all regions of Ethiopia. Our collaborative
              partnership with ethio telecom enables hundreds of thousands of
              citizens to access essential electronic communications daily.
            </p>
            <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 relative group">
              <img
                alt="Hidasie Telecom Headquarters Building in Addis Ababa"
                className="w-full h-72 object-cover transform group-hover:scale-105 transition-transform duration-500"
                src="/assets/hq-bldg.webp"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#023E6E]/85 via-[#0358A1]/20 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <p className="font-bold text-sm">
                  Hidasie Modern Headquarters Campus
                </p>
                <p className="text-xs text-white/80">
                  Central Management & National Hub
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="group p-6 rounded-2xl bg-brand-softBg border border-slate-200 hover:border-[#0358A1]/50 hover:bg-[#0358A1]/[0.03] transition-colors duration-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#0358A1] group-hover:bg-[#024A83] text-[#FBA71C] flex items-center justify-center shrink-0 font-black text-xl transition-colors">
                  M
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#0358A1] mb-1">
                    Our Mission
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    To deliver dependable, accessible telecom products and
                    digital financial services across every corner of Ethiopia,
                    ensuring inclusion, convenience, and modern convenience for
                    every citizen and business.
                  </p>
                </div>
              </div>
            </div>
            <div className="group p-6 rounded-2xl bg-brand-softBg border border-slate-200 hover:border-[#FBA71C]/70 hover:bg-[#FBA71C]/[0.04] transition-colors duration-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#FBA71C] group-hover:bg-[#D98A10] text-[#0358A1] group-hover:text-white flex items-center justify-center shrink-0 font-black text-xl transition-colors">
                  V
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#0358A1] mb-1">
                    Our Vision
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    To be the leading, most trusted telecom and digital
                    distribution powerhouse in the Horn of Africa through
                    operational excellence, sustainable shareholder returns, and
                    technological agility.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl border border-slate-200 hover:border-[#FBA71C]/60 hover:bg-[#FBA71C]/[0.03] bg-white transition-colors duration-200">
                <span className="text-[#FBA71C] font-bold text-lg block">
                  Integrity
                </span>
                <span className="text-xs text-slate-500">
                  Uncompromising corporate ethics across our trade operations.
                </span>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 hover:border-[#0358A1]/50 hover:bg-[#0358A1]/[0.03] bg-white transition-colors duration-200">
                <span className="text-[#0358A1] font-bold text-lg block">
                  Reliability
                </span>
                <span className="text-xs text-slate-500">
                  Unbroken service availability in all 800+ outlets.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function WhyChooseUs() {
  return (
    <Reveal as="section" className="bg-gradient-to-r from-[#024A83] via-[#0358A1] to-[#024A83] py-12 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal as="div" stagger={0.07} className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center text-center md:text-left">
          <RevealItem className="col-span-2 md:col-span-1">
            <h3 className="text-2xl font-extrabold text-white leading-tight">
              Why <span className="text-[#FBA71C]">Choose Us?</span>
            </h3>
            <p className="text-xs text-white/75 mt-1">
              Proven reliability across Ethiopia.
            </p>
          </RevealItem>
          {[
            ["13+", "Years Experience"],
            ["4.5★", "Customer Rating"],
            ["800+", "Service Shops"],
            ["24/7", "Technical Support"],
          ].map(([value, label]) => (
            <RevealItem
              key={label}
              className="border-l border-white/15 pl-6 py-1 rounded-r-lg hover:bg-white/[0.06] transition-colors duration-200"
            >
              <div className="text-3xl lg:text-4xl font-black text-[#FBA71C]">
                {value}
              </div>
              <div className="text-xs uppercase tracking-wider text-white/85 mt-1">
                {label}
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </Reveal>
  );
}

function News() {
  return (
    <Reveal as="section" className="py-20 lg:py-24 bg-brand-softBg" id="news">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#FBA71C]">
              Media & Updates
            </span>
            <h2 className="text-3xl font-extrabold text-[#0358A1] tracking-tight mt-1">
              Latest News & Blogs
            </h2>
          </div>
          <a
            className="mt-4 sm:mt-0 text-sm font-bold text-[#0358A1] hover:text-[#D98A10] flex items-center transition-colors"
            href="#news"
          >
            Browse All Press Releases →
          </a>
        </div>
        <Reveal as="div" stagger={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map(([date, title, description, category, image]) => (
            <RevealItem
              as="article"
              key={title}
              className="bg-white rounded-2xl overflow-hidden shadow-custom hover:shadow-custom-hover transition-all duration-300 flex flex-col border border-slate-100 hover:border-[#FBA71C]/50 group"
            >
              <div className="relative h-48 overflow-hidden bg-slate-200">
                <img
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  src={image}
                />
                <span className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-[#0358A1] text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                  {category}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <p className="text-xs text-[#FBA71C] font-semibold mb-2">
                    {date}
                  </p>
                  <h3 className="text-base font-bold text-[#0358A1] group-hover:text-[#024A83] transition-colors leading-snug mb-3">
                    {title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-3 mb-6">
                    {description}
                  </p>
                </div>
                <a
                  className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-xs font-bold text-white bg-[#0358A1] hover:bg-[#024A83] transition-colors w-max"
                  href="#news"
                >
                  Read More
                </a>
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </Reveal>
  );
}

function Partners() {
  const partners = [
    ["/assets/ethiotelecom.webp", "Ethio Telecom Logo"],
    ["/assets/abay bank.webp", "Abay Bank Logo"],
    ["/assets/codelight.webp", "Codelight Logo"],
    ["/assets/Teleport-ai.webp", "Teleportet Logo"],
    ["/assets/Amhara_Bank.webp", "Amhara Bank Logo"],
  ];
  return (
    
<Reveal as="section" className="py-14 bg-white border-t border-slate-200 overflow-hidden" id="partners">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <div className="inline-block border-2 border-[#0358A1] px-5 py-1 rounded-lg text-xs font-black tracking-widest text-[#0358A1] uppercase mb-2">
      Our Partners
    </div>

    <p className="text-xs text-slate-500 font-medium mb-8">
      Collaborating with Ethiopia's most reputable institutions
    </p>

    <div className="relative w-full overflow-hidden">
      <div className="partners-track flex items-center gap-6 w-max">

        {/* First set */}
        {partners.map(([src, alt]) => (
          <div
            key={`first-${alt}`}
            className="w-36 sm:w-44 md:w-48 shrink-0 p-4 rounded-xl border border-slate-100 hover:border-[#FBA71C]/60 hover:bg-[#0358A1]/[0.03] bg-slate-50/50 flex items-center justify-center h-20 transition duration-200"
          >
            <img
              src={src}
              alt={alt}
              className="max-h-12 max-w-full object-contain"
            />
          </div>
        ))}

        {/* Duplicate set for infinite scrolling */}
        {partners.map(([src, alt]) => (
          <div
            key={`second-${alt}`}
            aria-hidden="true"
            className="w-36 sm:w-44 md:w-48 shrink-0 p-4 rounded-xl border border-slate-100 bg-slate-50/50 flex items-center justify-center h-20"
          >
            <img
              src={src}
              alt=""
              className="max-h-12 max-w-full object-contain"
            />
          </div>
        ))}

      </div>
    </div>
  </div>
</Reveal>

  );
}

export default function App() {
  return (
    <>
      {/* <Navbar /> */}
      <main>
        <Hero />
        <KPIBar />
        <Solutions />
        <About />
        <WhyChooseUs />
        <News />
        <Partners />
      </main>
      {/* <Footer /> */}
    </>
  );
}
