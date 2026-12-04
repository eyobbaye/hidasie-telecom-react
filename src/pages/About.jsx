import React from "react";
import {
  Home,
  ChevronRight,
  Compass,
  Target,
  Play,
  CheckCircle2,
  Mail,
  Info,
  Phone,
  Smartphone
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { Reveal, RevealItem } from "../components/Reveal";

const AboutPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24">
      {/* Header Banner */}
      <Reveal as="section" className="relative overflow-hidden border-b border-white/20 bg-gradient-to-r from-brand-navy to-brand-lightBlue py-14 text-white sm:py-20">
        {/* Background Decorations */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border border-brand-gold" />

          <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-brand-gold/10 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            className="mb-6 flex items-center gap-2 text-xs font-semibold text-white/75"
            aria-label="Breadcrumb"
          >
            <button
              type="button"
              onClick={() => navigate("/")}
              className="flex cursor-pointer items-center gap-1 transition-colors hover:text-brand-gold"
            >
              <Home className="h-3.5 w-3.5" />
              <span>Home</span>
            </button>

            <ChevronRight className="h-3 w-3 text-white/60" />

            <span className="text-brand-gold">About Us</span>
          </nav>

          {/* Hero Content */}
          <div className="max-w-3xl">
            <span className="mb-4 inline-block rounded-full border border-brand-gold/30 bg-brand-gold/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-gold">
              Our Journey & Leadership
            </span>

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              Pioneering Digital Inclusion Across Ethiopia
            </h1>

            <p className="mt-4 text-sm font-normal leading-relaxed text-slate-300 sm:text-base">
              Founded in 2011 as a broad-based public share company (አክሲዮን ማህበር)
              owned by more than 280,000 Ethiopian citizens. Today, we stand as
              the primary master distributor for ethio telecom nationwide.
            </p>
          </div>
        </div>
      </Reveal>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        {/* Story & Background */}
        <Reveal as="section" className="mb-16 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Building Image */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 shadow-2xl">
              <img
                src="../assets/Headquarter-Building.webp"
                alt="Hidasie Telecom Headquarters"
                className="h-[400px] w-full object-cover"
                referrerPolicy="no-referrer"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-slate-950/80 via-transparent to-transparent p-6">
                <div className="text-white">
                  <span className="block text-xs font-bold uppercase tracking-widest text-brand-gold">
                    Corporate Headquarters
                  </span>

                  <p className="text-sm font-semibold text-slate-200">
                    Addis Ababa, 22 In Front of golagol tower, 
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Story Content */}
          <div className="space-y-5 lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-goldHover">
              Our Historic Foundation
            </span>

            <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-4xl">
              Empowering Millions Through Broad-Based Public Ownership
            </h2>

            <p className="text-sm leading-relaxed text-slate-600">
              Hidasie Telecom S.C. was established with the transformative
              conviction that telecommunications distribution should create
              grassroots prosperity. Over 280,000 citizens from civil servants
              to smallholders joined hands to create an unprecedented
              distribution powerhouse.
            </p>

            <p className="text-sm leading-relaxed text-slate-600">
              Over the past 13+ years, we have grown from a modest airtime
              distributor to Ethiopia's premier master franchise network,
              operating more than 800 retail stores, managing 20,000+ certified
              sales agents, and processing billions of birr in Telebirr mobile
              money transactions annually.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => {
                  // Add your video modal logic here
                  console.log("Watch Corporate Documentary");
                }}
                className="flex cursor-pointer items-center gap-2 rounded-xl bg-brand-navy px-5 py-2.5 text-xs font-bold text-white transition-all hover:bg-brand-dark"
              >
                <Play className="h-3.5 w-3.5 fill-current text-brand-gold" />

                <span>Watch Corporate Documentary</span>
              </button>

              <button
                type="button"
                onClick={() => navigate("/services")}
                className="flex cursor-pointer items-center gap-2 rounded-xl bg-brand-gold px-5 py-2.5 text-xs font-bold text-slate-950 transition-all hover:bg-brand-goldHover"
              >
                <span>Explore Our Services</span>

                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </Reveal>
        {/* Vision & Mission */}
        <Reveal as="section" stagger={0.1} className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Vision Card */}
          <RevealItem className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-8 shadow-sm">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-gold/10 bg-brand-gold/10 text-brand-goldHover">
              <Compass className="h-6 w-6" />
            </div>

            <h3 className="mb-3 text-xl font-bold text-brand-navy">
              Our Corporate Vision
            </h3>

            <p className="mb-4 text-sm leading-relaxed text-slate-600">
              To be the most trusted, reliable, and technologically advanced
              distribution and service company in East Africa, bridging the
              digital divide and enabling financial inclusion for every citizen.
            </p>

            <ul className="space-y-2 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-emerald-600" />

                <span>
                  100% digital accessibility in both urban centers and remote
                  woredas
                </span>
              </li>

              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-emerald-600" />

                <span>
                  Expanding next-generation green energy & clean technology
                  retail
                </span>
              </li>
            </ul>
          </RevealItem>

          {/* Mission Card */}
          <RevealItem className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-8 shadow-sm">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-navy/10 bg-brand-navy/10 text-brand-navy">
              <Target className="h-6 w-6" />
            </div>

            <h3 className="mb-3 text-xl font-bold text-brand-navy">
              Our Corporate Mission
            </h3>

            <p className="mb-4 text-sm leading-relaxed text-slate-600">
              To deliver exceptional customer care, authentic telecom
              merchandise, and secure fintech services through an extensive,
              high-integrity franchise network while generating sustainable
              value for our 2,800+ shareholders.
            </p>

            <ul className="space-y-2 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-emerald-600" />

                <span>
                  Standardized SLAs across all 800+ franchised ethio telecom
                  shops
                </span>
              </li>

              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-emerald-600" />

                <span>
                  Zero-latency liquidity management for retail agents &
                  merchants
                </span>
              </li>
            </ul>
          </RevealItem>
        </Reveal>
        {/* Shareholder Structure */}
        <Reveal as="section" className="mb-16 rounded-3xl border border-white/20 bg-brand-navy p-8 text-white sm:p-12">
          <div className="mb-8 max-w-3xl">
            <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-brand-gold">
              Equity & Shareholder Trust
            </span>

            <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              A True Citizen-Owned Public Enterprise
            </h3>

            <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
              Managed through the state-of-the-art SHMS (Shareholder Management
              System) platform, ensuring full transparency, digital certificate
              verification, and annual dividend disbursements directly into
              shareholder bank accounts.
            </p>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 gap-6 border-t border-white/20 pt-6 md:grid-cols-4">
            {/* Shareholders */}
            <div>
              <span className="block text-3xl font-extrabold text-brand-gold sm:text-4xl">
                2.8K+
              </span>

              <span className="mt-1 block text-xs font-semibold uppercase tracking-wider text-white/70">
                Active Shareholders
              </span>
            </div>

            {/* Stores */}
            <div>
              <span className="block text-3xl font-extrabold text-white sm:text-4xl">
                800+
              </span>

              <span className="mt-1 block text-xs font-semibold uppercase tracking-wider text-white/70">
                Store Network
              </span>
            </div>

            {/* Agents */}
            <div>
              <span className="block text-3xl font-extrabold text-white sm:text-4xl">
                2.0K+
              </span>

              <span className="mt-1 block text-xs font-semibold uppercase tracking-wider text-white/70">
                Field Sales Agents
              </span>
            </div>

            {/* Years */}
            <div>
              <span className="block text-3xl font-extrabold text-emerald-400 sm:text-4xl">
                13+
              </span>

              <span className="mt-1 block text-xs font-semibold uppercase tracking-wider text-white/70">
                Years of Profitability
              </span>
            </div>
          </div>
        </Reveal>
        {/* Team Section */}
        <Reveal as="section" className="bg-[#0358A1] px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            {/* Team Header */}
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <span className="mb-3 inline-block text-sm font-bold uppercase tracking-[0.2em] text-[#FBA71C]">
                Our Team
              </span>

              <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                Team Members
              </h2>

              <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-[#FBA71C]" />

              <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg">
                Our team is composed of experienced professionals who work
                together to provide the best services to our clients.
              </p>
            </div>

            {/* Team Grid */}
            <Reveal as="div" stagger={0.06} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {/* ================= TEAM MEMBER 1 ================= */}
              {[
                {
                  name: "Anteneh Agar",
                  position: "CEO",
                  phone: "0968265504",
                  email: "anteneh.agar@hidasietelecom.et",
                  image: "/assets/team/anteneh.webp",
                },
                {
                  name: "Sileshi Demelew",
                  position: "CEO Advisor",
                  phone: "0917803534",
                  email: "sileshi.demelew@hidasietelecom.et",
                  image: "/assets/team/sileshi.webp",
                },
                {
                  name: "Esayas Bekele",
                  position: "Internal Audit Dep't Head",
                  phone: "0968265774",
                  email: "esayas.bekele@hidasietelecom.et",
                  image: "/assets/ht.webp",
                },
                {
                  name: "Sofonias Lule",
                  position: "Information Technology Dep't Head",
                  phone: "0968263511",
                  email: "sofonias.lule@hidasietelecom.et",
                  image: "/assets/team/sophonias.webp",
                },
                {
                  name: "Eshetu Megerssa",
                  position: "Sales & Marketing Dep't Head",
                  phone: "0982828212",
                  email: "eshetu.megerssa@hidasietelecom.et",
                  image: "/assets/team/eshetu.webp",
                },
                {
                  name: "Birhane Demeke",
                  position: "Human Resource Dep't Head",
                  phone: "0947746769",
                  email: "birhane.demeke@hidasietelecom.et",
                  image: "/assets/team/Birhane.webp",
                },
                {
                  name: "Samson Girmay",
                  position: "Legal Service Dep't Head",
                  phone: "0968265013",
                  email: "samson.girmay@hidasietelecom.et",
                  image: "/assets/team/sasmon.webp",
                },
                {
                  name: "Lamboro Hirgeto",
                  position: "Vehicle Maintenance Dep't Head",
                  phone: "0937323232",
                  email: "lamboro.hirgeto@hidasietelecom.et",
                  image: "/assets/team/lamboro.webp",
                },
                {
                  name: "Adnan Kubes",
                  position: "Procurement & Property Admin Dep't Head",
                  phone: "0942394041",
                  email: "adnan.kubes@hidasietelecom.et",
                  image: "/assets/ht.webp",
                },
                {
                  name: "Tayework Fantaye",
                  position: "Finance Dep't Head",
                  phone: "0968265745",
                  email: "tayework.fantaye@hidasietelecom.et",
                  image: "/assets/team/Taye.webp",
                },
                {
                  name: "Hailemichael Tadesse",
                  position: "Corporate Strategy & Business Dev't Dep't Head",
                  phone: "0911502625",
                  email: "hailemichael.tadesse@hidasietelecom.et",
                  image: "/assets/team/H-michael.webp",
                },
              ].map((member) => (
                <RevealItem
                  key={member.name}
                  className="
                    group
                    relative
                    w-full
                    aspect-square
                    max-w-[640px]
                    mx-auto
                    overflow-hidden
                    rounded-[32px]
                    bg-white
                    shadow-xl
                    transition-all
                    duration-500
                    hover:-translate-y-2
                    hover:shadow-2xl
                    border-b-4
                    border-transparent
                    hover:border-[#FBA71C]
                    cursor-pointer
                  "
                >
                  {/* Profile Image (Transitions to Avatar on Hover) */}
                  <div
                    className="
                      absolute
                      inset-0
                      z-10
                      h-full
                      w-full
                      overflow-hidden
                      bg-white
                      transition-all
                      duration-500
                      ease-in-out
                      group-hover:left-3
                      group-hover:top-3
                      group-hover:h-[96px]
                      group-hover:w-[96px]
                      group-hover:rounded-full
                      group-hover:border-[4px]
                      group-hover:border-[#2473B8]
                      group-hover:shadow-md
                      group-hover:z-30
                    "
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      className="
                        h-full
                        w-full
                        object-cover
                        object-top
                        transition-all
                        duration-500
                        ease-in-out
                      "
                    />
                  </div>

                  {/* Sliding Dark Navy Details Panel */}
                  <div
                    className="
                      absolute
                      inset-x-0
                      bottom-0
                      z-20
                      h-full
                      w-full
                      bg-[#0358A1]
                      transition-all
                      duration-500
                      ease-in-out
                      top-[78%]
                      rounded-t-[28px]
                      group-hover:top-[20%]
                      group-hover:rounded-tl-[80px]
                      group-hover:rounded-tr-[24px]
                      group-hover:rounded-b-[28px]
                    "
                  >
                    {/* Resting Bottom Bar (before hover) */}
                    <div
                      className="
                        absolute
                        top-0
                        inset-x-0
                        flex
                        h-[22%]
                        items-center
                        justify-between
                        px-4
                        sm:px-5
                        transition-opacity
                        duration-300
                        group-hover:opacity-0
                        group-hover:pointer-events-none
                      "
                    >
                      <div className="min-w-0 pr-2">
                        <h3 className="truncate text-sm font-bold text-white">
                          {member.name}
                        </h3>
                        <p className="truncate text-xs font-semibold text-[#FBA71C]">
                          {member.position}
                        </p>
                      </div>

                      <span
                        className="
                          inline-flex
                          shrink-0
                          items-center
                          gap-1.5
                          rounded-full
                          bg-white
                          px-3.5
                          py-1
                          text-xs
                          font-bold
                          text-[#0358A1]
                          shadow-sm
                        "
                      >
                        More
                        <Info size={14} className="stroke-[2.5]" />
                      </span>
                    </div>

                    {/* Detailed Content (visible on hover) */}
                    <div
                      className="
                        flex
                        h-full
                        w-full
                        flex-col
                        opacity-0
                        transition-all
                        duration-500
                        delay-100
                        group-hover:opacity-100
                      "
                    >
                      {/* Name & Position (placed to the right of the circular avatar) */}
                      <div className="min-h-[58px] pl-[116px] pr-3 pt-3 flex flex-col justify-center">
                        <h3 className="text-base font-bold leading-tight text-white">
                          {member.name}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs font-semibold leading-tight text-[#FBA71C]">
                          {member.position}
                        </p>
                      </div>

                      {/* Contact & Address Details (placed below avatar) */}
                      <div className="flex flex-1 flex-col justify-between px-6 pt-5 pb-5">
                        <div className="space-y-2.5">
                          <a
                            href={`tel:${member.phone}`}
                            className="
                              flex
                              items-center
                              gap-3
                              text-xs
                              sm:text-sm
                              text-white/95
                              transition-colors
                              hover:text-[#FBA71C]
                            "
                          >
                            <Smartphone
                              size={16}
                              className="shrink-0 text-[#FBA71C]"
                            />
                            <span className="font-medium tracking-wide">
                              {member.phone}
                            </span>
                          </a>

                          <a
                            href={`mailto:${member.email}`}
                            className="
                              flex
                              items-center
                              gap-3
                              text-xs
                              sm:text-sm
                              text-white/95
                              transition-colors
                              hover:text-[#FBA71C]
                            "
                          >
                            <Mail
                              size={16}
                              className="shrink-0 text-[#FBA71C]"
                            />
                            <span className="truncate font-medium">
                              {member.email}
                            </span>
                          </a>
                        </div>

                        <p className="mb-16 sm:mb-12 text-[16px] sm:text-xs leading-relaxed text-white/85">
                          {member.address ||
                            "Tele Garage, Debrezeit Road, 2nd floor Addis Ababa, Ethiopia P.O. BOX: 13149"}
                        </p>
                      </div>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </Reveal>
          </div>
        </Reveal>
      </main>
    </div>
  );
};

export default AboutPage;
