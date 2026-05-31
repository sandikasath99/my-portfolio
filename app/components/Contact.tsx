"use client";

import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { useScrollReveal } from "@/app/hooks/useScrollReveal";

// 🔧 REPLACE THESE WITH YOUR EMAILJS CREDENTIALS
const EMAILJS_SERVICE_ID = "service_m17z3bw";     // e.g. "service_abc123"
const EMAILJS_TEMPLATE_ID = "template_itsclgh";   // e.g. "template_xyz789"
const EMAILJS_PUBLIC_KEY = "a-s2J5_-x0jFWnzGx";      // e.g. "aBcDeFgHiJkLmNoP"

const socialIcons = [
  { href: "https://web.facebook.com/sandika.s.sathsara", icon: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" },
  { href: "https://www.instagram.com/sandika_sathsara", icon: "M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M7.5 2h9A5.5 5.5 0 0122 7.5v9A5.5 5.5 0 0116.5 22h-9A5.5 5.5 0 012 16.5v-9A5.5 5.5 0 017.5 2z" },
  { href: "https://www.linkedin.com/in/sandika-sathsara/", icon: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z" },
];

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState({ from_name: "", from_email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("Please fill in all fields and try again.");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();

    // Validation
    if (!form.from_name || !form.from_email || !form.subject || !form.message) {
      setErrorMsg("Please fill in all fields and try again.");
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.from_email)) {
      setErrorMsg("Please enter a valid email address.");
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
      return;
    }

    setStatus("sending");

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current!,
        EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
      setForm({ from_name: "", from_email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    } catch (error) {
      console.error("EmailJS error:", error);
      setErrorMsg("Something went wrong. Please try again.");
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  const labelRef    = useScrollReveal({ delay: 0 });
  const titleRef    = useScrollReveal({ delay: 80 });
  const subtitleRef = useScrollReveal({ delay: 160 });
  const field0Ref   = useScrollReveal({ delay: 200 });
  const field1Ref   = useScrollReveal({ delay: 260 });
  const field2Ref   = useScrollReveal({ delay: 320 });
  const field3Ref   = useScrollReveal({ delay: 380 });
  const btnRef      = useScrollReveal({ delay: 440 });
  const socialRef   = useScrollReveal({ delay: 500 });

  return (
    <section id="contact" className="bg-[#0d0d0d] relative overflow-hidden min-h-screen flex items-center">

      {/* Left — person image */}
      <div className="hidden md:block absolute left-0 top-0 h-full w-[70%]">
        <img src="/bg4.png" alt="Profile" className="h-full w-full object-cover object-top select-none pointer-events-none" draggable={false} />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0d0d0d]" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0d0d0d] to-transparent" />
        <div className="absolute bottom-30 left-30 flex items-center gap-4 z-10">
          {socialIcons.map(({ href, icon }, i) => (
            <a key={i} href={href} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-orange-500 text-white transition-colors duration-300">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
              </svg>
            </a>
          ))}
        </div>
      </div>

      {/* Right — contact form */}
      <div className="relative z-10 ml-auto w-full md:w-[58%] px-8 md:px-16 lg:px-20 py-20">

        <div ref={labelRef}>
          <p className="text-orange-500 text-sm font-semibold mb-4 tracking-wide">Get in Touch</p>
        </div>
        <div ref={titleRef}>
          <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-semibold text-white leading-[1.15]">
            Let's Build Something <span className="text-orange-500">—</span><br />Meaningful Together
          </h2>
        </div>
        <div ref={subtitleRef}>
          <p className="text-white text-sm leading-relaxed mb-8 max-w-md mt-4">
            Open to thoughtful collaborations, product discussions, and ideas focused on creating better digital experiences.
          </p>
        </div>

        {/* ✅ formRef is attached here — EmailJS reads field names directly from the form */}
        <form ref={formRef} className="flex flex-col gap-3 max-w-lg" noValidate>
          <div ref={field0Ref}>
            <input
              type="text"
              name="from_name"
              placeholder="Name"
              value={form.from_name}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white/80 placeholder-white/30 text-sm focus:outline-none focus:border-orange-500/50 transition-all duration-300"
            />
          </div>
          <div ref={field1Ref}>
            <input
              type="email"
              name="from_email"
              placeholder="Email"
              value={form.from_email}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white/80 placeholder-white/30 text-sm focus:outline-none focus:border-orange-500/50 transition-all duration-300"
            />
          </div>
          <div ref={field2Ref}>
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white/80 placeholder-white/30 text-sm focus:outline-none focus:border-orange-500/50 transition-all duration-300"
            />
          </div>
          <div ref={field3Ref}>
            <textarea
              name="message"
              placeholder="Message"
              value={form.message}
              onChange={handleChange}
              rows={5}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white/80 placeholder-white/30 text-sm focus:outline-none focus:border-orange-500/50 transition-all duration-300 resize-none"
            />
          </div>

          {/* Status messages */}
          {status === "success" && (
            <p className="text-green-400 text-sm flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Message sent! I'll get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p className="text-red-400 text-sm flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
              {errorMsg}
            </p>
          )}

          <div ref={btnRef}>
            <button
              onClick={handleSubmit}
              disabled={status === "sending"}
              className="group flex items-center justify-center gap-3 w-full rounded-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-300 px-6 py-4 text-sm font-semibold text-white mt-1"
            >
              {status === "sending" ? (
                <>
                  Sending...
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                </>
              ) : (
                <>
                  Let's Connect
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-orange-500 overflow-hidden relative">
                    <svg className="w-3.5 h-3.5 absolute transition-all duration-300 ease-in-out group-hover:translate-x-7 group-hover:opacity-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                    <svg className="w-3.5 h-3.5 absolute -translate-x-7 opacity-0 transition-all duration-300 ease-in-out group-hover:translate-x-0 group-hover:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Mobile social icons */}
        <div ref={socialRef} className="flex md:hidden items-center gap-4 mt-10">
          {socialIcons.map(({ href, icon }, i) => (
            <a key={i} href={href} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-orange-500 text-white transition-colors duration-300">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}