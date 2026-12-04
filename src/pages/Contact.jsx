
import { useState } from "react";
import {
  motion,
  useReducedMotion,
} from "motion/react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
      },
    },
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href =
      `mailto:info@hidasietelecom.et?subject=${encodeURIComponent(
        form.subject
      )}&body=${body}`;
  };

  const inputStyle =
    "w-full rounded-lg border border-blue-100 bg-blue-50/30 px-4 py-4 text-gray-800 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-[#0E488B] focus:bg-white focus:ring-4 focus:ring-[#0E488B]/10";

  const contactItems = [
    {
      icon: "⌖",
      title: "Our Address",
      content: (
        <p className="leading-7 text-gray-500">
          Tele Garage,
          <br />
          Addis Ababa, Ethiopia.
        </p>
      ),
    },
    {
      icon: "@",
      title: "Email Address",
      content: (
        <>
          <a
            href="mailto:info@hidasietelecom.et"
            className="block leading-7 text-gray-500 transition-colors hover:text-[#0E488B]"
          >
            info@hidasietelecom.et
          </a>
          <a
            href="mailto:hr@hidasietelecom.et"
            className="block leading-7 text-gray-500 transition-colors hover:text-[#0E488B]"
          >
            hr@hidasietelecom.et
          </a>
        </>
      ),
    },
    {
      icon: "◷",
      title: "Office Hours",
      content: (
        <p className="leading-7 text-gray-500">
          Monday – Friday
          <br />
          8:30 AM – 5:00 PM
          <br />
          Saturday: 8:30 AM – 12:00 PM
        </p>
      ),
    },
  ];

  return (
    <main className="w-full overflow-hidden bg-white text-gray-900 scroll-smooth">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[440px] items-center overflow-hidden bg-[#0E488B] px-6 py-20 md:px-16 lg:px-32">

        <motion.img
          initial={{
            scale: shouldReduceMotion ? 1 : 1.15,
          }}
          animate={{ scale: 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 1.5 }}
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1600"
          alt="Hidasie Telecom"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#092E5C]/95 via-[#0E488B]/85 to-[#0E488B]/40" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-3xl text-white"
        >
          <motion.span
            variants={fadeUp}
            className="block text-sm font-bold uppercase tracking-[4px] text-[#FAA71D]"
          >
            Contact Us
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-6 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-7xl"
          >
            Rich Experience,
            <br />
            <span className="text-[#FAA71D]">
              With New Approach!
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-base leading-8 text-blue-100 md:text-lg"
          >
            Private national distributor of telecom products
            through more than 800 shops.
          </motion.p>

          <motion.a
            variants={fadeUp}
            href="#contact"
            whileHover={shouldReduceMotion ? {} : {
              y: -5,
              scale: 1.03,
            }}
            whileTap={shouldReduceMotion ? {} : {
              scale: 0.97,
            }}
            className="mt-8 inline-flex items-center gap-5 rounded-lg bg-[#FAA71D] px-8 py-4 font-bold text-[#0E488B] shadow-lg shadow-[#FAA71D]/20 transition-shadow hover:shadow-xl hover:shadow-[#FAA71D]/30"
          >
            Let's Talk <span>↗</span>
          </motion.a>
        </motion.div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="px-6 py-20 md:px-16 lg:px-32"
      >

        {/* Heading */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <motion.span
            variants={fadeUp}
            className="text-sm font-bold uppercase tracking-[4px] text-[#FAA71D]"
          >
            Get In Touch
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="mt-5 text-3xl font-extrabold text-[#0E488B] md:text-5xl"
          >
            We'd Love To Hear From You
          </motion.h2>

          <motion.div
            variants={fadeUp}
            className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#FAA71D]"
          />

          <motion.p
            variants={fadeUp}
            className="mt-5 leading-7 text-gray-500"
          >
            Have questions or need assistance?
            Our team is ready to help you.
          </motion.p>
        </motion.div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-20">

          {/* CONTACT INFORMATION */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-9"
          >

            {contactItems.map((item, index) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={shouldReduceMotion ? {} : {
                  x: 7,
                }}
                className="group flex items-start gap-5 rounded-xl p-4 transition-colors duration-300 hover:bg-blue-50/60"
              >
                <motion.div
                  whileHover={shouldReduceMotion ? {} : {
                    rotate: 8,
                    scale: 1.08,
                  }}
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-2xl text-[#0E488B] transition-all duration-300 ${
                    index === 1
                      ? "bg-[#FAA71D]/15 group-hover:bg-[#FAA71D] group-hover:shadow-lg group-hover:shadow-[#FAA71D]/30"
                      : "bg-[#0E488B]/10 group-hover:bg-[#0E488B] group-hover:text-white group-hover:shadow-lg group-hover:shadow-[#0E488B]/25"
                  }`}
                >
                  {item.icon}
                </motion.div>

                <div>
                  <h3 className="mb-3 text-lg font-bold text-[#0E488B]">
                    {item.title}
                  </h3>

                  {item.content}
                </div>
              </motion.div>
            ))}

            {/* CONTACT NOTE */}
            <motion.div
              variants={fadeUp}
              whileHover={shouldReduceMotion ? {} : {
                y: -5,
              }}
              className="relative overflow-hidden rounded-xl bg-[#0E488B] p-8 text-white shadow-xl shadow-[#0E488B]/20"
            >
              <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#FAA71D]/20 blur-2xl" />

              <div className="relative z-10">
                <span className="mb-3 block text-3xl text-[#FAA71D]">
                  ✦
                </span>

                <h3 className="text-xl font-bold">
                  We Are Here For You!
                </h3>

                <p className="mt-4 leading-7 text-blue-100">
                  Whether you are a customer, partner,
                  or looking for new opportunities,
                  feel free to contact us.
                </p>
              </div>
            </motion.div>

          </motion.div>

          {/* CONTACT FORM */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="rounded-2xl border border-blue-100 bg-white p-6 shadow-xl shadow-[#0E488B]/10 transition-shadow duration-500 hover:shadow-2xl hover:shadow-[#0E488B]/15 md:p-10"
          >

            <span className="text-xs font-bold uppercase tracking-[3px] text-[#FAA71D]">
              Send Us A Message
            </span>

            <h2 className="mb-3 mt-4 text-3xl font-extrabold text-[#0E488B]">
              Get in Touch
            </h2>

            <p className="mb-8 text-sm leading-6 text-gray-500">
              Fill out the form below and we'll be happy
              to hear from you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#0E488B]">
                    Your Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-lg border border-blue-100 bg-blue-50/30 px-4 py-4 text-gray-800 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-[#0E488B] focus:bg-white focus:ring-4 focus:ring-[#0E488B]/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#0E488B]">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full rounded-lg border border-blue-100 bg-blue-50/30 px-4 py-4 text-gray-800 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-[#0E488B] focus:bg-white focus:ring-4 focus:ring-[#0E488B]/10"
                  />
                </div>

              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#0E488B]">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  required
                  className="w-full rounded-lg border border-blue-100 bg-blue-50/30 px-4 py-4 text-gray-800 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-[#0E488B] focus:bg-white focus:ring-4 focus:ring-[#0E488B]/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#0E488B]">
                  Your Message
                </label>

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={6}
                  required
                  className="w-full resize-y rounded-lg border border-blue-100 bg-blue-50/30 px-4 py-4 text-gray-800 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-[#0E488B] focus:bg-white focus:ring-4 focus:ring-[#0E488B]/10"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={shouldReduceMotion ? {} : {
                  y: -3,
                  scale: 1.02,
                }}
                whileTap={shouldReduceMotion ? {} : {
                  scale: 0.97,
                }}
                className="group inline-flex w-full items-center justify-center gap-4 rounded-lg bg-[#0E488B] px-8 py-4 font-bold text-white shadow-lg shadow-[#0E488B]/20 transition-shadow hover:bg-[#093568] hover:shadow-xl hover:shadow-[#0E488B]/30 sm:w-auto"
              >
                Send Message

                <span className="text-[#FAA71D] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>
              </motion.button>

            </form>
          </motion.div>

        </div>
      </section>

      {/* GOOGLE MAP */}
      <motion.section
        initial={{
          opacity: 0,
          y: shouldReduceMotion ? 0 : 40,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.8,
          ease: "easeOut",
        }}
        className="h-[350px] w-full overflow-hidden border-t-4 border-[#FAA71D]"
      >
        <iframe
          title="Hidasie Telecom S.C Location"
          src="https://maps.google.com/maps?q=8.999158930927164,38.75577670527999&t=&z=17&output=embed"
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </motion.section>

    </main>
  );
}
