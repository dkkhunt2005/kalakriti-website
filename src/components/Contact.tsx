import React, { useState, useRef } from "react";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  CheckCircle2,
  ShieldCheck,
  User,
  Building2,
  ArrowRight,
  ArrowUpRight,
  Zap,
  AlertCircle,
  Check,
} from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { MagneticButton } from "./MagneticButton";
import { InstagramIcon } from "./InstagramIcon";
import { cleanInput, validatePhone, validateEmail } from "../utils/security";
import { CREATIVE_DISCIPLINES } from "../data/disciplines";

interface ContactProps {
  isDark: boolean;
  onOpenLegal?: (tab: "privacy" | "terms") => void;
  selectedServices: string[];
  onToggleService: (serviceLabel: string) => void;
}

interface FormErrors {
  services?: string;
  name?: string;
  phone?: string;
  email?: string;
  consent?: string;
}

export const Contact: React.FC<ContactProps> = ({
  isDark,
  onOpenLegal,
  selectedServices,
  onToggleService,
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [consentAgreed, setConsentAgreed] = useState(false);
  const [botTrap, setBotTrap] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    message: "",
  });

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);

  const toggleService = (serviceLabel: string) => {
    const willHaveItems =
      !selectedServices.includes(serviceLabel) || selectedServices.length > 1;
    onToggleService(serviceLabel);
    if (willHaveItems && errors.services) {
      setErrors((e) => ({ ...e, services: undefined }));
    }
  };

  const buildWhatsAppUrl = (
    servicesList: string[],
    name: string,
    company: string,
    phone: string,
    email: string,
    notes: string,
    includeConsentNote: boolean
  ) => {
    const scopeText = servicesList.length > 0 ? servicesList.join(", ") : "Creative Project Inquiry";
    const lines = [
      `Hi KalaKriti Creative Studio,`,
      ``,
      `*Selected Scope:* ${scopeText}`,
      name ? `*Name:* ${name}` : "",
      company ? `*Company / Brand:* ${company}` : "",
      phone ? `*Phone:* ${phone}` : "",
      email ? `*Email:* ${email}` : "",
      notes ? `*Project Brief:* ${notes}` : "",
      includeConsentNote ? `(Consent agreed under India DPDP Act, 2023)` : "",
    ].filter(Boolean);

    return `https://wa.me/919687478839?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Anti-bot honeypot trap
    if (botTrap.trim() !== "") {
      return;
    }

    const sanitizedName = cleanInput(formData.name, 100);
    const sanitizedCompany = cleanInput(formData.company, 100);
    const sanitizedPhone = cleanInput(formData.phone, 25);
    const sanitizedEmail = cleanInput(formData.email, 150);
    const sanitizedMessage = cleanInput(formData.message, 1500);

    const nextErrors: FormErrors = {};

    if (selectedServices.length === 0) {
      nextErrors.services = "Please select at least one required service.";
    }
    if (sanitizedName.length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!validatePhone(sanitizedPhone)) {
      nextErrors.phone = "Please enter a valid 10–15 digit phone or WhatsApp number.";
    }
    if (!validateEmail(sanitizedEmail)) {
      nextErrors.email = "Please enter a valid official email address.";
    }
    if (!consentAgreed) {
      nextErrors.consent = "Please accept the Terms & Privacy Policy before submitting.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.phone) phoneRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.consent) consentRef.current?.focus();
      return;
    }

    setErrors({});
    const url = buildWhatsAppUrl(
      selectedServices,
      sanitizedName,
      sanitizedCompany,
      sanitizedPhone,
      sanitizedEmail,
      sanitizedMessage,
      true
    );
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const handleQuickWhatsApp = () => {
    const sanitizedName = cleanInput(formData.name, 100);
    const sanitizedCompany = cleanInput(formData.company, 100);
    const sanitizedMessage = cleanInput(formData.message, 1500);
    const url = buildWhatsAppUrl(
      selectedServices,
      sanitizedName,
      sanitizedCompany,
      "",
      "",
      sanitizedMessage,
      false
    );
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const inputBaseClass = `w-full min-h-[48px] pl-11 pr-4 py-3 rounded-xl border text-base font-sans focus:outline-none transition-colors focus-visible:ring-2 ${
    isDark
      ? "bg-[#0c0f16] border-zinc-800 text-white placeholder:text-neutral-500 focus:border-[#C3E41D] focus-visible:ring-[#C3E41D]"
      : "bg-zinc-50 border-zinc-300 text-zinc-900 placeholder:text-neutral-500 focus:border-[#4d7200] focus-visible:ring-[#4d7200]"
  }`;

  return (
    <section
      id="contact"
      className={`py-20 sm:py-28 px-4 sm:px-8 transition-colors duration-300 relative overflow-hidden ${
        isDark ? "bg-zinc-950/90 text-white" : "bg-white/95 text-zinc-900"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Studio Info & Reach Cards */}
          <div className="lg:col-span-5">
            <ScrollReveal direction="right" delay={100}>
              <div className="space-y-6">
                <div className="text-center lg:text-left">
                  <span
                    className={`text-xs font-mono tracking-widest uppercase ${
                      isDark ? "text-[#C3E41D]" : "text-[#4d7200] font-bold"
                    }`}
                  >
                    Direct Studio Desk
                  </span>
                  <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-black tracking-tight font-mono uppercase leading-[1.04] mt-2 mb-4">
                    <span className="block">LET&apos;S TALK</span>
                    <span className={isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}>
                      CREATIVE.
                    </span>
                  </h2>
                  <p className={`text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0 text-justify-clean lg:text-left ${isDark ? "text-neutral-400" : "text-neutral-600"}`}>
                    Whether you need a bespoke brand identity, luxury jewelry &amp; fashion shoots, or high-impact 3D CGI commercials, our studio crafts work that commands attention.
                  </p>
                </div>

                {/* Stacked Contact Cards */}
                <div className="space-y-3.5">
                  {/* 1. Instant WhatsApp Line */}
                  <a
                    href="https://wa.me/919687478839?text=Hello%20KalaKriti%2C%20I%20would%20like%20to%20discuss%20a%20creative%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-center gap-4 p-4 sm:p-5 rounded-2xl border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 ${
                      isDark
                        ? "bg-[#0b0e14] border-zinc-800/90 hover:border-emerald-500/60 focus-visible:ring-[#C3E41D]"
                        : "bg-zinc-50 border-zinc-200 hover:border-emerald-600/60 focus-visible:ring-[#4d7200]"
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border transition-transform duration-300 group-hover:scale-105 ${
                        isDark
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                          : "bg-emerald-600/10 border-emerald-600/30 text-emerald-700"
                      }`}
                    >
                      <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div
                        className={`text-[11px] font-mono font-bold uppercase tracking-wider ${
                          isDark ? "text-emerald-400" : "text-emerald-700"
                        }`}
                      >
                        Instant WhatsApp Line
                      </div>
                      <div className="text-base sm:text-lg font-bold font-mono tracking-tight">
                        +91 96 87 47 88 39
                      </div>
                      <div className={`text-xs ${isDark ? "text-neutral-400" : "text-neutral-600"}`}>
                        Direct studio chat with Prince Khunt for rapid scopes
                      </div>
                    </div>
                  </a>

                  {/* 2. Voice Call / Studio Support */}
                  <div
                    className={`flex items-start gap-4 p-4 sm:p-5 rounded-2xl border transition-all duration-300 ${
                      isDark
                        ? "bg-[#0b0e14] border-zinc-800/90 hover:border-[#C3E41D]/40"
                        : "bg-zinc-50 border-zinc-200 hover:border-[#4d7200]/50"
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border ${
                        isDark
                          ? "bg-[#C3E41D]/10 border-[#C3E41D]/30 text-[#C3E41D]"
                          : "bg-[#4d7200]/10 border-[#4d7200]/30 text-[#4d7200]"
                      }`}
                    >
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div
                        className={`text-[11px] font-mono font-bold uppercase tracking-wider ${
                          isDark ? "text-[#C3E41D]" : "text-[#4d7200]"
                        }`}
                      >
                        Voice Call / Studio Support
                      </div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-0.5 font-mono text-sm sm:text-base font-bold">
                        <a
                          href="tel:+919687478839"
                          aria-label="Call Prince Khunt on +91 96874 78839"
                          className={`hover:underline focus-visible:outline-none focus-visible:ring-2 rounded ${
                            isDark ? "focus-visible:ring-[#C3E41D]" : "focus-visible:ring-[#4d7200]"
                          }`}
                        >
                          +91 96 87 47 88 39
                        </a>
                        <span className="text-neutral-500" aria-hidden="true">/</span>
                        <a
                          href="tel:+917359602533"
                          aria-label="Call Khushal Varu on +91 73596 02533"
                          className={`hover:underline focus-visible:outline-none focus-visible:ring-2 rounded ${
                            isDark ? "focus-visible:ring-[#C3E41D]" : "focus-visible:ring-[#4d7200]"
                          }`}
                        >
                          +91 73 59 60 25 33
                        </a>
                      </div>
                      <div className={`text-xs mt-1 ${isDark ? "text-neutral-400" : "text-neutral-600"}`}>
                        Prince Khunt &amp; Khushal Varu • Mon – Sat, 10:00 AM – 7:00 PM IST
                      </div>
                    </div>
                  </div>

                  {/* 3. Email Inquiries */}
                  <a
                    href="mailto:kalakritibranding@gmail.com"
                    aria-label="Email KalaKriti at kalakritibranding@gmail.com"
                    className={`group flex items-center gap-4 p-4 sm:p-5 rounded-2xl border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 ${
                      isDark
                        ? "bg-[#0b0e14] border-zinc-800/90 hover:border-zinc-600 focus-visible:ring-[#C3E41D]"
                        : "bg-zinc-50 border-zinc-200 hover:border-zinc-400 focus-visible:ring-[#4d7200]"
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border transition-transform duration-300 group-hover:scale-105 ${
                        isDark
                          ? "bg-zinc-900 border-zinc-700 text-neutral-200"
                          : "bg-white border-zinc-300 text-zinc-800"
                      }`}
                    >
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div
                        className={`text-[11px] font-mono font-bold uppercase tracking-wider ${
                          isDark ? "text-neutral-400" : "text-neutral-600"
                        }`}
                      >
                        Email Inquiries
                      </div>
                      <div className="text-sm sm:text-base font-bold font-mono break-all">
                        kalakritibranding@gmail.com
                      </div>
                      <div className={`text-xs ${isDark ? "text-neutral-400" : "text-neutral-600"}`}>
                        Detailed RFPs, presentations &amp; briefs
                      </div>
                    </div>
                  </a>

                  {/* 4. Instagram Official Handle */}
                  <a
                    href="https://www.instagram.com/kalakriti_designstudio/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow KalaKriti Design Studio on Instagram (@kalakriti_designstudio)"
                    className={`group flex items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 ${
                      isDark
                        ? "bg-[#0b0e14] border-zinc-800/90 hover:border-[#C3E41D]/60 focus-visible:ring-[#C3E41D]"
                        : "bg-zinc-50 border-zinc-200 hover:border-[#4d7200]/60 focus-visible:ring-[#4d7200]"
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border transition-transform duration-300 group-hover:scale-105 ${
                          isDark
                            ? "bg-[#C3E41D]/10 border-[#C3E41D]/30 text-[#C3E41D]"
                            : "bg-[#4d7200]/10 border-[#4d7200]/30 text-[#4d7200]"
                        }`}
                      >
                        <InstagramIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div
                          className={`text-[11px] font-mono font-bold uppercase tracking-wider ${
                            isDark ? "text-[#C3E41D]" : "text-[#4d7200]"
                          }`}
                        >
                          Instagram Studio
                        </div>
                        <div className="text-sm sm:text-base font-bold font-mono truncate">
                          @kalakriti_designstudio
                        </div>
                        <div className={`text-xs ${isDark ? "text-neutral-400" : "text-neutral-600"}`}>
                          Behind the scenes, reels &amp; recent launches
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight
                      className={`w-4 h-4 flex-shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isDark ? "text-neutral-400 group-hover:text-[#C3E41D]" : "text-neutral-500 group-hover:text-[#4d7200]"
                      }`}
                      aria-hidden="true"
                    />
                  </a>

                  {/* 5. Studio Base & Confidentiality Card */}
                  <div
                    className={`p-5 sm:p-6 rounded-2xl border space-y-3 ${
                      isDark
                        ? "bg-[#0b0e14] border-zinc-800/90"
                        : "bg-zinc-50 border-zinc-200"
                    }`}
                  >
                    <div className="flex items-center gap-2 font-mono text-xs sm:text-sm font-bold">
                      <MapPin
                        className={`w-4 h-4 flex-shrink-0 ${
                          isDark ? "text-[#C3E41D]" : "text-[#4d7200]"
                        }`}
                        aria-hidden="true"
                      />
                      <span>Creative Studio Base: Surat, Gujarat, India</span>
                    </div>
                    <p className={`text-xs sm:text-sm leading-relaxed text-justify-clean ${isDark ? "text-neutral-400" : "text-neutral-600"}`}>
                      Partnering with emerging direct-to-consumer labels, luxury jewelry &amp; fashion houses, and established enterprises across India and global markets.
                    </p>
                    <div
                      className={`flex items-center gap-2 text-xs font-mono pt-1 ${
                        isDark ? "text-[#C3E41D]" : "text-[#3f5c00] font-semibold"
                      }`}
                    >
                      <ShieldCheck className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                      <span>100% NDA Protection • India&apos;s DPDP Act, 2023 Compliant</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Project Briefing Studio */}
          <div className="lg:col-span-7">
            <ScrollReveal direction="left" delay={180}>
              <div
                className={`p-5 sm:p-10 rounded-3xl border ${
                  isDark
                    ? "bg-[#07090e] border-zinc-800/90 shadow-2xl shadow-black/60"
                    : "bg-white border-zinc-200 shadow-xl shadow-zinc-200/60"
                }`}
              >
                {/* Briefing Studio Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6 sm:mb-8 pb-5 sm:pb-6 border-b border-zinc-800/30">
                  <div>
                    <h3
                      id="briefing-studio-title"
                      className="text-xl sm:text-3xl font-black font-mono uppercase tracking-tight"
                    >
                      PROJECT BRIEFING STUDIO
                    </h3>
                    <p className={`text-xs sm:text-sm mt-1 ${isDark ? "text-neutral-400" : "text-neutral-600"}`}>
                      Select your scope &amp; tell us about your brand vision.
                    </p>
                  </div>

                  <div
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-mono self-start flex-shrink-0 ${
                      isDark
                        ? "bg-zinc-900/90 border-zinc-800 text-neutral-300"
                        : "bg-zinc-100 border-zinc-300 text-zinc-800 font-semibold"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-2 h-2 rounded-full animate-pulse ${
                        isDark ? "bg-[#C3E41D]" : "bg-[#4d7200]"
                      }`}
                    />
                    <span>Accepting New Projects</span>
                  </div>
                </div>

                {submitted ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`p-8 rounded-2xl border text-center space-y-4 ${
                      isDark
                        ? "bg-emerald-500/10 border-emerald-500/30"
                        : "bg-emerald-50 border-emerald-300"
                    }`}
                  >
                    <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h4 className={`text-xl font-bold font-mono ${isDark ? "text-emerald-400" : "text-emerald-800"}`}>
                      Project Brief Ready in WhatsApp!
                    </h4>
                    <p className={`text-sm max-w-md mx-auto ${isDark ? "text-neutral-300" : "text-neutral-700"}`}>
                      Thank you for reaching out to KalaKriti. Your selected scope ({selectedServices.join(", ")}) has been formatted and opened cleanly. Our creative directors will respond within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className={`text-xs font-mono hover:underline pt-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 rounded px-3 py-2 ${
                        isDark ? "text-[#C3E41D] focus-visible:ring-[#C3E41D]" : "text-[#4d7200] font-bold focus-visible:ring-[#4d7200]"
                      }`}
                    >
                      &larr; Edit or send another project brief
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    aria-labelledby="briefing-studio-title"
                    noValidate
                    className="space-y-6"
                  >
                    {/* Anti-spam Honeypot */}
                    <input
                      type="text"
                      name="website_hp"
                      tabIndex={-1}
                      autoComplete="off"
                      className="hidden"
                      aria-hidden="true"
                      value={botTrap}
                      onChange={(e) => setBotTrap(e.target.value)}
                    />

                    {/* Step 1: Select Required Service Pills */}
                    <fieldset className="space-y-3">
                      <legend
                        className={`text-xs font-mono font-bold uppercase tracking-wider ${
                          isDark ? "text-neutral-300" : "text-zinc-800"
                        }`}
                      >
                        1. Select Required Service <span aria-hidden="true">*</span>
                      </legend>
                      <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-2.5 pt-1">
                        {CREATIVE_DISCIPLINES.map((discipline) => {
                          const isSelected = selectedServices.includes(discipline.label);
                          return (
                            <button
                              key={discipline.id}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => toggleService(discipline.label)}
                              className={`min-h-[42px] px-3 sm:px-3.5 py-2 rounded-xl text-[11px] sm:text-xs font-mono font-semibold border transition-all duration-200 inline-flex items-center justify-center sm:justify-start gap-1.5 text-center sm:text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                                isSelected
                                  ? isDark
                                    ? "bg-[#C3E41D] border-[#C3E41D] text-black shadow-md shadow-[#C3E41D]/20 focus-visible:ring-white"
                                    : "bg-[#4d7200] border-[#4d7200] text-white shadow-md shadow-[#4d7200]/20 focus-visible:ring-black"
                                  : isDark
                                  ? "bg-[#0c0f16] border-zinc-800 text-neutral-300 hover:border-zinc-600 focus-visible:ring-[#C3E41D]"
                                  : "bg-zinc-50 border-zinc-300 text-zinc-700 hover:border-zinc-500 focus-visible:ring-[#4d7200]"
                              }`}
                            >
                              {isSelected && <Check className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />}
                              <span>{discipline.label}</span>
                            </button>
                          );
                        })}
                      </div>
                      {errors.services && (
                        <p
                          role="alert"
                          aria-live="polite"
                          className={`flex items-center gap-1.5 text-xs font-mono ${
                            isDark ? "text-red-400" : "text-red-600 font-semibold"
                          }`}
                        >
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                          <span>{errors.services}</span>
                        </p>
                      )}
                    </fieldset>

                    {/* Step 2: About You & Your Brand */}
                    <fieldset className="space-y-3">
                      <legend
                        className={`text-xs font-mono font-bold uppercase tracking-wider ${
                          isDark ? "text-neutral-300" : "text-zinc-800"
                        }`}
                      >
                        2. About You &amp; Your Brand <span aria-hidden="true">*</span>
                      </legend>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                        {/* Full Name */}
                        <div>
                          <label
                            htmlFor="brief-name"
                            className={`block text-[11px] font-mono uppercase tracking-wider mb-1.5 ${
                              isDark ? "text-neutral-400" : "text-neutral-700 font-semibold"
                            }`}
                          >
                            Your Full Name *
                          </label>
                          <div className="relative">
                            <User
                              className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none"
                              aria-hidden="true"
                            />
                            <input
                              ref={nameRef}
                              id="brief-name"
                              name="name"
                              type="text"
                              autoComplete="name"
                              required
                              maxLength={100}
                              aria-invalid={Boolean(errors.name)}
                              aria-describedby={errors.name ? "brief-name-error" : undefined}
                              placeholder="e.g. Aarav Patel"
                              value={formData.name}
                              onChange={(e) => {
                                setFormData({ ...formData, name: e.target.value });
                                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                              }}
                              className={`${inputBaseClass} ${
                                errors.name ? "!border-red-500" : ""
                              }`}
                            />
                          </div>
                          {errors.name && (
                            <p
                              id="brief-name-error"
                              role="alert"
                              className={`flex items-center gap-1 text-[11px] font-mono mt-1 ${
                                isDark ? "text-red-400" : "text-red-600 font-semibold"
                              }`}
                            >
                              <AlertCircle className="w-3 h-3 flex-shrink-0" aria-hidden="true" />
                              <span>{errors.name}</span>
                            </p>
                          )}
                        </div>

                        {/* Company / Brand */}
                        <div>
                          <label
                            htmlFor="brief-company"
                            className={`block text-[11px] font-mono uppercase tracking-wider mb-1.5 ${
                              isDark ? "text-neutral-400" : "text-neutral-700 font-semibold"
                            }`}
                          >
                            Company / Brand Name
                          </label>
                          <div className="relative">
                            <Building2
                              className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none"
                              aria-hidden="true"
                            />
                            <input
                              id="brief-company"
                              name="organization"
                              type="text"
                              autoComplete="organization"
                              maxLength={100}
                              placeholder="e.g. Aura Jewels"
                              value={formData.company}
                              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                              className={inputBaseClass}
                            />
                          </div>
                        </div>

                        {/* WhatsApp / Phone */}
                        <div>
                          <label
                            htmlFor="brief-phone"
                            className={`block text-[11px] font-mono uppercase tracking-wider mb-1.5 ${
                              isDark ? "text-neutral-400" : "text-neutral-700 font-semibold"
                            }`}
                          >
                            WhatsApp / Phone Number *
                          </label>
                          <div className="relative">
                            <Phone
                              className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none"
                              aria-hidden="true"
                            />
                            <input
                              ref={phoneRef}
                              id="brief-phone"
                              name="tel"
                              type="tel"
                              inputMode="tel"
                              autoComplete="tel"
                              required
                              maxLength={20}
                              aria-invalid={Boolean(errors.phone)}
                              aria-describedby={errors.phone ? "brief-phone-error" : undefined}
                              placeholder="+91 98765 43210"
                              value={formData.phone}
                              onChange={(e) => {
                                setFormData({ ...formData, phone: e.target.value });
                                if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                              }}
                              className={`${inputBaseClass} ${
                                errors.phone ? "!border-red-500" : ""
                              }`}
                            />
                          </div>
                          {errors.phone && (
                            <p
                              id="brief-phone-error"
                              role="alert"
                              className={`flex items-center gap-1 text-[11px] font-mono mt-1 ${
                                isDark ? "text-red-400" : "text-red-600 font-semibold"
                              }`}
                            >
                              <AlertCircle className="w-3 h-3 flex-shrink-0" aria-hidden="true" />
                              <span>{errors.phone}</span>
                            </p>
                          )}
                        </div>

                        {/* Official Email */}
                        <div>
                          <label
                            htmlFor="brief-email"
                            className={`block text-[11px] font-mono uppercase tracking-wider mb-1.5 ${
                              isDark ? "text-neutral-400" : "text-neutral-700 font-semibold"
                            }`}
                          >
                            Official Email Address *
                          </label>
                          <div className="relative">
                            <Mail
                              className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none"
                              aria-hidden="true"
                            />
                            <input
                              ref={emailRef}
                              id="brief-email"
                              name="email"
                              type="email"
                              autoComplete="email"
                              autoCorrect="off"
                              autoCapitalize="none"
                              spellCheck={false}
                              required
                              maxLength={150}
                              aria-invalid={Boolean(errors.email)}
                              aria-describedby={errors.email ? "brief-email-error" : undefined}
                              placeholder="name@company.com"
                              value={formData.email}
                              onChange={(e) => {
                                setFormData({ ...formData, email: e.target.value });
                                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                              }}
                              className={`${inputBaseClass} ${
                                errors.email ? "!border-red-500" : ""
                              }`}
                            />
                          </div>
                          {errors.email && (
                            <p
                              id="brief-email-error"
                              role="alert"
                              className={`flex items-center gap-1 text-[11px] font-mono mt-1 ${
                                isDark ? "text-red-400" : "text-red-600 font-semibold"
                              }`}
                            >
                              <AlertCircle className="w-3 h-3 flex-shrink-0" aria-hidden="true" />
                              <span>{errors.email}</span>
                            </p>
                          )}
                        </div>
                      </div>
                    </fieldset>

                    {/* Step 3: Project Brief / Deliverable Notes */}
                    <div>
                      <label
                        htmlFor="brief-notes"
                        className={`block text-xs font-mono font-bold uppercase tracking-wider mb-2 ${
                          isDark ? "text-neutral-300" : "text-zinc-800"
                        }`}
                      >
                        3. Project Brief / Deliverable Notes
                      </label>
                      <textarea
                        id="brief-notes"
                        name="message"
                        rows={4}
                        maxLength={1500}
                        placeholder="Share your goals, current brand status, target audience, reference benchmarks, or specific deliverables required..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className={`w-full px-4 py-3.5 rounded-xl border text-base font-sans focus:outline-none transition-colors focus-visible:ring-2 ${
                          isDark
                            ? "bg-[#0c0f16] border-zinc-800 text-white placeholder:text-neutral-500 focus:border-[#C3E41D] focus-visible:ring-[#C3E41D]"
                            : "bg-zinc-50 border-zinc-300 text-zinc-900 placeholder:text-neutral-500 focus:border-[#4d7200] focus-visible:ring-[#4d7200]"
                        }`}
                      />
                    </div>

                    {/* Mandatory DPDP Act Consent Checkbox */}
                    <div className="space-y-1.5">
                      <div className="flex items-start gap-3">
                        <input
                          ref={consentRef}
                          id="contact-consent"
                          type="checkbox"
                          required
                          checked={consentAgreed}
                          aria-invalid={Boolean(errors.consent)}
                          aria-describedby={errors.consent ? "contact-consent-error" : undefined}
                          onChange={(e) => {
                            setConsentAgreed(e.target.checked);
                            if (e.target.checked && errors.consent) {
                              setErrors((prev) => ({ ...prev, consent: undefined }));
                            }
                          }}
                          className={`mt-1 w-4 h-4 rounded cursor-pointer ${
                            isDark
                              ? "border-zinc-700 accent-[#C3E41D] focus-visible:ring-[#C3E41D]"
                              : "border-zinc-400 accent-[#4d7200] focus-visible:ring-[#4d7200]"
                          }`}
                        />
                        <label
                          htmlFor="contact-consent"
                          className={`text-xs leading-normal cursor-pointer select-none ${
                            isDark ? "text-neutral-400" : "text-neutral-600"
                          }`}
                        >
                          I agree to the{" "}
                          <button
                            type="button"
                            onClick={() => onOpenLegal?.("terms")}
                            className={`underline hover:opacity-80 cursor-pointer focus-visible:outline-none focus-visible:ring-1 rounded ${
                              isDark
                                ? "text-[#C3E41D] focus-visible:ring-[#C3E41D]"
                                : "text-[#3f5c00] font-bold focus-visible:ring-[#4d7200]"
                            }`}
                          >
                            Terms &amp; Conditions
                          </button>{" "}
                          and{" "}
                          <button
                            type="button"
                            onClick={() => onOpenLegal?.("privacy")}
                            className={`underline hover:opacity-80 cursor-pointer focus-visible:outline-none focus-visible:ring-1 rounded ${
                              isDark
                                ? "text-[#C3E41D] focus-visible:ring-[#C3E41D]"
                                : "text-[#3f5c00] font-bold focus-visible:ring-[#4d7200]"
                            }`}
                          >
                            Privacy Policy
                          </button>
                          , and consent to KalaKriti processing my details solely to respond to this project inquiry under India&apos;s <strong>DPDP Act, 2023</strong>. *
                        </label>
                      </div>
                      {errors.consent && (
                        <p
                          id="contact-consent-error"
                          role="alert"
                          className={`flex items-center gap-1.5 text-[11px] font-mono pl-7 ${
                            isDark ? "text-red-400" : "text-red-600 font-semibold"
                          }`}
                        >
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                          <span>{errors.consent}</span>
                        </p>
                      )}
                    </div>

                    {/* Submit & Quick WhatsApp Action Row */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                      <MagneticButton strength={0.18} className="flex-1">
                        <button
                          type="submit"
                          className={`w-full min-h-[52px] px-6 py-3.5 rounded-full font-mono font-bold text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2.5 shadow-xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                            isDark
                              ? "bg-[#C3E41D] text-black hover:bg-[#d5f438] shadow-[#C3E41D]/20 focus-visible:ring-white"
                              : "bg-[#4d7200] text-white hover:bg-[#3f5c00] shadow-[#4d7200]/25 focus-visible:ring-black"
                          }`}
                        >
                          <span>Submit Project Brief</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </MagneticButton>

                      <button
                        type="button"
                        onClick={handleQuickWhatsApp}
                        className={`min-h-[52px] px-5 py-3.5 rounded-full border font-mono font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                          isDark
                            ? "bg-emerald-950/50 border-emerald-500/40 text-emerald-400 hover:bg-emerald-600 hover:text-white focus-visible:ring-emerald-400"
                            : "bg-emerald-50 border-emerald-600/40 text-emerald-800 hover:bg-emerald-600 hover:text-white focus-visible:ring-emerald-700"
                        }`}
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Ping on WhatsApp</span>
                      </button>
                    </div>

                    {/* Response SLA Footer Note */}
                    <div
                      className={`flex items-center justify-center gap-2 text-xs font-mono pt-1 ${
                        isDark ? "text-neutral-400" : "text-neutral-600"
                      }`}
                    >
                      <Zap
                        className={`w-3.5 h-3.5 flex-shrink-0 ${
                          isDark ? "text-[#C3E41D]" : "text-[#4d7200]"
                        }`}
                        aria-hidden="true"
                      />
                      <span>Guaranteed direct response from our creative directors within 24 hours.</span>
                    </div>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
