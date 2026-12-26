"use client";

import React, { useState } from "react";
import { Check, Gift, Sparkles } from "lucide-react";
import { BRAND } from "@/config/brand";
import { useAtelier } from "@/context/AtelierContext";
import { formatPrice } from "@/lib/fragrance-utils";

function KeepsakeBoxSvg() {
  return (
    <svg
      viewBox="0 0 360 250"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Japandi keepsake Gift-a-Blend box with discovery voucher and QR card"
      className="w-full max-w-[360px]"
    >
      {/* Ground Shadow */}
      <ellipse cx="180" cy="222" rx="126" ry="8" fill="#1C1B1A" fillOpacity="0.06" />

      {/* Outer Keepsake Box Base */}
      <rect
        x="52"
        y="76"
        width="256"
        height="136"
        rx="2"
        fill="#FAF8F5"
        stroke="#1C1B1A"
        strokeWidth="1.2"
      />
      {/* Box Interior Divider */}
      <rect
        x="62"
        y="86"
        width="236"
        height="116"
        fill="#F3EFEA"
        stroke="#E5DFD7"
        strokeWidth="0.9"
      />

      {/* Left Chamber: Washi Invitation Voucher with QR Seal */}
      <rect
        x="80"
        y="100"
        width="126"
        height="88"
        rx="1"
        fill="#FAF8F5"
        stroke="#D4CCC0"
        strokeWidth="0.9"
      />
      <rect
        x="86"
        y="106"
        width="114"
        height="76"
        fill="none"
        stroke="#E5DFD7"
        strokeWidth="0.6"
      />
      <text
        x="143"
        y="124"
        textAnchor="middle"
        fill="#1C1B1A"
        fontSize="7"
        letterSpacing="2.4"
        style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
      >
        {BRAND.name}
      </text>
      <text
        x="143"
        y="138"
        textAnchor="middle"
        fill="#C5A059"
        fontSize="6"
        letterSpacing="1.6"
        style={{ fontFamily: "var(--font-ibm-mono), monospace" }}
      >
        50ML BESPOKE VOUCHER
      </text>
      <line x1="104" y1="146" x2="182" y2="146" stroke="#E5DFD7" strokeWidth="0.7" />
      <text
        x="143"
        y="160"
        textAnchor="middle"
        fill="#6E6A65"
        fontSize="5.4"
        letterSpacing="1"
        style={{ fontFamily: "var(--font-ibm-mono), monospace" }}
      >
        COMPOSE · NAME · POUR
      </text>
      <rect x="131" y="166" width="24" height="10" fill="#1C1B1A" fillOpacity="0.06" stroke="#1C1B1A" strokeWidth="0.6" />
      <text
        x="143"
        y="173"
        textAnchor="middle"
        fill="#1C1B1A"
        fontSize="4.6"
        letterSpacing="0.8"
        style={{ fontFamily: "var(--font-ibm-mono), monospace" }}
      >
        QR PASS
      </text>

      {/* Right Chamber: Brass-Capped Blotter & Mini Sample */}
      <rect
        x="222"
        y="100"
        width="56"
        height="88"
        rx="1"
        fill="#EDE7DE"
        stroke="#E5DFD7"
        strokeWidth="0.8"
      />
      <rect x="242" y="112" width="16" height="12" rx="1" fill="#1C1B1A" />
      <rect x="244" y="124" width="12" height="4" fill="#EDE6DA" stroke="#C5A059" strokeWidth="0.7" />
      <rect
        x="237"
        y="128"
        width="26"
        height="48"
        rx="1"
        fill="#E6D8BE"
        fillOpacity="0.58"
        stroke="#1C1B1A"
        strokeWidth="0.9"
      />
      <rect x="241" y="142" width="18" height="22" fill="#FAF8F5" stroke="#DDD5C9" strokeWidth="0.6" />

      {/* Sliding Lid Rim peeking above */}
      <rect
        x="72"
        y="44"
        width="216"
        height="32"
        rx="1"
        fill="#FAF8F5"
        stroke="#1C1B1A"
        strokeWidth="1.1"
      />
      <line x1="180" y1="44" x2="180" y2="76" stroke="#C5A059" strokeWidth="1.5" />
      <text
        x="180"
        y="63"
        textAnchor="middle"
        fill="#6E6A65"
        fontSize="5.5"
        letterSpacing="2"
        style={{ fontFamily: "var(--font-ibm-mono), monospace" }}
      >
        KEEPSAKE EDITION
      </text>
    </svg>
  );
}

type InquiryType =
  | "Couple's Wedding Scents"
  | "Private Blending Bar"
  | "Corporate Gifting";

export function GiftingExperience() {
  const { addGiftBoxToBag, showToast } = useAtelier();

  // Gift Box personalization
  const [recipientName, setRecipientName] = useState("");
  const [giftNote, setGiftNote] = useState("");

  // Events Inquiry form state
  const [inquiryType, setInquiryType] = useState<InquiryType>(
    "Couple's Wedding Scents"
  );
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleAddGiftBox = () => {
    addGiftBoxToBag({ recipientName, giftNote });
    setRecipientName("");
    setGiftNote("");
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    const refId = `EVT-${String(1000 + (email.length * 137) % 8999)}`;
    setSubmittedRef(refId);
    showToast("Private event inquiry received — our concierge will respond shortly.");
  };

  return (
    <div className="space-y-20">
      {/* Section 1: Gift-a-Blend Experience Box ($125) */}
      <section
        aria-labelledby="gift-box-heading"
        className="grid grid-cols-1 gap-10 rounded-[2px] border border-travertine bg-washi p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12"
      >
        <div className="flex flex-col items-center justify-center rounded-[2px] border border-travertine bg-linen/55 px-6 py-10 lg:col-span-6">
          <div className="mb-4 flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
            <span>Physical Keepsake Box</span>
            <span className="text-champagne">
              {formatPrice(BRAND.giftBoxPriceCents)}
            </span>
          </div>
          <KeepsakeBoxSvg />
          <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
            Heavy Washi Box · QR Voucher · 50ML Bespoke Flacon Credit
          </p>
        </div>

        <div className="lg:col-span-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne">
            01 · Gift-a-Blend Experience Box
          </p>
          <h2
            id="gift-box-heading"
            className="mt-2 font-serif text-3xl font-light tracking-tight text-sumi sm:text-4xl"
          >
            Give the Ritual of <em className="italic">Creation</em>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone">
            Presented in a tactile Japandi keepsake box sealed with brushed gold
            linen tape. Inside rests a letterpress discovery voucher and QR
            pass inviting the recipient to design, name, and receive their own
            custom 50mL Eau de Parfum—with complimentary tracked delivery.
          </p>

          <ul className="mt-5 space-y-2 border-y border-travertine py-4 text-xs text-sumi">
            <li className="flex items-center gap-2.5">
              <Gift className="h-3.5 w-3.5 shrink-0 text-champagne" strokeWidth={1.25} />
              <span>Includes one personalized 50mL bespoke fragrance</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-champagne" strokeWidth={1.25} />
              <span>Digital Atelier QR pass with no expiration date</span>
            </li>
          </ul>

          {/* Optional Gift Card Fields */}
          <div className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="gift-recipient-name"
                className="atelier-label text-sumi"
              >
                Recipient Name{" "}
                <span className="normal-case tracking-normal text-stone">
                  (optional)
                </span>
              </label>
              <input
                id="gift-recipient-name"
                type="text"
                maxLength={40}
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="e.g. Elena & Marcus"
                className="mt-1.5 min-h-[46px] w-full rounded-[2px] border border-travertine bg-washi px-3.5 py-2 text-[16px] text-sumi placeholder:text-stone/65 focus:border-champagne focus:outline-none sm:text-sm"
              />
            </div>

            <div>
              <label htmlFor="gift-note" className="atelier-label text-sumi">
                Handwritten Card Note{" "}
                <span className="normal-case tracking-normal text-stone">
                  (optional)
                </span>
              </label>
              <textarea
                id="gift-note"
                rows={2}
                maxLength={140}
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
                placeholder="Compose a short dedication for the enclosure card..."
                className="mt-1.5 w-full rounded-[2px] border border-travertine bg-washi px-3.5 py-2.5 text-[16px] text-sumi placeholder:text-stone/65 focus:border-champagne focus:outline-none sm:text-sm"
              />
            </div>
          </div>

          <button
            type="button"
            id="gift-add-to-bag-cta"
            onClick={handleAddGiftBox}
            className="mt-6 flex min-h-[48px] w-full items-center justify-center rounded-[2px] bg-sumi px-6 text-xs uppercase tracking-[0.18em] text-washi transition-colors duration-300 ease-out hover:bg-sumi/90"
          >
            {`Add Experience Box to Bag — ${formatPrice(
              BRAND.giftBoxPriceCents
            )}`}
          </button>
        </div>
      </section>

      {/* Section 2: Bespoke Weddings & Private Events */}
      <section
        aria-labelledby="events-heading"
        className="grid grid-cols-1 gap-10 border-t border-travertine pt-14 lg:grid-cols-12 lg:gap-14"
      >
        <div className="lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne">
            02 · Bespoke Weddings &amp; Private Events
          </p>
          <h2
            id="events-heading"
            className="mt-2 font-serif text-3xl font-light tracking-tight text-sumi sm:text-4xl"
          >
            Olfactory <em className="italic">Commissions</em>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone">
            Mark milestones with scent composed exclusively for the room, the
            season, and your guests. Available globally for intimate gatherings
            and flagship activations.
          </p>

          <div className="mt-8 space-y-5">
            <div className="border-l-2 border-champagne pl-4">
              <h3 className="font-serif text-xl text-sumi">
                Couple&apos;s Wedding Scents
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-stone">
                Two private blending sessions culminating in matching custom
                flacons engraved with your date, plus optional 15mL favors
                archived permanently in the Formula Vault.
              </p>
            </div>
            <div className="border-l-2 border-travertine pl-4">
              <h3 className="font-serif text-xl text-sumi">
                Private Blending Bars
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-stone">
                Our portable hinoki-and-brass organ arrives on-site with a
                perfumer guiding 15–150 guests through crafting and labeling their
                own take-home Eau de Parfum.
              </p>
            </div>
          </div>
        </div>

        {/* Mock Concierge Inquiry Form */}
        <div className="rounded-[2px] border border-travertine bg-linen/45 p-6 sm:p-8 lg:col-span-7">
          {submittedRef ? (
            <div className="animate-fade-in flex min-h-[320px] flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-[2px] border border-champagne bg-washi">
                <Check className="h-5 w-5 text-champagne" strokeWidth={1.5} />
              </div>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-champagne">
                Inquiry Received · {submittedRef}
              </p>
              <h3 className="mt-2 font-serif text-3xl font-light text-sumi">
                Thank you for reaching out
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-stone">
                Our events concierge has logged your request for{" "}
                <strong className="font-medium text-sumi">{inquiryType}</strong>
                {eventDate ? ` on ${eventDate}` : ""}. We will follow up at{" "}
                <span className="font-mono text-xs text-sumi">{email}</span>{" "}
                within two business days.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  setEventDate("");
                  setGuestCount("");
                  setEmail("");
                  setDetails("");
                }}
                className="mt-7 min-h-[44px] rounded-[2px] border border-sumi px-6 text-xs uppercase tracking-[0.18em] text-sumi transition-colors hover:bg-sumi hover:text-washi"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleInquirySubmit} className="space-y-5">
              <p className="atelier-label text-sumi">Private Inquiry</p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="inquiry-type"
                    className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone"
                  >
                    Inquiry Type
                  </label>
                  <select
                    id="inquiry-type"
                    value={inquiryType}
                    onChange={(e) =>
                      setInquiryType(e.target.value as InquiryType)
                    }
                    className="mt-1.5 min-h-[46px] w-full rounded-[2px] border border-travertine bg-washi px-3.5 py-2 text-[16px] text-sumi focus:border-champagne focus:outline-none sm:text-sm"
                  >
                    <option value="Couple's Wedding Scents">
                      Couple&apos;s Wedding Scents
                    </option>
                    <option value="Private Blending Bar">
                      Private Blending Bar
                    </option>
                    <option value="Corporate Gifting">Corporate Gifting</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-date"
                    className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone"
                  >
                    Event Date
                  </label>
                  <input
                    id="inquiry-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="mt-1.5 min-h-[46px] w-full rounded-[2px] border border-travertine bg-washi px-3.5 py-2 text-[16px] text-sumi focus:border-champagne focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-guests"
                    className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone"
                  >
                    Estimated Guest Count
                  </label>
                  <input
                    id="inquiry-guests"
                    type="number"
                    min={1}
                    max={2000}
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    placeholder="e.g. 60"
                    className="mt-1.5 min-h-[46px] w-full rounded-[2px] border border-travertine bg-washi px-3.5 py-2 text-[16px] text-sumi placeholder:text-stone/65 focus:border-champagne focus:outline-none sm:text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="inquiry-email"
                    className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone"
                  >
                    Contact Email *
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 min-h-[46px] w-full rounded-[2px] border border-travertine bg-washi px-3.5 py-2 text-[16px] text-sumi placeholder:text-stone/65 focus:border-champagne focus:outline-none sm:text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="inquiry-details"
                    className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone"
                  >
                    Notes or Atmosphere Vision{" "}
                    <span className="normal-case tracking-normal">(optional)</span>
                  </label>
                  <textarea
                    id="inquiry-details"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Share your venue, season, or scent direction..."
                    className="mt-1.5 w-full rounded-[2px] border border-travertine bg-washi px-3.5 py-2.5 text-[16px] text-sumi placeholder:text-stone/65 focus:border-champagne focus:outline-none sm:text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                id="events-inquiry-submit"
                className="flex min-h-[48px] w-full items-center justify-center rounded-[2px] bg-sumi px-6 text-xs uppercase tracking-[0.18em] text-washi transition-colors duration-300 ease-out hover:bg-sumi/90"
              >
                Submit Private Inquiry
              </button>
              <p className="text-center text-[11px] text-stone">
                Preview flow — no external email is sent in v2 mock mode.
              </p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
