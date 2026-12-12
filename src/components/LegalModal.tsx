import React, { useState, useEffect } from "react";
import { X, ShieldCheck, FileText, Cookie, RefreshCw, Mail, MapPin, Phone } from "lucide-react";

export type LegalTab = "privacy" | "terms" | "cookie" | "refund";

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: LegalTab;
  isDark: boolean;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  isOpen,
  onClose,
  initialTab = "privacy",
  isDark,
}) => {
  const [activeTab, setActiveTab] = useState<LegalTab>(initialTab);
  const [prevInitialTab, setPrevInitialTab] = useState<LegalTab>(initialTab);

  if (prevInitialTab !== initialTab) {
    setPrevInitialTab(initialTab);
    setActiveTab(initialTab);
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div
        className={`relative w-full max-w-4xl max-h-[90vh] rounded-3xl border shadow-2xl flex flex-col overflow-hidden transition-colors ${
          isDark
            ? "bg-zinc-950 border-zinc-800 text-white"
            : "bg-white border-zinc-200 text-zinc-900"
        }`}
      >
        {/* Header Bar */}
        <div
          className={`px-6 py-5 border-b flex items-center justify-between gap-4 ${
            isDark ? "border-zinc-800 bg-zinc-900/60" : "border-zinc-200 bg-zinc-50"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold ${
                isDark ? "bg-[#C3E41D]/20 text-[#C3E41D]" : "bg-[#4d7200]/15 text-[#4d7200]"
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h2 id="legal-modal-title" className="text-base sm:text-lg font-bold font-mono tracking-tight">
                Legal & Compliance Center
              </h2>
              <p className="text-xs text-neutral-400 font-mono">
                KalaKriti Creative Studio • Surat, Gujarat, India
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal documents"
            className={`p-2 rounded-full transition-colors cursor-pointer ${
              isDark
                ? "hover:bg-zinc-800 text-neutral-400 hover:text-white"
                : "hover:bg-zinc-200 text-neutral-600 hover:text-black"
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div
          className={`flex overflow-x-auto no-scrollbar border-b px-6 gap-2 text-xs font-mono uppercase tracking-wider ${
            isDark ? "border-zinc-800 bg-zinc-950" : "border-zinc-200 bg-white"
          }`}
        >
          {[
            { id: "privacy", label: "Privacy Policy (DPDP)", icon: ShieldCheck },
            { id: "terms", label: "Terms & Conditions", icon: FileText },
            { id: "cookie", label: "Cookie Policy", icon: Cookie },
            { id: "refund", label: "Refund Policy", icon: RefreshCw },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as LegalTab)}
                className={`py-3.5 px-3 border-b-2 font-medium flex items-center gap-2 whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? isDark
                      ? "border-[#C3E41D] text-[#C3E41D]"
                      : "border-[#4d7200] text-[#4d7200] font-bold"
                    : isDark
                    ? "border-transparent text-neutral-400 hover:text-neutral-200"
                    : "border-transparent text-neutral-500 hover:text-black"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Body (Scrollable) */}
        <div
          className={`flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 text-sm leading-relaxed ${
            isDark ? "text-neutral-300" : "text-neutral-700"
          }`}
        >
          {activeTab === "privacy" && (
            <div className="space-y-6">
              <div>
                <span
                  className={`text-[11px] font-mono uppercase tracking-wider ${
                    isDark ? "text-[#C3E41D]" : "text-[#4d7200] font-bold"
                  }`}
                >
                  Digital Personal Data Protection Act, 2023 (India)
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-mono mt-1">
                  Privacy Policy & Data Notice
                </h3>
                <p className="text-xs text-neutral-400 font-mono mt-1">
                  Last Updated: September 2026 • Effective Immediately
                </p>
              </div>

              <section className="space-y-2">
                <h4 className={`text-base font-bold font-mono ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`}>
                  1. Data Fiduciary Identity
                </h4>
                <p>
                  This website is owned and operated by <strong>KalaKriti Creative Studio</strong> ("KalaKriti", "we", "us", or "our"), headquartered in Surat, Gujarat, India. In accordance with the <em>Digital Personal Data Protection Act, 2023 (DPDP Act)</em> and the <em>Information Technology Act, 2000</em>, KalaKriti acts as the Data Fiduciary regarding personal data voluntarily provided through this website.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className={`text-base font-bold font-mono ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`}>
                  2. Categories of Personal Data Collected
                </h4>
                <p>
                  We adhere strictly to the principle of <strong>Data Minimization</strong>. We only collect the minimal personal data necessary to evaluate and respond to your creative inquiries:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Full Name:</strong> To address you personally in communications.</li>
                  <li><strong>Phone / WhatsApp Number:</strong> To connect and discuss project scopes, creative briefs, and shoot dates.</li>
                  <li><strong>Service Required & Message:</strong> Project specifications, timeline goals, and reference briefs you voluntarily submit.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h4 className={`text-base font-bold font-mono ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`}>
                  3. Specified Purpose & Lawful Basis for Processing
                </h4>
                <p>
                  Under Section 6 of the DPDP Act 2023, your personal data is processed solely on the basis of your <strong>free, specific, informed, and unambiguous Consent</strong> provided via our contact form for the explicit purpose of responding to your inquiry, providing commercial quotations, and scheduling creative consultations.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className={`text-base font-bold font-mono ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`}>
                  4. Zero Sale & Third-Party Disclosure Policy
                </h4>
                <p>
                  KalaKriti does <strong>not sell, lease, rent, trade, or monetize</strong> your personal data under any circumstances. Data is only processed through secure communication channels (e.g. encrypted WhatsApp transmission initiated directly by you) and is never transferred to data brokers or cross-site advertising networks.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className={`text-base font-bold font-mono ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`}>
                  5. Data Principal Rights
                </h4>
                <p>
                  Under the DPDP Act 2023, you hold the following rights regarding your personal data:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Right to Access:</strong> Request a summary of the personal data we hold about you.</li>
                  <li><strong>Right to Correction & Erasure:</strong> Request updating or deletion of your contact information when no longer required for active projects.</li>
                  <li><strong>Right to Withdraw Consent:</strong> Withdraw consent for future communications at any time.</li>
                  <li><strong>Right of Grievance Redressal:</strong> Direct any concerns to our designated Grievance Officer.</li>
                </ul>
              </section>

              <section className={`p-5 rounded-2xl border ${isDark ? "bg-zinc-900/80 border-zinc-800" : "bg-zinc-100 border-zinc-300"}`}>
                <h4
                  className={`text-sm font-bold font-mono uppercase tracking-wider mb-2 ${
                    isDark ? "text-[#C3E41D]" : "text-[#4d7200]"
                  }`}
                >
                  Statutory Grievance Redressal Officer (DPDP Act & IT Rules)
                </h4>
                <p className="text-xs mb-3">
                  If you have questions, data access requests, or privacy concerns, contact our designated Grievance Officer:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="text-neutral-400">Officer:</span>
                    <strong>Prince Khunt (Creative Director)</strong>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className={`w-3.5 h-3.5 ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`} />
                    <a
                      href="mailto:kalakritibranding@gmail.com"
                      className={`hover:underline ${isDark ? "text-[#C3E41D]" : "text-[#4d7200] font-bold"}`}
                    >
                      kalakritibranding@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className={`w-3.5 h-3.5 ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`} />
                    <span>+91 96 87 47 88 39</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className={`w-3.5 h-3.5 ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`} />
                    <span>Surat, Gujarat 395006, India</span>
                  </div>
                </div>
                <p className="text-[11px] text-neutral-400 mt-3 font-mono">
                  *Grievances are acknowledged within 48 hours and resolved within 30 days as mandated by Indian law.
                </p>
              </section>
            </div>
          )}

          {activeTab === "terms" && (
            <div className="space-y-6">
              <div>
                <span
                  className={`text-[11px] font-mono uppercase tracking-wider ${
                    isDark ? "text-[#C3E41D]" : "text-[#4d7200] font-bold"
                  }`}
                >
                  Service Terms & Commercial Agreement
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-mono mt-1">
                  Terms and Conditions
                </h3>
                <p className="text-xs text-neutral-400 font-mono mt-1">
                  Applicable to all visual production, branding, and commercial services
                </p>
              </div>

              <section className="space-y-2">
                <h4 className={`text-base font-bold font-mono ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`}>
                  1. Creative Scope of Work
                </h4>
                <p>
                  KalaKriti provides bespoke commercial film making, jewelry/product photography, high-fashion model shoots, 3D CGI commercial development, and 360° brand identity design. Project scopes, timelines, deliverables, and revision rounds are explicitly formalized in formal project proposals or estimates issued prior to commencement.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className={`text-base font-bold font-mono ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`}>
                  2. Intellectual Property & Deliverables Ownership
                </h4>
                <p>
                  All preliminary concept presentations, unselected visual treatments, scripts, and raw production files remain the exclusive intellectual property of KalaKriti. Upon <strong>full and final clearance of agreed commercial fees</strong>, the client is granted the agreed commercial usage license or copyright assignment for the finalized deliverables specified in the contract.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className={`text-base font-bold font-mono ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`}>
                  3. Client Materials & Warranties
                </h4>
                <p>
                  The client represents and warrants that all brand assets, trademarks, physical jewelry, garments, and materials delivered to KalaKriti for photography or commercial shooting are legally owned by the client or accompanied by appropriate authorizations. The client indemnifies KalaKriti against any third-party trademark or copyright claims arising from client-supplied materials.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className={`text-base font-bold font-mono ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`}>
                  4. Limitation of Liability
                </h4>
                <p>
                  KalaKriti executes productions with industry-standard professional cinema equipment and care. Under no circumstances shall KalaKriti be liable for indirect, incidental, punitive, or consequential damages. In all scenarios, KalaKriti’s maximum aggregate financial liability is strictly capped at the total amount actually paid by the client for the specific project under dispute.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className={`text-base font-bold font-mono ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`}>
                  5. Jurisdiction & Dispute Resolution
                </h4>
                <p>
                  These Terms are governed in accordance with the laws of the Republic of India. In the event of any legal dispute, controversy, or claim arising under these terms, the courts located in <strong>Surat, Gujarat, India</strong> shall possess exclusive jurisdiction.
                </p>
              </section>
            </div>
          )}

          {activeTab === "cookie" && (
            <div className="space-y-6">
              <div>
                <span
                  className={`text-[11px] font-mono uppercase tracking-wider ${
                    isDark ? "text-[#C3E41D]" : "text-[#4d7200] font-bold"
                  }`}
                >
                  Transparent Browser Storage Notice
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-mono mt-1">
                  Cookie & Local Storage Policy
                </h3>
                <p className="text-xs text-neutral-400 font-mono mt-1">
                  Zero invasive tracking • Privacy-by-design architecture
                </p>
              </div>

              <section className="space-y-2">
                <h4 className={`text-base font-bold font-mono ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`}>
                  1. Do We Use Tracking Cookies?
                </h4>
                <p>
                  <strong>No.</strong> KalaKriti does not use third-party marketing cookies, cross-site surveillance beacons, or advertising retargeting scripts (such as Meta Pixel or third-party ad networks). We believe in uncompromising creative presentation without invading your digital privacy.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className={`text-base font-bold font-mono ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`}>
                  2. Strictly Necessary Local Storage Usage
                </h4>
                <p>
                  We only utilize browser <code>localStorage</code> for strictly functional, non-identifying preferences necessary to enhance your browsing experience:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    <code className={isDark ? "text-[#C3E41D] bg-zinc-900 px-1 py-0.5 rounded" : "text-[#4d7200] bg-zinc-200 px-1 py-0.5 rounded font-bold"}>
                      kalakriti_cookie_acknowledged
                    </code>
                    : Remembers that you dismissed the cookie notice banner so it does not interrupt you again.
                  </li>
                  <li>
                    <code className={isDark ? "text-[#C3E41D] bg-zinc-900 px-1 py-0.5 rounded" : "text-[#4d7200] bg-zinc-200 px-1 py-0.5 rounded font-bold"}>
                      kalakriti_theme
                    </code>
                    : Remembers your dark/light visual mode preference.
                  </li>
                </ul>
                <p className="text-xs text-neutral-400 mt-2">
                  *These items contain no personal data, unique user identifiers, or location records, and never leave your browser.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className={`text-base font-bold font-mono ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`}>
                  3. How You Can Clear Stored Data
                </h4>
                <p>
                  You can clear your browser’s local storage or cookies at any time through your browser settings (Chrome, Safari, Firefox, Edge) under "Privacy and Security" &gt; "Clear Browsing Data".
                </p>
              </section>
            </div>
          )}

          {activeTab === "refund" && (
            <div className="space-y-6">
              <div>
                <span
                  className={`text-[11px] font-mono uppercase tracking-wider ${
                    isDark ? "text-[#C3E41D]" : "text-[#4d7200] font-bold"
                  }`}
                >
                  Production Booking & Cancellation Guidelines
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-mono mt-1">
                  Cancellation & Refund Policy
                </h3>
                <p className="text-xs text-neutral-400 font-mono mt-1">
                  Transparent guidelines for creative shoots, commercial films, and branding contracts
                </p>
              </div>

              <section className="space-y-2">
                <h4 className={`text-base font-bold font-mono ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`}>
                  1. Advance Booking Deposits
                </h4>
                <p>
                  High-caliber commercial film shoots, jewelry macro-photography, and fashion campaigns require advance logistical commitments, including reservation of cinema camera rigs, lighting kits, studio floors, model casting, and specialized crew scheduling. Consequently, the initial advance booking deposit (typically 40%–50%) is <strong>strictly non-refundable</strong> once production dates are confirmed and logistics are mobilized.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className={`text-base font-bold font-mono ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`}>
                  2. Shoot Rescheduling Provisions
                </h4>
                <p>
                  If you need to reschedule a confirmed studio or outdoor commercial shoot, written notice must be provided at least <strong>5 business days prior</strong> to the scheduled shoot date. A rescheduled date will be offered within 30 days subject to studio/crew availability. Rescheduling requests within 48 hours of call-time may incur standard studio rental and crew rebooking charges.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className={`text-base font-bold font-mono ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`}>
                  3. Milestone-Based Digital Design Deliverables
                </h4>
                <p>
                  For brand identity packages, 3D CGI ads, and social media grid design, payments are tied to milestone sign-offs. Once a creative milestone (e.g. Concept Moodboard, Logo Selection, Storyboard) is formally approved by the client, the corresponding milestone fee is non-refundable as labor and creative output have been executed.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className={`text-base font-bold font-mono ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`}>
                  4. Exceptional Circumstances & Prorated Settlement
                </h4>
                <p>
                  In unforeseen circumstances where project cancellation is mutually agreed upon in writing before principal photography commences, any uncommitted funds (excluding executed concept hours, storyboarding fees, or non-refundable vendor deposits) will be calculated fairly and refunded within 14 business days.
                </p>
              </section>
            </div>
          )}
        </div>

        {/* Footer Bar */}
        <div
          className={`px-6 py-4 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono ${
            isDark ? "border-zinc-800 bg-zinc-900/60" : "border-zinc-200 bg-zinc-50"
          }`}
        >
          <span className="text-neutral-400">
            For legal inquiries:{" "}
            <a
              href="mailto:kalakritibranding@gmail.com"
              className={`hover:underline ${isDark ? "text-[#C3E41D]" : "text-[#4d7200] font-bold"}`}
            >
              kalakritibranding@gmail.com
            </a>
          </span>
          <button
            type="button"
            onClick={onClose}
            className={`px-5 py-2 rounded-full font-bold transition-opacity cursor-pointer shadow-md ${
              isDark
                ? "bg-[#C3E41D] text-black hover:opacity-90"
                : "bg-[#4d7200] text-white hover:bg-[#3d5a00]"
            }`}
          >
            I Understand & Accept
          </button>
        </div>
      </div>
    </div>
  );
};
