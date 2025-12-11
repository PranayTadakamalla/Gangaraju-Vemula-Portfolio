"use client"

import React, { useRef, useState, useEffect } from "react"
import { Mail, Phone, MapPin, Linkedin } from "lucide-react"
import emailjs from "@emailjs/browser"

// ----------------------
// CONFIG - change here or via .env.local (recommended)
// ----------------------
// Put these in .env.local at project root as:
// NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxx
// NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_yyy
// NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=public_zzz
const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_dummy_ABC123"
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_dummy_XYZ789"
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "public_dummy_000111"
// ----------------------

export default function Contact() {
  const formRef = useRef<HTMLFormElement | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    // emailjs.init can throw if the SDK isn't fully ready — wrap in try/catch
    if (typeof PUBLIC_KEY !== "undefined" && PUBLIC_KEY) {
      try {
        emailjs.init(PUBLIC_KEY)
      } catch (e) {
        console.warn("EmailJS init error", e)
      }
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formRef.current) return

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      alert(
        "EmailJS keys not configured. Add NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY to .env.local",
      )
      return
    }

    setSending(true)
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current)
      setSubmitted(true)
      formRef.current.reset()
      setTimeout(() => setSubmitted(false), 3000)
    } catch (err) {
      console.error("EmailJS error:", err)
      alert("Failed to send message. Check console for details.")
    } finally {
      setSending(false)
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 px-4 bg-gradient-to-b from-slate-900 via-red-900/15 to-slate-900 relative overflow-hidden"
    >
      <div className="absolute top-20 right-20 w-96 h-96 bg-red-400/8 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-pink-400/8 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-1200 ${isVisible ? "opacity-100" : "opacity-0"}`}
          style={{
            transform: isVisible ? "rotateX(0)" : "rotateX(-20px)",
          }}
        >
          <p className="text-red-400 font-semibold text-sm tracking-widest uppercase mb-4">Get In Touch</p>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-red-100 mb-4">
            Contact
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Interested in discussing a project? I'm always available to chat about architecture and innovation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left column (contact info) */}
          <div
            className={`space-y-8 transition-all duration-1200 ${isVisible ? "opacity-100" : "opacity-0"}`}
            style={{
              transform: isVisible ? "translateX(0) rotateY(0)" : "translateX(50px) rotateY(20deg)",
            }}
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-red-500/15 border border-red-400/30 flex items-center justify-center flex-shrink-0 hover:border-red-400 transition-colors">
                  <Mail className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">Email</p>
                  <a href="mailto:gangarajuvemula17@gmail.com" className="text-slate-300 hover:text-red-400 transition-colors">
                    gangarajuvemula17@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-red-500/15 border border-red-400/30 flex items-center justify-center flex-shrink-0 hover:border-red-400 transition-colors">
                  <Phone className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">Phone</p>
                  <a href="tel:+447919307767" className="text-slate-300 hover:text-red-400 transition-colors">
                    +44 7919 307 767
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-red-500/15 border border-red-400/30 flex items-center justify-center flex-shrink-0 hover:border-red-400 transition-colors">
                  <MapPin className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">Location</p>
                  <p className="text-slate-300">Nottingham, UK</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-red-500/15 border border-red-400/30 flex items-center justify-center flex-shrink-0 hover:border-red-400 transition-colors">
                  <Linkedin className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">LinkedIn</p>
                  <a
                    href="https://linkedin.com/in/gangavemula"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 hover:text-red-400 transition-colors"
                  >
                    linkedin.com/in/gangavemula
                  </a>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="pt-8 border-t border-red-500/20 grid grid-cols-3 gap-4">
              <div>
                <p className="text-2xl font-bold text-red-400">15+</p>
                <p className="text-sm text-slate-400">Years Experience</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-red-400">50+</p>
                <p className="text-sm text-slate-400">Projects Completed</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-red-400">2</p>
                <p className="text-sm text-slate-400">Continents</p>
              </div>
            </div>
          </div>

          {/* Right column (form) */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className={`space-y-6 transition-all duration-1200 ${isVisible ? "opacity-100" : "opacity-0"}`}
            style={{
              transform: isVisible ? "scale(1) translateY(0)" : "scale(0.9) translateY(40px)",
            }}
          >
            <input type="hidden" name="_template" value="default" />

            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-white mb-2">
                Full name
              </label>
              <input
                name="name"
                id="name"
                required
                className="w-full px-4 py-2 border border-red-500/30 rounded bg-slate-800/50 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-red-400/50 focus:border-transparent transition-all"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">
                Email
              </label>
              <input
                name="email"
                id="email"
                type="email"
                required
                className="w-full px-4 py-2 border border-red-500/30 rounded bg-slate-800/50 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-red-400/50 focus:border-transparent transition-all"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-white mb-2">
                Message
              </label>
              <textarea
                name="message"
                id="message"
                required
                rows={5}
                className="w-full px-4 py-2 border border-red-500/30 rounded bg-slate-800/50 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-red-400/50 focus:border-transparent transition-all resize-none"
                placeholder="Your message..."
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="w-full px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold rounded hover:shadow-lg hover:shadow-red-500/30 transition-all duration-300 hover:scale-105 disabled:opacity-60"
            >
              {sending ? "Sending..." : submitted ? "Message Sent!" : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
