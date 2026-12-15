"use client";

import { motion } from "framer-motion";

const GOOGLE_MAPS_URL = "https://www.google.com/maps/place/Samuel+Bullen+Hairstylist/@40.7208825,-73.9890864,17z/data=!4m8!3m7!1s0x89c25947b55a96e7:0x6391233d1fc263d!8m2!3d40.7208825!4d-73.9890864!9m1!1b1";

// Real Google reviews (excerpts, unedited wording)
const testimonials = [
  {
    quote: "I came to him with single-length, pin straight hair down to my waist, always falling flat and he has shaped it back to life.",
    name: "Danielle D.",
    detail: "Google review",
    rating: 5,
  },
  {
    quote: "He walks you through products and styling techniques in an accessible way so you can have more great hair days. He really knows how to cut waves and curls, my waves have never looked better.",
    name: "Jennifer O.",
    detail: "Google review",
    rating: 5,
  },
  {
    quote: "He taught me how to treat and love my curly hair from day 1.",
    name: "Rozhin R.",
    detail: "Google review",
    rating: 5,
  },
  {
    quote: "Sam is a brilliant hairstylist who has been cutting my hair for nearly 10 years now. He takes his time to get every cut exactly right without making you feel rushed.",
    name: "Laura M.",
    detail: "Google review",
    rating: 5,
  },
];

function Star({ filled }: { filled: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.5"
      className="text-[#E8E6E1]"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-12 border-t border-white/[0.04] pt-8">
          <p className="section-label mb-4">5.0 ★ on Google</p>
          <h2 className="max-w-xl text-[28px] font-normal leading-[1.2] tracking-[-0.01em] md:text-[40px]">
            Hair that works — confirmed by people who live with it.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="border border-white/[0.04] bg-[#1A1918]/40 p-6 md:p-8"
            >
              <div className="mb-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} filled={j < t.rating} />
                ))}
              </div>
              <p className="mb-6 text-[15px] leading-[1.7] text-[#E8E6E1]">
                &quot;{t.quote}&quot;
              </p>
              <div>
                <p className="text-[12px] font-medium uppercase tracking-wider text-[#E8E6E1]">
                  {t.name}
                </p>
                <p className="text-[11px] text-[#8A867F]">{t.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <a
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary mt-8 inline-block"
        >
          Read all reviews on Google
        </a>
      </motion.div>
    </section>
  );
}
