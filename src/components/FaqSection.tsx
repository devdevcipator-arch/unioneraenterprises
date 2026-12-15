"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export default function FaqSection() {
  // Default second item ("samples") open as shown in the screenshot
  const [openId, setOpenId] = useState<string | null>("samples");

  const faqs: FaqItem[] = [
    {
      id: "moq",
      question: "WHAT IS YOUR MINIMUM ORDER QUANTITY (MOQ)?",
      answer:
        "MOQs depend on the product and decoration method. Most custom team uniforms and activewear start from 25–50 pieces per design, with sizes mixed freely across the order.",
    },
    {
      id: "samples",
      question: "CAN I REQUEST CUSTOM SAMPLES?",
      answer:
        "Yes, we provide sample development services for OEM clients. Sample charges are applicable and can be adjusted in the final bulk order payment.",
    },
    {
      id: "lead-times",
      question: "WHAT ARE YOUR TYPICAL SHIPPING LEAD TIMES?",
      answer:
        "Samples are usually ready within 7–10 business days after mockup approval. Bulk orders typically ship in 3–5 weeks depending on quantity and decoration, with worldwide air and sea delivery.",
    },
    {
      id: "quotation",
      question: "HOW CAN I GET A QUOTATION FOR A BULK ORDER?",
      answer:
        "Send us your design or reference, quantities, sizes and preferred fabric through the contact form or WhatsApp. We reply with a free mockup and a tailored wholesale quotation.",
    },
  ];

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="w-full px-6 sm:px-8 md:px-[48px] py-20 sm:py-28 bg-[#070D1A]">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.06em] text-[#FF8A5C]">
          Frequently Asked Questions
        </h2>
      </div>

      {/* FAQ Accordion List */}
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-4.5">
        {faqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              data-reveal
              className={`border transition-all duration-300 ${
                isOpen
                  ? "border-[#2E4A7A] bg-[#0D1628] shadow-[0_4px_25px_rgba(0,0,0,0.5)]"
                  : "border-[#1F2F4F]/80 bg-[#0D1628]/70 hover:border-[#2E4A7A]/60 hover:bg-[#0D1628]"
              }`}
            >
              {/* Question Toggle Header */}
              <button
                type="button"
                onClick={() => toggleFaq(faq.id)}
                className="w-full px-6 py-5 sm:px-8 sm:py-6 flex items-center justify-between text-left focus:outline-none cursor-pointer group"
                aria-expanded={isOpen}
              >
                <span
                  className={`font-serif text-sm sm:text-base font-semibold uppercase tracking-[0.12em] transition-colors pr-4 ${
                    isOpen
                      ? "text-[#FF8A5C]"
                      : "text-[#E6ECF5]/85 group-hover:text-[#FF8A5C]"
                  }`}
                >
                  {faq.question}
                </span>

                <div className="flex-shrink-0 text-[#FF8A5C]">
                  {isOpen ? (
                    <Minus className="w-5 h-5 text-[#FF8A5C] transition-transform duration-200" />
                  ) : (
                    <Plus className="w-5 h-5 text-[#FF8A5C]/90 group-hover:text-[#FF8A5C] transition-transform duration-200" />
                  )}
                </div>
              </button>

              {/* Answer Body (Animated expansion) */}
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-6 pb-6 pt-0 sm:px-8 sm:pb-7">
                    <p className="text-xs sm:text-sm text-[#E6ECF5]/75 leading-relaxed font-light">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
