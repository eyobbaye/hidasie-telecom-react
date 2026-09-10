import React from "react";
import {
  ArrowDown,
  CheckCircle2,
  CreditCard,
  Gauge,
  MapPin,
  Radio,
  Smartphone,
  Store,
  Sun,
  Wrench,
  Sparkles,
  Zap,
  ArrowRight,
} from "lucide-react";

const services = [
  ["Primary Service", "01 / 07", Radio, "Electronic Airtime & E-Vouchers", "Nationwide Instant Digital Distribution", "Continuous supply of physical cards and instant digital balance replenishment for ethio telecom subscribers nationwide.", "amber"],
  ["Fintech Core", "02 / 07", CreditCard, "Telebirr Master Agent & Payments", "Cash-In, Cash-Out & Merchant Onboarding", "Official accredited master agent network driving Ethiopia's digital financial inclusion with trusted cash-point hubs.", "blue"],
  ["Authorized Retail", "03 / 07", Smartphone, "Genuine Smartphones & Devices", "Certified Warranties & Multi-Brand Accessories", "Supplying genuine 4G & 5G smartphones, feature phones, and certified telecom equipment directly to consumers.", "emerald"],
  ["Official Franchise", "04 / 07", Store, "Ethio Telecom Franchised Outlets", "SIM Registration, eSIM, & Fiber Internet", "Accredited full-service branch outlets providing SIM replacement, broadband registration, and enterprise telecom plans.", "cyan"],
  ["Green Tech", "05 / 07", Sun, "Solar & Renewable Energy Equipment", "Off-Grid Telecom & Home Power Solutions", "Reliable solar home systems and industrial clean energy units keeping off-grid communities perpetually connected.", "amber"],
  ["Automotive Hub", "06 / 07", Wrench, "Fleet Vehicle Maintenance Services", "Teshale Modern Workshop Facilities", "Full-scale fleet diagnostics, mechanical care, and scheduled maintenance for commercial telecom and partner logistics.", "indigo"],
  ["Corporate Services", "07 / 07", Sparkles, "Corporate Janitorial & Facility Care", "Professional Sanitization & Hygiene", "Integrated facility management, commercial hygiene protocols, and dedicated staff keeping enterprises immaculate.", "rose"],
];

const tone = {
  amber: { card: "from-amber-500/20 via-brand-gold/10 to-transparent border-brand-gold/40", text: "text-brand-gold", icon: "bg-brand-gold text-brand-navy" },
  blue: { card: "from-blue-500/20 via-sky-500/10 to-transparent border-blue-400/40", text: "text-blue-300", icon: "bg-blue-500 text-white" },
  emerald: { card: "from-emerald-500/20 via-teal-500/10 to-transparent border-emerald-400/40", text: "text-emerald-300", icon: "bg-emerald-500 text-white" },
  cyan: { card: "from-cyan-500/20 via-blue-500/10 to-transparent border-cyan-400/40", text: "text-cyan-300", icon: "bg-cyan-500 text-brand-navy" },
  indigo: { card: "from-indigo-500/20 via-purple-500/10 to-transparent border-indigo-400/40", text: "text-indigo-300", icon: "bg-indigo-500 text-white" },
  rose: { card: "from-rose-500/20 via-pink-500/10 to-transparent border-rose-400/40", text: "text-rose-300", icon: "bg-rose-500 text-white" },
};

function ServiceCard({ item }) {
  const [tag, number, Icon, title, subtitle, description, color] = item;
  const c = tone[color];

  return (
    <div className={`h-44 p-4 rounded-xl bg-gradient-to-r ${c.card} border flex flex-col justify-center shrink-0`}>
      <div className="flex items-center justify-between mb-2">
        <span className={`text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-white/10 ${c.text}`}>
          {tag}
        </span>
        <span className={`text-xs font-semibold ${c.text}`}>{number}</span>
      </div>
      <div className="flex items-center gap-3 mb-2">
        <div className={`w-10 h-10 rounded-lg ${c.icon} flex items-center justify-center shrink-0 shadow-md`}>
          <Icon size={19} strokeWidth={2.2} />
        </div>
        <div>
          <h4 className="text-sm font-bold text-white leading-tight">{title}</h4>
          <p className="text-[11px] text-slate-300">{subtitle}</p>
        </div>
      </div>
      <p className="text-[11px] text-slate-300 line-clamp-2">{description}</p>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative bg-brand-navy text-white overflow-hidden py-16 lg:py-24" id="home">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <svg className="w-full h-full object-cover" fill="none" viewBox="0 0 1000 1000">
          <circle cx="900" cy="200" r="450" stroke="url(#circleGrad)" strokeDasharray="8 8" strokeWidth="1.5" />
          <circle cx="900" cy="200" opacity="0.4" r="280" stroke="#D4AF37" strokeWidth="1" />
          <defs>
            <linearGradient id="circleGrad" x1="450" x2="900" y1="-250" y2="650" gradientUnits="userSpaceOnUse">
              <stop stopColor="#D4AF37" />
              <stop offset="1" stopColor="#134074" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-brand-gold/30 text-xs font-semibold text-brand-gold tracking-wide uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse" />
              Ethiopia's Leading Telecom Partner
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15] mb-6">
              Get where you're going faster with <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-brand-gold to-yellow-500">Hidasie Telecom</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-normal leading-relaxed mb-10">
              We are at the forefront of revolutionizing nationwide telecom accessibility. Delivering official franchised
              ethio telecom services, digital vouchers, electronics, and smart utility solutions across 800+ branches
              throughout Ethiopia.
            </p>
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <a className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-bold text-brand-navy bg-brand-gold hover:bg-brand-goldHover shadow-lg hover:shadow-brand-gold/30 transition duration-300 text-center flex items-center justify-center gap-2" href="#solutions">
                Check Our Services
                <ArrowDown size={16} />
              </a>
              <a className="w-full sm:w-auto px-6 py-4 rounded-xl text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm transition duration-300 text-center flex items-center justify-center gap-3" href="#about">
                <span className="inline-flex w-7 h-7 rounded-full bg-brand-gold text-brand-navy items-center justify-center">
                  <ArrowRight size={13} fill="currentColor" />
                </span>
                Watch Overview
              </a>
            </div>
            <div className="mt-10 pt-8 border-t border-white/15 w-full flex flex-wrap items-center gap-6 text-xs text-slate-400">
              <div className="flex items-center gap-2"><CheckCircle2 size={18} className="text-brand-gold" />Authorized Master Agent</div>
              <div className="flex items-center gap-2"><CheckCircle2 size={18} className="text-brand-gold" />Nationwide Infrastructure</div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-brand-gold/30 bg-gradient-to-br from-[#07172C] via-[#0B2545] to-[#0a1f38] p-5 sm:p-6 min-h-[460px] flex flex-col justify-between group">
                <div className="absolute -right-16 -top-16 w-52 h-52 rounded-full bg-brand-gold/15 blur-2xl pointer-events-none animate-pulse-orbit" />
                <div className="absolute -left-12 -bottom-12 w-48 h-48 rounded-full bg-blue-500/15 blur-2xl pointer-events-none animate-pulse-orbit" style={{ animationDelay: "1.5s" }} />

                <div className="relative z-10 flex items-center justify-between pb-3.5 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <div className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                    </div>
                    <span className="text-xs font-bold tracking-wider uppercase text-white/90">Live Telecom Network</span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-brand-gold/20 text-brand-gold border border-brand-gold/40 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse" />
                    800+ Outlets Sync
                  </span>
                </div>

                <div className="relative z-10 my-4 overflow-hidden rounded-xl bg-white/[0.04] border border-white/10 p-3 h-48 backdrop-blur-sm">
                  <div className="animate-service-slide flex flex-col space-y-3">
                    {services.map((service) => <ServiceCard key={service[1]} item={service} />)}
                  </div>
                </div>

                <div className="relative z-10 flex flex-wrap items-center gap-1.5 pt-1">
                  {["Airtime Vouchers", "Telebirr Agency", "Devices & SIMs", "Solar Solutions"].map((pill) => (
                    <span key={pill} className="px-2 py-1 rounded-md text-[10px] font-bold bg-white/10 text-white/90 border border-white/10 hover:border-brand-gold/50 transition">
                      {pill}
                    </span>
                  ))}
                </div>

                <div className="relative z-10 mt-4 bg-white/95 backdrop-blur-md p-3.5 rounded-xl shadow-lg border border-slate-100 flex items-center justify-between text-brand-navy animate-card-float">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-amber-50 text-brand-gold"><Zap size={20} /></div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Nationwide Telecom Ecosystem</p>
                      <p className="text-xs font-extrabold text-brand-navy">Real-Time Distribution Active</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping mr-1.5" />Online
                  </span>
                </div>
              </div>

              <div className="absolute -top-6 -left-6 bg-brand-gold text-brand-navy p-4 rounded-2xl shadow-xl font-bold border-2 border-white hidden sm:block">
                <p className="text-2xl font-extrabold leading-none">800+</p>
                <p className="text-xs font-medium uppercase tracking-tight mt-1">Shops Across Ethiopia</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
