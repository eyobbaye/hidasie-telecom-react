import React from "react";
import { Facebook, Linkedin, Mail, MapPin, Phone, Send, Twitter } from "lucide-react";

export default function Footer() {
  const socials = [[Facebook, "Facebook"], [Twitter, "Twitter"], [Linkedin, "LinkedIn"], [Send, "Telegram"]];
  return (
    <footer
      className="bg-gradient-to-b from-[#024A83] to-[#013662] text-white border-t-4 border-[#FBA71C] pt-16 pb-8"
      id="contact"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="lg:col-span-4 space-y-4">
            <img
              src="/assets/logo-primary.webp"
              alt="Hidasie Telecom"
              className="h-12 w-auto object-contain"
            />
            <p className="text-xs text-white/80 leading-relaxed max-w-sm">
              Providing reliable telecom services and retail solutions when
              looking for automation and reach across all regions with Hidasie
              Telecom nation-building infrastructure.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {socials.map(([Icon, label]) => (
                <a
                  key={label}
                  aria-label={label}
                  className="w-8 h-8 rounded-full bg-[#0358A1] text-[#FBA71C] hover:bg-[#FBA71C] hover:text-[#013662] flex items-center justify-center transition duration-200"
                  href="#contact"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-[#FBA71C] uppercase tracking-wider">
              Contact Us
            </h4>
            <ul className="text-xs text-white/85 space-y-2.5">
              <li className="flex items-start gap-2">
                <Phone size={15} className="text-[#FBA71C] shrink-0 mt-0.5" />
                <span>+251 114 45 57 11 / 6520</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={15} className="text-[#FBA71C] shrink-0 mt-0.5" />
                <span>info@hidasietelecom.et</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={15} className="text-[#FBA71C] shrink-0 mt-0.5" />
                <span>
                  Tele Garage, Debrezeit Road, 2nd floor Addis Ababa, Ethiopia
                  P.O. BOX: 13149
                </span>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-[#FBA71C] uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="text-xs text-white/85 space-y-2">
              {[
                "Admin Portal",
                "Agent Wallet",
                "SHMS Platform",
                "ERP Portal",
                "Staff Web-Mail",
              ].map((item) => (
                <li key={item}>
                  <a
                    className="hover:text-[#FBA71C] transition-colors"
                    href="#home"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-[#FBA71C] uppercase tracking-wider">
              Our Location
            </h4>
            <span className="text-[11px] text-white font-medium block">
              Headquarters: Addis Ababa
            </span>
            <div className="overflow-hidden border border-white/25 relative h-28 bg-[#013662]">
              <iframe
                className="w-full h-full"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d886.4027155853472!2d38.757429421303634!3d8.999004860110118!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b857bfc04d5bb%3A0x117a3bd8c2173595!2sHidasie%20Telecom%20S.C!5e1!3m2!1sen!2set!4v1753270008247!5m2!1sen!2set"
                title="Hidasie Telecom location in Addis Ababa, Ethiopia"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-white/75">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
            <p>© {new Date().getFullYear()} Hidasie Telecom S.C. All rights reserved.</p>
            <p>
              Code with ❤️ by{" "}
              <a
                href="mailto:eyob.bay@gmail.com?subject=Hello%20eyob"
                className="text-[#FBA71C] transition-colors hover:text-white"
              >
                eyob
              </a>
            </p>
          </div>
          <p className="mt-2 sm:mt-0 text-[#FBA71C]/90">
            Connecting Every Home, Business, and Community Across Ethiopia.
          </p>
        </div>
      </div>
    </footer>
  );
}
