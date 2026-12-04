
import React, { useState } from "react";
import { Reveal, RevealItem } from "../components/Reveal";

// --- Font & Material Symbols Loader Helper Component ---
const HeadAssets = () => (
  <>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
    <link
      href="https://fonts.googleapis.com/css2?family=Rubik:ital,wght@0,300..900;1,300..900&display=swap"
      rel="stylesheet"
    />
    <link
      href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
      rel="stylesheet"
    />
  </>
);



// --- Hero Section Component ---
const HeroSection = () => (
  <Reveal as="section" className="relative w-full bg-[#024A83] text-white overflow-hidden px-4 pt-10 pb-12 sm:px-6 lg:pt-12 lg:pb-16">
    <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
    <div className="absolute -top-2 -right-32 w-96 h-96 rounded-full bg-[#2473B8]/20 blur-3xl pointer-events-none"></div>
    <div className="absolute bottom-0 left-1/4 w-80 h-80 rounded-full bg-[#FBA71C]/10 blur-2xl pointer-events-none"></div>

    <Reveal as="div" stagger={0.12} className="max-w-[1440px] mx-auto relative z-10 flex flex-col gap-8">
      {/* Badges */}
      <RevealItem as="div" className="flex flex-wrap items-center gap-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md shadow-sm">
          <span
            className="material-symbols-outlined text-[16px] text-[#FBA71C]"
            style={{ fontVariationSettings: '"FILL" 1' }}
          >
            workspace_premium
          </span>
          <span className="text-[10px] font-semibold text-[#F8FAFC] tracking-wider uppercase">
            OFFICIAL ETHIO TELECOM NATIONAL DISTRIBUTOR
          </span>
        </div>
        <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#2473B8] px-2">
          <span>ህዳሴ ቴሌኮም</span>
          <span>•</span>
          <span>Since 2011 E.C.</span>
        </div>
      </RevealItem>

      {/* Grid Content */}
      <Reveal as="div" stagger={0.12} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <Reveal as="div" stagger={0.1} className="lg:col-span-6 flex flex-col gap-4 z-10">
          <RevealItem as="h1" className="text-[48px] leading-[56px] tracking-tight font-bold text-white">
            Rich Experience, <br className="hidden sm:inline" />
            <span className="text-[#FBA71C]">With a New Approach.</span>
          </RevealItem>
          <RevealItem as="p" className="text-[16px] leading-[26px] text-slate-200 max-w-2xl font-normal">
            Hidasie Telecom bridges urban centers and rural communities
            nationwide through 800+ service shops, empowering over 20,000 agents
            and powering Ethiopia’s sovereign digital transformation with
            institutional trust and speed.
          </RevealItem>

          {/* CTA Buttons */}
          <RevealItem as="div" className="flex flex-wrap items-center gap-3 pt-2">
            <a
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FBA71C] text-[#024A83] text-[14px] font-semibold hover:bg-[#D98A10] transition-all shadow-md hover:shadow-lg"
              href="#flagship-evd"
            >
              <span>Explore Core Services</span>
              <span className="material-symbols-outlined text-[18px]">
                arrow_downward
              </span>
            </a>
            <a
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-[14px] font-medium transition-all"
              href="#onboarding"
            >
              <span className="material-symbols-outlined text-[18px] text-[#2473B8]">
                assignment_ind
              </span>
              <span>Become a Distributor</span>
            </a>
          </RevealItem>

          {/* Key Metrics */}
          <RevealItem as="div" className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 mt-2 border-t border-white/10">
            <div className="flex flex-col">
              <span className="text-[18px] leading-[26px] text-white font-bold">
                800+
              </span>
              <span className="text-[11px] text-slate-300 font-semibold">
                Retail Shops
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[18px] leading-[26px] text-[#FBA71C] font-bold">
                232K+
              </span>
              <span className="text-[11px] text-slate-300 font-semibold">
                Telebirr Users
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[18px] leading-[26px] text-white font-bold">
                1.34B
              </span>
              <span className="text-[11px] text-slate-300 font-semibold">
                ETB e-Money
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[18px] leading-[26px] text-emerald-400 font-bold">
                99.9%
              </span>
              <span className="text-[11px] text-slate-300 font-semibold">
                Core SLA Uptime
              </span>
            </div>
          </RevealItem>
        </Reveal>

        {/* Hero Visual Card */}
        <RevealItem as="div" className="lg:col-span-6 relative flex flex-col items-center justify-center">
          <div className="relative w-full rounded-2xl overflow-hidden border border-white/15 bg-gradient-to-t from-[#024A83] via-transparent to-transparent shadow-2xl group">
            <div className="absolute inset-0 bg-gradient-to-t from-[#024A83] via-transparent to-transparent opacity-60 z-10 pointer-events-none"></div>
            <div className="absolute -inset-1 bg-gradient-to-r from-[#2473B8]/30 to-[#FBA71C]/20 rounded-2xl blur-lg opacity-40 group-hover:opacity-75 transition-all pointer-events-none"></div>
            <img
              src="../assets/service-hero-img.jpg"
              alt="Hidasie Telecom and Telebirr showcase UI"
              className="relative z-0 w-full h-auto object-cover rounded-2xl shadow-inner transition-transform duration-500 group-hover:scale-[1.01]"
            />
            <div className="absolute bottom-3 left-3 right-3 z-20 hidden sm:flex items-center justify-between p-2 rounded-xl bg-[#024A83]/80 backdrop-blur-md border border-white/15 shadow-lg text-white">
              <div className="flex items-center gap-2 px-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span className="text-[11px] font-semibold text-white tracking-wide">
                  Ethio Telecom Master Agent Network
                </span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-[#2473B8]">
                <span className="material-symbols-outlined text-[14px] text-[#FBA71C]">
                  verified
                </span>
                <span>Official Nationwide Partner</span>
              </div>
            </div>
          </div>
        </RevealItem>
      </Reveal>
    </Reveal>
  </Reveal>
);

// --- EVD & Enterprise Distribution Section ---
const EVDSection = () => (
  <Reveal as="section" className="w-full bg-[#F8FAFC] px-4 py-12 sm:px-6 lg:py-14" id="flagship-evd">
    <Reveal as="div" stagger={0.12} className="max-w-[1440px] mx-auto flex flex-col gap-12">
      {/* Header */}
      <RevealItem as="div" className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-1 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-[#2473B8] font-semibold text-[12px] tracking-wider uppercase">
            <span className="material-symbols-outlined text-[16px]">hub</span>
            <span>Pioneers in Digital Airtime &amp; Voucher Distribution</span>
          </div>
          <h2 className="text-[36px] leading-[44px] tracking-tight text-[#0358A1] font-bold">
            Flagship Wholesale &amp; Enterprise Distribution (EVD &amp; eTop-Up)
          </h2>
          <p className="text-[16px] leading-[26px] text-[#44474e]">
            Built on carrier-grade architecture in partnership with Ethio
            Telecom. We eliminate physical scratch-card logistics with automated
            digital voucher batching and provide an enterprise API-first eTop-Up
            gateway delivering sub-second recharge dispatch.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 self-start md:self-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF3FB] border border-[#2473B8]/40 text-[#0358A1] text-[10px] font-medium">
            <span className="material-symbols-outlined text-[16px] text-[#2473B8]">
              verified_user
            </span>
            <span>Carrier-Direct Integration</span>
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping"></span>
            99.9% SLA Online
          </span>
        </div>
      </RevealItem>

      {/* Grid: Tracks vs Console */}
      <Reveal as="div" stagger={0.12} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Tracks */}
        <Reveal as="div" stagger={0.1} className="lg:col-span-6 flex flex-col gap-6 justify-between">
          {/* Track A */}
          <RevealItem className="bg-white p-6 rounded-2xl border border-[#c4c6cf]/40 shadow-sm flex flex-col gap-4 transition-all hover:shadow-md hover:border-[#2473B8]/40 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-goldHover/5 rounded-bl-full pointer-events-none transition-all group-hover:scale-110"></div>
            <div className="flex items-start justify-between relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#0358A1] text-[#FBA71C] flex items-center justify-center shadow-inner">
                  <span className="material-symbols-outlined text-[24px]">
                    receipt_long
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#2473B8] font-bold block">
                    Track A • Retail &amp; SME Merchants
                  </span>
                  <h3 className="text-[22px] leading-[30px] text-[#0358A1] font-bold">
                    Electronic Voucher Distribution (EVD)
                  </h3>
                </div>
              </div>
              <span className="text-[10px] uppercase px-2 py-0.5 rounded-full bg-[#FFD99A] text-[#C47B00] font-semibold">
                Zero Shrinkage
              </span>
            </div>
            <p className="text-[14px] leading-[22px] text-[#44474e]">
              Tailored for SME retailers, neighborhood kiosks, and 20,000+ field
              merchants nationwide. Buy e-vouchers in bulk and issue encrypted
              14-digit recharge PINs via thermal POS terminals, SMS, or web apps
              without physical inventory vulnerability.
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="bg-[#EAF3FB] p-2 rounded-xl flex items-center gap-2">
                <span className="material-symbols-outlined text-[#2473B8] text-[18px]">
                  lock_reset
                </span>
                <div className="flex flex-col">
                  <span className="text-[10px] font-semibold text-[#0358A1]">
                    Instant Encrypted PINs
                  </span>
                  <span className="text-[11px] text-[#44474e]">
                    Direct carrier token gen
                  </span>
                </div>
              </div>
              <div className="bg-[#EAF3FB] p-2 rounded-xl flex items-center gap-2">
                <span className="material-symbols-outlined text-[#2473B8] text-[18px]">
                  price_check
                </span>
                <div className="flex flex-col">
                  <span className="text-[10px] font-semibold text-[#0358A1]">
                    Guaranteed Margins
                  </span>
                  <span className="text-[11px] text-[#44474e]">
                    Tiered volume commissions
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#EAF3FB]">
              <span className="text-[10px] text-[#74777f] flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px] text-[#FBA71C]">
                  check_circle
                </span>
                Supports 5, 10, 25, 50, 100 &amp; 500 ETB PINs
              </span>
              <a
                className="text-[10px] text-[#2473B8] font-semibold hover:underline inline-flex items-center gap-1"
                href="#onboarding"
              >
                <span>Distributor Setup</span>
                <span className="material-symbols-outlined text-[14px]">
                  arrow_forward
                </span>
              </a>
            </div>
          </RevealItem>

          {/* Track B */}
          <RevealItem className="bg-white p-6 rounded-2xl border border-[#c4c6cf]/40 shadow-sm flex flex-col gap-4 transition-all hover:shadow-md hover:border-[#2473B8]/40 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#2473B8]/5 rounded-bl-full pointer-events-none transition-all group-hover:scale-110"></div>
            <div className="flex items-start justify-between relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#2473B8] text-white flex items-center justify-center shadow-inner">
                  <span className="material-symbols-outlined text-[24px]">
                    cloud_sync
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#2473B8] font-bold block">
                    Track B • Corporate &amp; API-First
                  </span>
                  <h3 className="text-[22px] leading-[30px] text-[#0358A1] font-bold">
                    eTop-Up (Enterprise Bulk Airtime)
                  </h3>
                </div>
              </div>
              <span className="text-[10px] uppercase px-2 py-0.5 rounded-full bg-[#EAF3FB] text-[#0358A1] font-semibold">
                &lt; 1.2s Dispatch
              </span>
            </div>
            <p className="text-[14px] leading-[22px] text-[#44474e]">
              Developer-friendly airtime distribution engine designed for
              financial institutions, NGO humanitarian disbursements, gig
              economy rewards, and corporate staff allowances. Direct mobile
              number balance injection via REST API.
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="bg-[#EAF3FB] p-2 rounded-xl flex items-center gap-2">
                <span className="material-symbols-outlined text-[#2473B8] text-[18px]">
                  terminal
                </span>
                <div className="flex flex-col">
                  <span className="text-[10px] font-semibold text-[#0358A1]">
                    Carrier REST API
                  </span>
                  <span className="text-[11px] text-[#44474e]">
                    OAuth2, Webhooks &amp; SDKs
                  </span>
                </div>
              </div>
              <div className="bg-[#EAF3FB] p-2 rounded-xl flex items-center gap-2">
                <span className="material-symbols-outlined text-[#2473B8] text-[18px]">
                  account_tree
                </span>
                <div className="flex flex-col">
                  <span className="text-[10px] font-semibold text-[#0358A1]">
                    Sub-Dealer Hierarchy
                  </span>
                  <span className="text-[11px] text-[#44474e]">
                    Multi-level float cascading
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#EAF3FB]">
              <span className="text-[10px] text-[#74777f] flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px] text-[#FBA71C]">
                  check_circle
                </span>
                Bulk CSV upload or programmatic dispatch
              </span>
              <a
                className="text-[10px] text-[#2473B8] font-semibold hover:underline inline-flex items-center gap-1"
                href="#"
              >
                <span>Developer Docs &amp; API Key</span>
                <span className="material-symbols-outlined text-[14px]">
                  arrow_forward
                </span>
              </a>
            </div>
          </RevealItem>
        </Reveal>

        {/* Right Console Showcase */}
        <RevealItem as="div" className="lg:col-span-6 flex flex-col justify-between relative bg-[#024A83] text-white rounded-3xl border border-slate-700/60 shadow-2xl overflow-hidden p-4 lg:p-6 gap-4 group">
          <div className="absolute -top-16 -right-16 w-80 h-80 rounded-full bg-[#2473B8]/20 blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-16 -left-16 w-80 h-80 rounded-full bg-[#FBA71C]/15 blur-3xl pointer-events-none"></div>
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-[#FBA71C]/20 text-[#FBA71C] flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">
                  devices
                </span>
              </div>
              <div>
                <h4 className="text-[18px] leading-[26px] text-white font-bold leading-tight">
                  Hidasie EVD &amp; eTop-Up Ecosystem
                </h4>
                <span className="text-[10px] font-semibold text-slate-300 block">
                  Web Portal + Mobile App Suite
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-emerald-400/15 border border-emerald-400/30 text-emerald-400 text-[10px] font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Multi-Platform Connected</span>
            </div>
          </div>
          <div className="relative z-10 rounded-2xl overflow-hidden border border-white/15 bg-black/40 shadow-inner group-hover:border-[#FBA71C]/40 transition-colors">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBs4zehxxO8VJB4qLpxKWqa5BSOKFHBgtm6XT7pPERUI5lORANAIvPkD20Y2rEbkWh4D8C2BKlc4x4ZDAZMw_INZpOGdKXYEGwhZly5IqBseqPspqLRUZalztdovX4Fnymx0_U_xOe_deZOSmM-H0OWzqhP-44KnILS2k3C5l66MeeXy95GmOCxG1iD_EgEMNq3D5l7Wi77Fp8WnOXaq1ltVaT0Iz33yJLHvuc6RNEpla4hv-ARmkc2xzBuaDEjPwKT0F8kGLp6X5Opjg"
              alt="Hidasie Portal Console"
              className="relative z-0 w-full h-auto object-cover rounded-2xl shadow-inner transition-transform duration-500 group-hover:scale-[1.01]"
            />
          </div>
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-white/10">
            <div className="p-2 bg-white/5 rounded-xl border border-white/10 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#FBA71C] text-[18px]">
                laptop_chromebook
              </span>
              <div className="flex flex-col">
                <span className="text-[11px] font-bold text-white leading-tight">
                  Enterprise Portal
                </span>
                <span className="text-[9px] text-slate-300">
                  Float &amp; batch logs
                </span>
              </div>
            </div>
            <div className="p-2 bg-white/5 rounded-xl border border-white/10 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#2473B8] text-[18px]">
                phone_iphone
              </span>
              <div className="flex flex-col">
                <span className="text-[11px] font-bold text-white leading-tight">
                  Smart POS &amp; Apps
                </span>
                <span className="text-[9px] text-slate-300">
                  Android / iOS agents
                </span>
              </div>
            </div>
            <div className="p-2 bg-white/5 rounded-xl border border-white/10 flex items-center gap-2">
              <span className="material-symbols-outlined text-emerald-400 text-[18px]">
                speed
              </span>
              <div className="flex flex-col">
                <span className="text-[11px] font-bold text-white leading-tight">
                  Direct Ethio Telecom
                </span>
                <span className="text-[9px] text-slate-300">
                  &lt; 0.8s live dispatch
                </span>
              </div>
            </div>
          </div>
        </RevealItem>
      </Reveal>
    </Reveal>
  </Reveal>
);

// --- Telebirr Ecosystem & SuperAgent Section ---
const TelebirrSection = () => {
  const [activeTab, setActiveTab] = useState("tab-core-services");

  return (
    <Reveal
      as="section"
      className="w-full bg-[#EAF3FB] px-4 py-12 sm:px-6 lg:py-14 relative"
      id="telebirr-ecosystem"
    >
      <Reveal as="div" stagger={0.12} className="max-w-[1440px] mx-auto flex flex-col gap-12">
        {/* Header & Metrics */}
        <RevealItem as="div" className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-1 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#2473B8] uppercase tracking-wider">
              <span className="material-symbols-outlined text-[18px] text-[#FBA71C]">
                account_balance_wallet
              </span>
              <span>Sovereign Financial Inclusion Engine</span>
            </div>
            <h2 className="text-[36px] leading-[44px] text-[#0358A1] font-bold tracking-tight">
              Empowering Digital Ethiopia: Telebirr SuperAgent Ecosystem
            </h2>
            <p className="text-[16px] leading-[26px] text-[#44474e]">
              As Ethio Telecom’s premier nationwide Master Agent, Hidasie
              Telecom leads the national rollout of Telebirr financial
              infrastructure—expanding access from routine retail cashless
              payments to cutting-edge microcredit, overdraft facilities, and
              digital savings across 800+ branches.
            </p>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-white p-3 rounded-2xl shadow-sm border border-[#c4c6cf]/30">
            <div className="p-2 border-r border-[#EAF3FB]">
              <span className="text-[10px] text-[#74777f] uppercase block font-semibold">
                ANNUAL TURNOVER
              </span>
              <span className="text-[22px] leading-[30px] text-[#0358A1] font-bold">
                1.34B+
              </span>
              <span className="text-[11px] text-[#2473B8] font-medium block">
                ETB e-Money Handled
              </span>
            </div>
            <div className="p-2 border-r border-[#EAF3FB]">
              <span className="text-[10px] text-[#74777f] uppercase block font-semibold">
                ONBOARDED USERS
              </span>
              <span className="text-[22px] leading-[30px] text-[#FBA71C] font-bold">
                232,812
              </span>
              <span className="text-[11px] text-[#44474e] block">
                Verified Citizens
              </span>
            </div>
            <div className="p-2 border-r border-[#EAF3FB]">
              <span className="text-[10px] text-[#74777f] uppercase block font-semibold">
                AGENT NETWORK
              </span>
              <span className="text-[22px] leading-[30px] text-[#0358A1] font-bold">
                800+
              </span>
              <span className="text-[11px] text-[#2473B8] font-medium block">
                Dedicated Cash Desks
              </span>
            </div>
            <div className="p-2">
              <span className="text-[10px] text-[#74777f] uppercase block font-semibold">
                KYC SPEED
              </span>
              <span className="text-[22px] leading-[30px] text-emerald-600 font-bold">
                &lt;15m
              </span>
              <span className="text-[11px] text-[#44474e] block">
                Turnaround Verification
              </span>
            </div>
          </div>
        </RevealItem>

        {/* Tab Switcher */}
        <RevealItem as="div" className="flex flex-wrap items-center gap-2 border-b border-[#c4c6cf]/40 pb-1">
          <button
            onClick={() => setActiveTab("tab-core-services")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[12px] font-semibold transition-all ${
              activeTab === "tab-core-services"
                ? "bg-[#0358A1] text-white shadow-sm"
                : "text-[#44474e] bg-[#EAF3FB] hover:bg-[#EAF3FB]"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">
              payments
            </span>
            <span>Core Mobile Money Services</span>
          </button>
          <button
            onClick={() => setActiveTab("tab-financial-services")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[12px] font-semibold transition-all ${
              activeTab === "tab-financial-services"
                ? "bg-[#0358A1] text-white shadow-sm"
                : "text-[#44474e] bg-[#EAF3FB] hover:bg-[#EAF3FB]"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">
              savings
            </span>
            <span>Telebirr Financial (Mela &amp; Sanduq)</span>
          </button>
          <button
            onClick={() => setActiveTab("tab-agent-partnership")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[12px] font-semibold transition-all ${
              activeTab === "tab-agent-partnership"
                ? "bg-[#0358A1] text-white shadow-sm"
                : "text-[#44474e] bg-[#EAF3FB] hover:bg-[#EAF3FB]"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">
              storefront
            </span>
            <span>Become a Telebirr Agent Partner</span>
          </button>
        </RevealItem>

        {/* Tab 1: Core Services */}
        {activeTab === "tab-core-services" && (
          <RevealItem as="div" className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#c4c6cf]/30 flex flex-col justify-between gap-3 hover:shadow-md transition-shadow">
                <div className="flex flex-col gap-2">
                  <div className="w-10 h-10 rounded-xl bg-brand-gold/10 text-[#FBA71C] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[22px]">
                      currency_exchange
                    </span>
                  </div>
                  <h4 className="text-[18px] leading-[26px] text-[#0358A1] font-bold">
                    Authorized Cash-In &amp; Cash-Out
                  </h4>
                  <p className="text-[12px] leading-[18px] text-[#44474e]">
                    Deposit physical currency into Telebirr wallets or withdraw
                    cash seamlessly with zero delays across 800+ Hidasie shops
                    in all Ethiopian regional zones.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#2473B8] pt-2 border-t border-[#EAF3FB]">
                  <span className="material-symbols-outlined text-[16px]">
                    check_circle
                  </span>
                  <span>Zero Cash Shortage SLA Guaranteed</span>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#c4c6cf]/30 flex flex-col justify-between gap-3 hover:shadow-md transition-shadow">
                <div className="flex flex-col gap-2">
                  <div className="w-10 h-10 rounded-xl bg-[#2473B8]/10 text-[#2473B8] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[22px]">
                      phone_android
                    </span>
                  </div>
                  <h4 className="text-[18px] leading-[26px] text-[#0358A1] font-bold">
                    Airtime &amp; Ethio Telecom Packages
                  </h4>
                  <p className="text-[12px] leading-[18px] text-[#44474e]">
                    Purchase high-speed 4G/5G data packages, voice combos, and
                    enterprise bundles with automatic extra 10% bonus airtime
                    perks enabled through Telebirr.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#2473B8] pt-2 border-t border-[#EAF3FB]">
                  <span className="material-symbols-outlined text-[16px]">
                    check_circle
                  </span>
                  <span>Instant Package Auto-Activation</span>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#c4c6cf]/30 flex flex-col justify-between gap-3 hover:shadow-md transition-shadow">
                <div className="flex flex-col gap-2">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#2473B8] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[22px]">
                      sync_alt
                    </span>
                  </div>
                  <h4 className="text-[18px] leading-[26px] text-[#0358A1] font-bold">
                    Nationwide Send &amp; Receive
                  </h4>
                  <p className="text-[12px] leading-[18px] text-[#44474e]">
                    Transfer money instantly to registered mobile numbers or
                    unbanked individuals who can redeem their funds directly at
                    any Hidasie branch via secure code.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#2473B8] pt-2 border-t border-[#EAF3FB]">
                  <span className="material-symbols-outlined text-[16px]">
                    check_circle
                  </span>
                  <span>Sub-second settlement confirmation</span>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#c4c6cf]/30 flex flex-col justify-between gap-3 hover:shadow-md transition-shadow">
                <div className="flex flex-col gap-2">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[22px]">
                      qr_code_scanner
                    </span>
                  </div>
                  <h4 className="text-[18px] leading-[26px] text-[#0358A1] font-bold">
                    QR Merchant Pay &amp; Utilities
                  </h4>
                  <p className="text-[12px] leading-[18px] text-[#44474e]">
                    Pay electricity (EEU), water utilities, Ethiopian Airlines
                    tickets, traffic penalties, university fees, and fuel
                    payments through integrated counter QR scanners.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#2473B8] pt-2 border-t border-[#EAF3FB]">
                  <span className="material-symbols-outlined text-[16px]">
                    check_circle
                  </span>
                  <span>Official government receipt generation</span>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#c4c6cf]/30 flex flex-col justify-between gap-3 hover:shadow-md transition-shadow">
                <div className="flex flex-col gap-2">
                  <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-900 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[22px]">
                      travel_explore
                    </span>
                  </div>
                  <h4 className="text-[18px] leading-[26px] text-[#0358A1] font-bold">
                    International Inward Remittance
                  </h4>
                  <p className="text-[12px] leading-[18px] text-[#44474e]">
                    Receive foreign remittances sent from the Ethiopian diaspora
                    across North America, Europe, and GCC countries directly
                    into mobile wallets with instant OTC collection.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#2473B8] pt-2 border-t border-[#EAF3FB]">
                  <span className="material-symbols-outlined text-[16px]">
                    check_circle
                  </span>
                  <span>Remitly, Western Union &amp; MoneyGram</span>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#c4c6cf]/30 flex flex-col justify-between gap-3 hover:shadow-md transition-shadow">
                <div className="flex flex-col gap-2">
                  <div className="w-10 h-10 rounded-xl bg-[#FBA71C]/20 text-[#024A83] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[22px]">
                      account_balance
                    </span>
                  </div>
                  <h4 className="text-[18px] leading-[26px] text-[#0358A1] font-bold">
                    20+ Bank Two-Way Integration
                  </h4>
                  <p className="text-[12px] leading-[18px] text-[#44474e]">
                    Move capital back and forth seamlessly between Telebirr
                    wallets and commercial accounts at CBE, Awash, Dashen,
                    Sinqee, Cooperative Bank of Oromia, and Abyssinia.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#2473B8] pt-2 border-t border-[#EAF3FB]">
                  <span className="material-symbols-outlined text-[16px]">
                    check_circle
                  </span>
                  <span>EthSwitch certified interoperability</span>
                </div>
              </div>
            </div>
          </RevealItem>
        )}

        {/* Tab 2: Financial Services */}
        {activeTab === "tab-financial-services" && (
          <RevealItem as="div" className="flex flex-col gap-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#c4c6cf]/30 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase px-2 py-0.5 rounded-full bg-brand-gold/10 text-brand-goldHover font-bold">
                      Micro Credit
                    </span>
                    <span className="material-symbols-outlined text-[#FBA71C] text-[24px]">
                      trending_up
                    </span>
                  </div>
                  <h4 className="text-[22px] leading-[30px] text-[#0358A1] font-bold">
                    Mela (ሜላ) Micro Credit
                  </h4>
                  <p className="text-[14px] leading-[22px] text-[#44474e]">
                    Collateral-free, AI credit-scored digital loan service for
                    consumers and merchants. Access working capital loans,
                    merchant daily financing, and individual micro-credit
                    instantly deposited into your Telebirr wallet.
                  </p>
                  <ul className="flex flex-col gap-2 text-[12px] leading-[18px] text-[#44474e] pt-1">
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[#2473B8] text-[16px]">
                        check_circle
                      </span>
                      <span>No physical collateral or paper guarantees</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[#2473B8] text-[16px]">
                        check_circle
                      </span>
                      <span>Flexible daily, weekly or 30-day tenures</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[#2473B8] text-[16px]">
                        check_circle
                      </span>
                      <span>CBE, Dashen &amp; Siinqee credit line backing</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-3 border-t border-[#EAF3FB] flex items-center justify-between text-[10px]">
                  <span className="text-[#74777f]">
                    Application via Telebirr App or *127#
                  </span>
                  <span className="text-[#2473B8] font-bold">
                    Instant Approval
                  </span>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#c4c6cf]/30 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase px-2 py-0.5 rounded-full bg-blue-100 text-blue-900 font-bold">
                      Overdraft / Credit Pay
                    </span>
                    <span className="material-symbols-outlined text-[#2473B8] text-[24px]">
                      credit_card
                    </span>
                  </div>
                  <h4 className="text-[22px] leading-[30px] text-[#0358A1] font-bold">
                    Endekise (እንደኪሴ) Overdraft
                  </h4>
                  <p className="text-[14px] leading-[22px] text-[#44474e]">
                    Never get stuck at checkout due to insufficient wallet
                    funds. Endekise gives consumers and merchants automatic
                    overdraft credit to complete airtime purchases, utility
                    settlements, and merchant payments seamlessly.
                  </p>
                  <ul className="flex flex-col gap-2 text-[12px] leading-[18px] text-[#44474e] pt-1">
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[#2473B8] text-[16px]">
                        check_circle
                      </span>
                      <span>Instant automatic coverage during low balance</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[#2473B8] text-[16px]">
                        check_circle
                      </span>
                      <span>
                        Repay effortlessly on your subsequent wallet top-up
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[#2473B8] text-[16px]">
                        check_circle
                      </span>
                      <span>Transparent zero hidden penalty terms</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-3 border-t border-[#EAF3FB] flex items-center justify-between text-[10px]">
                  <span className="text-[#74777f]">
                    Zero transaction failure risk
                  </span>
                  <span className="text-[#2473B8] font-bold">
                    Continuous Float
                  </span>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#c4c6cf]/30 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-bold">
                      Digital Savings
                    </span>
                    <span className="material-symbols-outlined text-emerald-600 text-[24px]">
                      account_balance
                    </span>
                  </div>
                  <h4 className="text-[22px] leading-[30px] text-[#0358A1] font-bold">
                    Sanduq (ሳንዱቅ) Digital Saving
                  </h4>
                  <p className="text-[14px] leading-[22px] text-[#44474e]">
                    Cultivate financial discipline through digital high-yield
                    savings products directly within Telebirr. Choose between
                    competitive interest-bearing accounts or Sharia-compliant
                    interest-free saving options.
                  </p>
                  <ul className="flex flex-col gap-2 text-[12px] leading-[18px] text-[#44474e] pt-1">
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[#2473B8] text-[16px]">
                        check_circle
                      </span>
                      <span>Interest-bearing and Sharia-compliant options</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[#2473B8] text-[16px]">
                        check_circle
                      </span>
                      <span>Fixed deposit and flexible goal-based targets</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[#2473B8] text-[16px]">
                        check_circle
                      </span>
                      <span>Integrated with Deldiy, Sinq, Wabi &amp; Tila</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-3 border-t border-[#EAF3FB] flex items-center justify-between text-[10px]">
                  <span className="text-[#74777f]">
                    Fully insured by NBE banking rules
                  </span>
                  <span className="text-[#2473B8] font-bold">High Growth</span>
                </div>
              </div>
            </div>
          </RevealItem>
        )}

        {/* Tab 3: Agent Partnership */}
        {activeTab === "tab-agent-partnership" && (
          <RevealItem as="div" className="flex flex-col gap-6">
            <div className="bg-white rounded-2xl p-8 border border-[#c4c6cf]/30 shadow-sm flex flex-col lg:flex-row gap-8 items-center justify-between">
              <div className="flex flex-col gap-3 max-w-2xl">
                <span className="text-[10px] text-[#2473B8] uppercase font-bold tracking-wider">
                  COMMISSION &amp; BUSINESS EXPANSION
                </span>
                <h3 className="text-[28px] leading-[36px] text-[#0358A1] font-bold">
                  Start Earning as an Authorized Telebirr Agent
                </h3>
                <p className="text-[14px] leading-[22px] text-[#44474e]">
                  Join Hidasie Telecom’s network of authorized Telebirr agents.
                  Enjoy top commission rates for cash deposits, withdrawals, and
                  merchant registrations while benefiting from local float
                  liquidity replenishment from our 800+ branch shops.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <div className="flex items-start gap-2 bg-[#EAF3FB] p-2 rounded-xl">
                    <span className="material-symbols-outlined text-[#FBA71C] text-[20px]">
                      verified
                    </span>
                    <div>
                      <span className="text-[10px] text-[#0358A1] font-semibold block">
                        Instant Daily Settlement
                      </span>
                      <span className="text-[12px] text-[#44474e]">
                        Commissions deposited straight to agent wallet
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 bg-[#EAF3FB] p-2 rounded-xl">
                    <span className="material-symbols-outlined text-[#FBA71C] text-[20px]">
                      local_atm
                    </span>
                    <div>
                      <span className="text-[10px] text-[#0358A1] font-semibold block">
                        Continuous Float Liquidity
                      </span>
                      <span className="text-[12px] text-[#44474e]">
                        Rebalance cash float at any Hidasie outlet
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full lg:w-96 bg-[#024A83] text-white p-6 rounded-2xl shadow-md flex flex-col gap-3 shrink-0">
                <span className="text-[10px] text-[#FBA71C] uppercase font-bold">
                  Onboarding Checklist
                </span>
                <ul className="flex flex-col gap-2 text-[12px] text-slate-300">
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-emerald-400 text-[18px]">
                      check_circle
                    </span>
                    <span>Valid Trade License or Kebele ID</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-emerald-400 text-[18px]">
                      check_circle
                    </span>
                    <span>TIN Registration Certificate</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-emerald-400 text-[18px]">
                      check_circle
                    </span>
                    <span>Dedicated Android or iOS Smartphone</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-emerald-400 text-[18px]">
                      check_circle
                    </span>
                    <span>Initial working capital float (min. 5,000 ETB)</span>
                  </li>
                </ul>
                <a
                  className="w-full py-2.5 rounded-full bg-[#FBA71C] hover:bg-[#D98A10] text-[#024A83] text-[12px] font-bold text-center transition-all shadow-md mt-2"
                  href="#"
                >
                  Apply for Agent Credentials
                </a>
              </div>
            </div>
          </RevealItem>
        )}

        {/* Dual Pillars Grid */}
        <Reveal as="div" stagger={0.12} className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
          {/* Pillar A */}
          <RevealItem className="lg:col-span-6 bg-white rounded-2xl p-8 shadow-sm border border-[#c4c6cf]/30 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-gold/10 flex items-center justify-center text-[#FBA71C]">
                    <span
                      className="material-symbols-outlined text-[22px]"
                      style={{ fontVariationSettings: '"FILL" 1' }}
                    >
                      account_balance_wallet
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#44474e] uppercase tracking-wider block font-semibold">
                      OFFICIAL SUPERAGENT NETWORK
                    </span>
                    <span className="text-[18px] leading-[26px] text-[#0358A1] font-bold">
                      Telebirr Cash Liquidity &amp; Hubs
                    </span>
                  </div>
                </div>
                <span className="text-[10px] bg-[#FFD99A] text-[#C47B00] px-2 py-0.5 rounded-full font-bold">
                  1.34B ETB VOLUME
                </span>
              </div>
              <p className="text-[14px] leading-[22px] text-[#44474e]">
                The commencement of Telebirr Digital Financial Services plays a
                vital role in realizing Digital Ethiopia. Hidasie Telecom
                realized the registration of 232,812 new customers, expanding
                financial inclusiveness across 800+ shops with 1.34 Billion ETB
                in e-money sales during the budget year.
              </p>
              <div className="h-48 w-full rounded-xl overflow-hidden relative shadow-inner">
                <img
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjYIcdew1Sn8M9IElCSBCdJVZ5CfGq_XuyWB-C7OOyB_DADjj6Qq_FG_t9ust9nfBDMbmIMOlpNhCJCuDCo6Qqhoa4VSAKw1jTIqWaZIjJDlmFByfBTwI74fCfxaW6lzaTyH9HmABvkgmb-qLI1DuHiTAj2fvyagaQXiPfQf74Htvstk0S2HGYIDnX92sDCrRXVti5AdlA-ZrXJclqakH5L5VOTQq5Hw5t-XenE6Jxcdcfvcb0AZez"
                  alt="Telebirr Counter"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#024A83]/80 via-transparent to-transparent flex items-end p-4">
                  <span className="text-[10px] text-white flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-[#FBA71C]">
                      check_circle
                    </span>
                    Authorized Cash-In, Cash-Out &amp; Merchant Onboarding Hub
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
                <div className="p-2 bg-[#EAF3FB] rounded-lg">
                  <span className="text-[10px] text-[#74777f] block font-semibold">
                    CITIZENS REGISTERED
                  </span>
                  <span className="text-[18px] leading-[26px] text-[#0358A1] font-bold">
                    232,812
                  </span>
                </div>
                <div className="p-2 bg-[#EAF3FB] rounded-lg">
                  <span className="text-[10px] text-[#74777f] block font-semibold">
                    SALES TURNOVER
                  </span>
                  <span className="text-[18px] leading-[26px] text-[#2473B8] font-bold">
                    1.34B ETB
                  </span>
                </div>
                <div className="p-2 bg-[#EAF3FB] rounded-lg col-span-2 sm:col-span-1">
                  <span className="text-[10px] text-[#74777f] block font-semibold">
                    SERVICE HUBS
                  </span>
                  <span className="text-[18px] leading-[26px] text-[#FBA71C] font-bold">
                    800+
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#EAF3FB]">
              <a
                className="text-[12px] text-[#2473B8] font-semibold hover:underline flex items-center gap-1"
                href="#"
              >
                <span>Access Telebirr Agent Wallet</span>
                <span className="material-symbols-outlined text-[16px]">
                  arrow_forward
                </span>
              </a>
              <span className="text-[10px] text-[#74777f]">
                Lic. NBE/ET-092
              </span>
            </div>
          </RevealItem>

          {/* Pillar B */}
          <RevealItem className="lg:col-span-6 bg-white rounded-2xl p-8 shadow-sm border border-[#c4c6cf]/30 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#2473B8]/10 flex items-center justify-center text-[#2473B8]">
                    <span
                      className="material-symbols-outlined text-[22px]"
                      style={{ fontVariationSettings: '"FILL" 1' }}
                    >
                      cell_tower
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#44474e] uppercase tracking-wider block font-semibold">
                      OFFICIAL MASTER FRANCHISE
                    </span>
                    <span className="text-[18px] leading-[26px] text-[#0358A1] font-bold">
                      Ethio Telecom Franchised Outlets
                    </span>
                  </div>
                </div>
                <span className="text-[10px] bg-[#EAF3FB] text-[#0358A1] px-2 py-0.5 rounded-full font-bold">
                  800+ SHOPS
                </span>
              </div>
              <p className="text-[14px] leading-[22px] text-[#44474e]">
                Acting as the extended arm of the national carrier, Hidasie’s
                franchised centers handle frontline SIM registration, identity
                verification, 4G/5G upgrade provisioning, eSIM swap, and
                enterprise broadband onboarding under unified federal quality
                metrics.
              </p>
              <div className="h-48 w-full rounded-xl overflow-hidden relative shadow-inner">
                <img
                  className="w-full h-full object-cover"
                  // src="https://lh3.googleusercontent.com/aida-public/AB6AXuCppgQ8KOyjyYtDWJXO1r1_baKa4UXRcC1pbQp-IHM1iogr6fpt0DCWlquIHYo7wNO2lebMmBikW-q-TtsP-7HFLsPL_83nlPab1_mAaKr9bhlCtKT3EM-RhiadnZwlP1XZDJi-jyXJzsnidIfd0TUK5OOMyDzqRBF1I5cob2iuop21Y3W3mhwX-bahcMnQAaNMoBeO1pxHbs6bOdYuzYfBpgT4fFp4IdzisdCWF_moS0g8JNQAo4Gb"
                  src="https://www.reuters.com/resizer/v2/AU5J326QQNKPHK4SGPOHRNSZJE.jpg?auth=a7d873ed605fd296723f8cf906858a8437a674fd3022f7ad725658d7b29e8594"
                  alt="Franchise store"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#024A83]/80 via-transparent to-transparent flex items-end p-4">
                  <span className="text-[10px] text-white flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-[#FBA71C]">
                      check_circle
                    </span>
                    Official National SIM Reroute &amp; Verification Centers
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="p-2 bg-[#EAF3FB] rounded-lg flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#2473B8] text-[20px]">
                    sim_card
                  </span>
                  <span className="text-[12px] text-[#024A83] font-medium">
                    New 4G/5G SIM Issue &amp; eSIM
                  </span>
                </div>
                <div className="p-2 bg-[#EAF3FB] rounded-lg flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#2473B8] text-[20px]">
                    router
                  </span>
                  <span className="text-[12px] text-[#024A83] font-medium">
                    Fiber &amp; Fixed Wireless (FWA)
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#EAF3FB]">
              <a
                className="text-[12px] text-[#2473B8] font-semibold hover:underline flex items-center gap-1"
                href="#"
              >
                <span>Find Franchise Verification Desk</span>
                <span className="material-symbols-outlined text-[16px]">
                  arrow_forward
                </span>
              </a>
              <span className="text-[10px] text-[#74777f]">
                Nationwide Coverage
              </span>
            </div>
          </RevealItem>
        </Reveal>
      </Reveal>
    </Reveal>
  );
};

// --- Onboarding 3-Step Process Section ---
const OnboardingSection = () => (
  <Reveal as="section" className="w-full bg-[#F8FAFC] px-4 py-12 sm:px-6 lg:py-14" id="onboarding">
    <div className="max-w-[1440px] mx-auto flex flex-col gap-12">
      <RevealItem as="div" className="text-center max-w-3xl mx-auto flex flex-col gap-2">
        <span className="text-[12px] text-[#2473B8] font-semibold uppercase tracking-wider">
          ENTREPRENEURIAL ACCELERATION
        </span>
        <h2 className="text-[36px] leading-[44px] text-[#0358A1] font-bold tracking-tight">
          Become an Airtime &amp; EVD Distributor in 3 Steps
        </h2>
        <p className="text-[16px] leading-[26px] text-[#44474e]">
          Empowering Tier 1 super-dealers and Tier 2 local retailers. Launch
          your personal or corporate telecom distribution enterprise with
          carrier-backed security and immediate float provisioning.
        </p>
      </RevealItem>

      {/* 3 Step Cards */}
      <div className="relative flex flex-col gap-6">
        <div className="hidden md:block absolute top-[52px] left-[15%] right-[15%] h-1 bg-[#EAF3FB] z-0">
          <div className="h-full bg-gradient-to-r from-[#0358A1] via-[#2473B8] to-[#FBA71C] w-full rounded-full"></div>
        </div>

        <Reveal as="div" stagger={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          {/* Step 1 */}
          <RevealItem className="bg-white p-8 rounded-2xl shadow-sm border border-[#c4c6cf]/30 flex flex-col justify-between gap-4 relative overflow-hidden transition-all hover:-translate-y-1 hover:shadow-md group">
            <div className="flex items-center justify-between">
              <div className="relative flex items-center justify-center">
                <div className="w-14 h-14 rounded-2xl bg-[#0358A1] text-white font-bold flex items-center justify-center text-[18px] leading-[26px] shadow-md ring-4 ring-[#EAF3FB]">
                  <span>01</span>
                </div>
              </div>
              <span className="text-[10px] text-[#2473B8] bg-[#EAF3FB] px-2 py-1 rounded-full font-bold uppercase tracking-wider flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#2473B8]"></span>{" "}
                STAGE ONE
              </span>
            </div>
            <div>
              <h3 className="text-[22px] leading-[30px] text-[#0358A1] font-bold mb-1 group-hover:text-[#2473B8] transition-colors">
                Register at 800+ Shops
              </h3>
              <p className="text-[14px] leading-[22px] text-[#44474e]">
                Visit any of our 800+ shops nearest to your location to set up
                your authorized distributor profile, complete 15-minute KYC, and
                verify your business credentials.
              </p>
            </div>
            <div className="pt-2 border-t border-[#EAF3FB]">
              <ul className="flex flex-col gap-1 text-[12px] leading-[18px] text-[#44474e]">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-[#FBA71C] shrink-0">
                    check_circle
                  </span>
                  <span>Valid Kebele ID or Trade License</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-[#FBA71C] shrink-0">
                    check_circle
                  </span>
                  <span>Fast-track 15-minute account verification</span>
                </li>
              </ul>
            </div>
          </RevealItem>

          {/* Step 2 */}
          <RevealItem className="bg-white p-8 rounded-2xl shadow-sm border border-[#c4c6cf]/30 flex flex-col justify-between gap-4 relative overflow-hidden transition-all hover:-translate-y-1 hover:shadow-md group">
            <div className="flex items-center justify-between">
              <div className="relative flex items-center justify-center">
                <div className="w-14 h-14 rounded-2xl bg-[#2473B8] text-white font-bold flex items-center justify-center text-[18px] leading-[26px] shadow-md ring-4 ring-[#EAF3FB]">
                  <span>02</span>
                </div>
              </div>
              <span className="text-[10px] text-[#2473B8] bg-[#EAF3FB] px-2 py-1 rounded-full font-bold uppercase tracking-wider flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#2473B8]"></span>{" "}
                STAGE TWO
              </span>
            </div>
            <div>
              <h3 className="text-[22px] leading-[30px] text-[#0358A1] font-bold mb-1 group-hover:text-[#2473B8] transition-colors">
                Connect &amp; Load Float
              </h3>
              <p className="text-[14px] leading-[22px] text-[#44474e]">
                Connect with regional master agents to acquire digital wallet
                float through Telebirr, CBE, or direct bank transfer, or
                configure your developer REST API keys.
              </p>
            </div>
            <div className="pt-2 border-t border-[#EAF3FB]">
              <ul className="flex flex-col gap-1 text-[12px] leading-[18px] text-[#44474e]">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-[#FBA71C] shrink-0">
                    check_circle
                  </span>
                  <span>Wholesale credit lines &amp; flexible float</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-[#FBA71C] shrink-0">
                    check_circle
                  </span>
                  <span>SHMS terminal access &amp; API credentials</span>
                </li>
              </ul>
            </div>
          </RevealItem>

          {/* Step 3 */}
          <RevealItem className="bg-white p-8 rounded-2xl shadow-sm border border-[#c4c6cf]/30 flex flex-col justify-between gap-4 relative overflow-hidden transition-all hover:-translate-y-1 hover:shadow-md group">
            <div className="flex items-center justify-between">
              <div className="relative flex items-center justify-center">
                <div className="w-14 h-14 rounded-2xl bg-[#FBA71C] text-[#024A83] font-bold flex items-center justify-center text-[18px] leading-[26px] shadow-md ring-4 ring-brand-gold/10">
                  <span>03</span>
                </div>
              </div>
              <span className="text-[10px] text-[#024A83] bg-[#FBA71C]/30 px-2 py-1 rounded-full font-bold uppercase tracking-wider flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#FBA71C]"></span>{" "}
                STAGE THREE
              </span>
            </div>
            <div>
              <h3 className="text-[22px] leading-[30px] text-[#0358A1] font-bold mb-1 group-hover:text-[#2473B8] transition-colors">
                Sell &amp; Scale with Margins
              </h3>
              <p className="text-[14px] leading-[22px] text-[#44474e]">
                Buy e-vouchers in bulk and execute instant electronic top-ups
                with guaranteed profit margins. Establish sub-dealer hierarchies
                with automated daily profit reconciliation.
              </p>
            </div>
            <div className="pt-2 border-t border-[#EAF3FB]">
              <ul className="flex flex-col gap-1 text-[12px] leading-[18px] text-[#44474e]">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-[#FBA71C] shrink-0">
                    check_circle
                  </span>
                  <span>Tiered volume discounts &amp; sub-dealer trees</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-[#FBA71C] shrink-0">
                    check_circle
                  </span>
                  <span>Automated daily ledger balance reporting</span>
                </li>
              </ul>
            </div>
          </RevealItem>
        </Reveal>
      </div>

      {/* Support Banner */}
      <RevealItem as="div" className="bg-[#0358A1] text-white rounded-2xl p-8 shadow-lg flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-[#FBA71C] shrink-0">
            <span className="material-symbols-outlined text-[26px]">
              support_agent
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[18px] leading-[26px] text-white font-bold">
              Unmatched Support: Day 4 &amp; Day 5 and Beyond
            </span>
            <p className="text-[14px] leading-[22px] text-slate-300 max-w-2xl">
              Create your own dedicated sub-sellers and receive real-time EVD
              operational troubleshooting. Our regional supervisors and shop
              managers provide ongoing technical, POS hardware, and marketing
              assistance.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <a
            className="px-6 py-3 rounded-full bg-[#FBA71C] hover:bg-[#D98A10] text-[#024A83] text-[12px] font-bold transition-all shadow-md"
            href="#"
          >
            Contact Regional Shop Manager
          </a>
        </div>
      </RevealItem>
    </div>
  </Reveal>
);

// --- Comprehensive Multi-Sector Solutions Section ---
const MultiSectorSolutions = () => (
  <Reveal as="section" className="w-full bg-[#EAF3FB] px-4 py-12 sm:px-6 lg:py-14">
    <div className="max-w-[1440px] mx-auto flex flex-col gap-12">
      <RevealItem as="div" className="flex flex-col gap-1 max-w-3xl">
        <span className="text-[12px] text-[#2473B8] font-semibold uppercase tracking-wider">
          DIVERSIFIED INFRASTRUCTURE
        </span>
        <h2 className="text-[36px] leading-[44px] text-[#0358A1] font-bold tracking-tight">
          Comprehensive Service Solutions Tailored for You
        </h2>
        <p className="text-[16px] leading-[26px] text-[#44474e]">
          Leveraging Hidasie Telecom's institutional logistics, regional
          facilities, and skilled labor force to deliver end-to-end corporate
          and public services across Ethiopia.
        </p>
      </RevealItem>

      {/* 4 Cards Grid */}
      <Reveal as="div" stagger={0.08} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1 */}
        <RevealItem className="bg-white rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between transition-all hover:shadow-md group">
          <div className="h-44 w-full relative overflow-hidden bg-[#EAF3FB]">
            <img
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJ309S_JA0AflJL7_xh9nrfAt6qffz-EPHR0nj_JR9c2qKRNYZqySS7bROSbRbxdqwv1JAY0ZyIxsEZLNKcMddfPVoog1v3aNxDW8zxbcrOm1bGOGrlBZMJ4U6ra2nyLFFIAvJH5vlyvGHZugPm0DAUy9SgOL_4KvdL2CGoh5FMzpje2NS4_-SXX0W_aC89sYUEiMVjImiZJuDJpaaydeykzlUW8n5c_dzYmq4f5KUrxWAVw2tw37j"
              alt="Mobile Phones Distribution"
            />
            <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-[#024A83]/80 text-white text-[10px] font-semibold">
              Hardware
            </div>
          </div>
          <div className="p-6 flex flex-col gap-3 flex-1 justify-between">
            <div className="flex flex-col gap-1">
              <h3 className="text-[18px] leading-[26px] text-[#0358A1] font-bold">
                Mobile Phones Distribution
              </h3>
              <p className="text-[12px] leading-[18px] text-[#44474e]">
                We distribute the latest smartphones and accessories from
                certified top global brands, offering competitive pricing and
                dependable delivery for retailers, resellers, and enterprises.
              </p>
            </div>
            <div className="flex flex-col gap-2 pt-2">
              <span className="text-[10px] text-[#74777f] flex items-center gap-1 font-medium">
                <span className="material-symbols-outlined text-[14px] text-[#FBA71C]">
                  check_circle
                </span>
                Samsung, Tecno, Infinix &amp; OEM Partners
              </span>
              <a
                className="text-[10px] text-[#2473B8] font-semibold hover:underline inline-flex items-center gap-1"
                href="#"
              >
                <span>Request Wholesale Catalog</span>
                <span className="material-symbols-outlined text-[14px]">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </RevealItem>

        {/* Card 2 */}
        <RevealItem className="bg-white rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between transition-all hover:shadow-md group">
          <div className="h-44 w-full relative overflow-hidden bg-[#EAF3FB]">
            <img
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWEg_InvJ4mvTCx3wlZRbSlUEZI8f8V7ZVhvjW7oWAE2xj8VlpZIHFcwSU-JMTTXfS1i-UBnElTCUC6NT-po3A6Qc2KW3P6pQDSpDLVzjamB8808B_wlBv3PImi6cW-4kIAABauxLULz26zhg60cIg7AC-2jmHlgLcQ3iG1CyeoR-eX2TJSJH9AffATq4RIhwirykxhAAtnrUJOYqvmUvBZfHqFZGHPADYjPqhBaakmdbHr1HEFqcC"
              alt="Vehicles Maintenance"
            />
            <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-[#024A83]/80 text-white text-[10px] font-semibold">
              Automotive Hub
            </div>
          </div>
          <div className="p-6 flex flex-col gap-3 flex-1 justify-between">
            <div className="flex flex-col gap-1">
              <h3 className="text-[18px] leading-[26px] text-[#0358A1] font-bold">
                Vehicles Maintenance Services
              </h3>
              <p className="text-[12px] leading-[18px] text-[#44474e]">
                Reliable vehicle overhaul, repair, and computerized inspection
                services at our Kirkos Teshale Garage facility to keep
                institutional and corporate logistics fleets running at peak
                efficiency.
              </p>
            </div>
            <div className="flex flex-col gap-2 pt-2">
              <span className="text-[10px] text-[#74777f] flex items-center gap-1 font-medium">
                <span className="material-symbols-outlined text-[14px] text-[#FBA71C]">
                  check_circle
                </span>
                Fleet Contracts &amp; Scheduled Care
              </span>
              <a
                className="text-[10px] text-[#2473B8] font-semibold hover:underline inline-flex items-center gap-1"
                href="#"
              >
                <span>Book Fleet Service</span>
                <span className="material-symbols-outlined text-[14px]">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </RevealItem>

        {/* Card 3 */}
        <RevealItem className="bg-white rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between transition-all hover:shadow-md group">
          <div className="h-44 w-full relative overflow-hidden bg-[#EAF3FB]">
            <img
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhFxmqBuS_JngCvxaKZDz5IXiu2zuBTVX0foVGcd3QNIWkbiztS2i6dQ4LUf8EaFyrKqFTTGBcyrc4RvdRGbuoiAD0Oj3HmipB7r2-GBKkyPyxglXzTw8oZbHPp4aAwoIlx6mFNSQt7cbkp2Lt-HomaictFoqIe-rhltx7yUWYG-CN0qbL82N-cKvcMBnY289v4NiTQUZw9WInpYmaJOz3vTMZE--lXrL3NhEcLRicj6T8niq-X4AS"
              alt="Office Cleaning"
            />
            <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-[#024A83]/80 text-white text-[10px] font-semibold">
              Facility Ops
            </div>
          </div>
          <div className="p-6 flex flex-col gap-3 flex-1 justify-between">
            <div className="flex flex-col gap-1">
              <h3 className="text-[18px] leading-[26px] text-[#0358A1] font-bold">
                Janitorial &amp; Office Cleaning
              </h3>
              <p className="text-[12px] leading-[18px] text-[#44474e]">
                Professional hygiene solutions tailored for headquarters and
                commercial properties, ensuring pristine, healthy, and
                productive working spaces with vetted staff and certified
                eco-friendly supplies.
              </p>
            </div>
            <div className="flex flex-col gap-2 pt-2">
              <span className="text-[10px] text-[#74777f] flex items-center gap-1 font-medium">
                <span className="material-symbols-outlined text-[14px] text-[#FBA71C]">
                  check_circle
                </span>
                ISO-Certified Workplace Sanitation
              </span>
              <a
                className="text-[10px] text-[#2473B8] font-semibold hover:underline inline-flex items-center gap-1"
                href="#"
              >
                <span>Corporate Facilities Inquiries</span>
                <span className="material-symbols-outlined text-[14px]">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </RevealItem>

        {/* Card 4 */}
        <RevealItem className="bg-white rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between transition-all hover:shadow-md group">
          <div className="h-44 w-full relative overflow-hidden bg-[#EAF3FB]">
            <img
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQUFTXEXnEI1Vrp7aj15a9dJYBWOVvX76_Uyj7JutKnYoBiEUZQO8AeKC7L0B_3lGZxzSU2EX6muoUzRKlNt5RCY5JMTcx_TA-jB5VsGWFDhqDIK-aDTT8SZfBs6-kxNK5LFau5gs9rkRAWVLfWoQeM3G81PyxHwo-iTqoJ5fLmD2SLoadACc-4OTpVembV9mpUrpngV3sbqn59r-y9Iy9J7ZIn-skInGV_qORNflUVhgDSDjbBzaZ"
              alt="Renewable Energy"
            />
            <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-[#024A83]/80 text-white text-[10px] font-semibold">
              Green Energy
            </div>
          </div>
          <div className="p-6 flex flex-col gap-3 flex-1 justify-between">
            <div className="flex flex-col gap-1">
              <h3 className="text-[18px] leading-[26px] text-[#0358A1] font-bold">
                Renewable Energy Distribution
              </h3>
              <p className="text-[12px] leading-[18px] text-[#44474e]">
                Supplying high-efficiency solar panels, hybrid inverters, and
                lithium storage solutions for homes, businesses, and off-grid
                communities, reducing reliance on conventional power grids.
              </p>
            </div>
            <div className="flex flex-col gap-2 pt-2">
              <span className="text-[10px] text-[#74777f] flex items-center gap-1 font-medium">
                <span className="material-symbols-outlined text-[14px] text-[#FBA71C]">
                  check_circle
                </span>
                Off-Grid Solar Kits &amp; Microgrids
              </span>
              <a
                className="text-[10px] text-[#2473B8] font-semibold hover:underline inline-flex items-center gap-1"
                href="#"
              >
                <span>Explore Solar Solutions</span>
                <span className="material-symbols-outlined text-[14px]">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </RevealItem>
      </Reveal>
    </div>
  </Reveal>
);
// --- Main Page Component ---
export default function HidasieTelecomApp() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] font-['Rubik',sans-serif] text-[14px] leading-[22px] text-[#024A83] antialiased">
      <HeadAssets />
      <main className="w-full bg-[#F8FAFC] min-h-screen">
        <div className="flex flex-col w-full">
          <HeroSection />
          <EVDSection />
          <TelebirrSection />
          <OnboardingSection />
          <MultiSectorSolutions />
        </div>
      </main>
    </div>
  );
}
