"use client";

import { motion } from "framer-motion";
import { companyInfo } from "@/data/products";
import ProductShowcase3D from "./ProductShowcase3D";

const values = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Kalite Güvencesi",
    description: "Tüm ürünlerimiz uluslararası standartlara uygun olarak üretilir ve test edilir.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8" stroke="currentColor" strokeWidth="1.5">
        <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Hızlı Tedarik",
    description: "Geniş stok kapasitemiz sayesinde siparişlerinizi en kısa sürede teslim ediyoruz.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Uzman Ekip",
    description: "Deneyimli mühendis ve teknik ekibimiz projelerinize özel çözümler sunar.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Sertifikalı Üretim",
    description: "CE ve ISO sertifikalarına sahip üretim tesislerimizde güvenle üretim yapıyoruz.",
  },
];

export default function About() {
  return (
    <section id="hakkimizda" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-semibold uppercase tracking-widest text-amber-500">
              Hakkımızda
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">
              {companyInfo.tagline}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-400">
              {companyInfo.description}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-slate-400">
              Piton kanca, çelik dübel, karabina ve saplamalı
              çelik dübel (açık / kapalı ağız) üretiminde sektörün öncü firmalarından biri olarak,
              müşterilerimize en kaliteli bağlantı elemanlarını sunmaktan gurur duyuyoruz.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6">
              {values.slice(0, 2).map((value) => (
                <div key={value.title} className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
                    {value.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{value.title}</h4>
                    <p className="mt-1 text-sm text-slate-500">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <ProductShowcase3D />
          </motion.div>
        </div>

        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass group rounded-2xl p-6 transition-all hover:border-amber-500/30"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500 transition-colors group-hover:bg-amber-500/20">
                {value.icon}
              </div>
              <h3 className="font-display text-lg font-bold text-white">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
