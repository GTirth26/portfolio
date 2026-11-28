import React, { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { portfolioData } from "../data/portfolio";
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Copy,
  Check,
  ArrowUpRight,
  Send,
  MessageSquare,
  Clock,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  // Form States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("Full Stack Web App");
  const [message, setMessage] = useState("");

  const [isSending, setIsSending] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setIsSending(true);
    setErrorMsg(null);

    try {
      const response = await fetch("https://formsubmit.co/ajax/5b1958958115212eb453e320b0634699", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          Name: name,
          Email: email,
          "Service / Topic": service,
          "Project Message": message,
          _subject: `⚡ New Portfolio Lead: ${name} (${service})`,
          _template: "table",
          _captcha: "false",
        }),
      });

      const data = await response.json();

      if (response.ok && (data.success === "true" || data.success === true || response.status === 200)) {
        setIsSubmitted(true);
        setName("");
        setEmail("");
        setMessage("");
      } else {
        throw new Error(data.message || "Submission failed. Please try again.");
      }
    } catch (err: any) {
      console.error("Contact Form Error:", err);
      setErrorMsg("Direct dispatch failed. Please use direct email link above.");
    } finally {
      setIsSending(false);
    }
  };

  const serviceOptions = [
    "Full Stack Web App",
    "AI Integration",
    "Web Security / VAPT Lab",
    "Database / API Backend",
  ];

  return (
    <section id="contact" className="py-24 relative border-t border-white/[0.06] overflow-hidden scroll-mt-12">
      {/* Background ambient lighting */}
      <div className="ambient-glow bg-emerald-500/10 w-[500px] h-[500px] -bottom-48 left-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading
          number="06"
          tagline="GET IN TOUCH"
          title="LET'S CONNECT & COLLABORATE"
          description="Interested in discussing a software project, engineering role, or cybersecurity collaboration? Send a direct message."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-12 items-start">
          
          {/* Left Column: Direct Channels & SLA (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 cinematic-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between border border-emerald-500/20"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 text-xs font-mono mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>CHANNELS MONITORED</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white uppercase tracking-tight mb-4">
                Direct Contact
              </h3>

              <p className="text-secondary text-sm leading-relaxed mb-8 font-light">
                Feel free to reach out directly via email, phone, or LinkedIn regarding software engineering roles, web applications, or security testing inquiries.
              </p>

              {/* Direct Channel Cards */}
              <div className="space-y-3 mb-8">
                {/* Email */}
                <div className="p-4 rounded-xl bg-surface border border-border flex items-center justify-between group hover:border-emerald-500/30 transition-colors">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="p-2.5 rounded-lg bg-white/[0.04] text-white group-hover:bg-emerald-500/10 group-hover:text-emerald-400 transition-colors">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="text-[10px] font-mono text-muted uppercase block">EMAIL</span>
                      <a
                        href={`mailto:${portfolioData.personal.contact.email}`}
                        className="text-xs font-mono text-white hover:text-emerald-400 hover:underline truncate block"
                      >
                        {portfolioData.personal.contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => copyToClipboard(portfolioData.personal.contact.email, "email")}
                    className="p-2 text-muted hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-md"
                    title="Copy Email"
                    aria-label="Copy Email address"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone */}
                <div className="p-4 rounded-xl bg-surface border border-border flex items-center justify-between group hover:border-emerald-500/30 transition-colors">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="p-2.5 rounded-lg bg-white/[0.04] text-white group-hover:bg-emerald-500/10 group-hover:text-emerald-400 transition-colors">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="text-[10px] font-mono text-muted uppercase block">PHONE</span>
                      <a
                        href={`tel:${portfolioData.personal.contact.phone}`}
                        className="text-xs font-mono text-white hover:text-emerald-400 hover:underline truncate block"
                      >
                        {portfolioData.personal.contact.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => copyToClipboard(portfolioData.personal.contact.phone, "phone")}
                    className="p-2 text-muted hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-md"
                    title="Copy Phone"
                    aria-label="Copy Phone number"
                  >
                    {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="pt-6 border-t border-white/[0.06] space-y-4">
              <div className="flex items-center gap-3 text-xs font-mono text-muted">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span>Response Time: Typically within 24 hours</span>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href={portfolioData.personal.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono uppercase bg-white text-black hover:bg-emerald-400 hover:text-black font-semibold transition-all hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={portfolioData.personal.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono uppercase bg-surface hover:bg-surface-hover text-white border border-border hover:border-emerald-500/40 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7 cinematic-card rounded-2xl p-6 sm:p-8 relative"
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/[0.06]">
              <div className="flex items-center gap-2 text-white font-semibold uppercase tracking-wider text-sm">
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>Send a Direct Message</span>
              </div>
              <span className="text-[11px] font-mono text-emerald-400 uppercase font-medium">
                ● Direct Inbox Dispatch
              </span>
            </div>

            {isSubmitted ? (
              <div className="py-12 px-6 text-center flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-emerald-400/10 border border-emerald-400/30 flex items-center justify-center text-emerald-400 mb-6 animate-pulse">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-white uppercase tracking-tight mb-2">
                  Message Sent Directly!
                </h4>
                <p className="text-secondary text-sm max-w-md mx-auto mb-8 font-light">
                  Thank you! Your message and contact details have been delivered to <span className="text-white font-mono">{portfolioData.personal.contact.email}</span>. You will receive a response shortly.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 rounded-full text-xs font-mono uppercase bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/[0.08] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name & Email in Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono uppercase text-muted mb-2">
                      Your Name <span className="text-emerald-400">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Alex Vance"
                      className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-emerald-500/60 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono uppercase text-muted mb-2">
                      Your Email <span className="text-emerald-400">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. alex@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-emerald-500/60 transition-colors"
                    />
                  </div>
                </div>

                {/* Service Selection */}
                <div>
                  <label className="block text-xs font-mono uppercase text-muted mb-2">
                    Inquiry Area
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {serviceOptions.map((opt) => (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => setService(opt)}
                        className={`p-2.5 rounded-xl text-xs font-mono transition-all text-center border focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                          service === opt
                            ? "bg-white text-black font-semibold border-white"
                            : "bg-surface text-secondary hover:text-white border-border"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message Textarea */}
                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono uppercase text-muted mb-2">
                    Message & Requirements <span className="text-emerald-400">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe project details, role description, or inquiry..."
                    className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-emerald-500/60 transition-colors resize-none"
                  />
                </div>

                {/* Error Banner */}
                {errorMsg && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-mono flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full py-3.5 px-6 rounded-xl font-mono text-xs uppercase font-semibold tracking-wider bg-white text-black hover:bg-emerald-400 hover:text-black transition-all flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    {isSending ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Transmitting Message to Inbox...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
};
