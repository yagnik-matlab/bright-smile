'use client';

import { useState } from 'react';

const faqs = [
  {
    question: 'What dental services does BrightSmile Dental offer?',
    answer:
      'BrightSmile Dental offers comprehensive dental services including general dentistry, orthodontics (Invisalign and traditional braces), pediatric dentistry, oral surgery, periodontics, and endodontics (root canal therapy).',
  },
  {
    question: 'How do I book an appointment?',
    answer:
      'You can book an appointment online through our website by filling out the appointment form, or call us directly at (555) 123-4567. Same-day appointments are available for urgent dental needs.',
  },
  {
    question: 'Does BrightSmile Dental accept dental insurance?',
    answer:
      'Yes, BrightSmile Dental accepts most major dental insurance plans. Contact our office to verify your specific plan coverage before your visit.',
  },
  {
    question: 'What are the operating hours?',
    answer:
      'BrightSmile Dental is open Monday through Friday from 8:00 AM to 6:00 PM and Saturday from 9:00 AM to 2:00 PM. We are closed on Sundays.',
  },
  {
    question: 'Is BrightSmile Dental suitable for children?',
    answer:
      'Absolutely. We have a dedicated pediatric dentistry team led by Dr. Amara Okafor who specializes in making dental visits fun and stress-free for children of all ages.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 md:py-28 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about our dental services, insurance, and appointment booking.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="glass rounded-lg">
              <button
                type="button"
                className="w-full flex items-center justify-between p-5 text-left cursor-pointer"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
              >
                <h3 className="text-base font-semibold text-foreground pr-4">
                  {faq.question}
                </h3>
                <span
                  className={`text-primary shrink-0 transition-transform duration-200 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </button>
              {openIndex === index && (
                <div className="px-5 pb-5">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}