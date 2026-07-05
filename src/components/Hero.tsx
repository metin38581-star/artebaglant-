"use client";

import { motion } from "framer-motion";
import HeroBackground from "./HeroBackground";
import Logo from "./Logo";

export default function Hero() {
  return (
    <section
      id="anasayfa"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <div className="grid-bg absolute inset-0" />
      <div className="radial-glow absolute inset-0" />

      <HeroBackground />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-arte-dark" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-32 text-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center"
        >
          <Logo className="mb-8 h-40 w-auto sm:h-48 md:h-56 lg:h-64" />
          <span className="mb-6 inline-block rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-sm font-medium text-amber-400">
            Endüstriyel Bağlantı Elemanları
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
        >
          <span className="text-white">Arte </span>
          <span className="text-gradient">Bağlantı</span>
          <br />
          <span className="text-slate-400">Elemanları</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400 sm:text-xl"
        >
          Piton kanca, çelik dübel, karabina ve daha fazlası — inşaat ve endüstriyel
          sektörün güvenilir bağlantı çözüm ortağı.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#urunler"
            className="group relative overflow-hidden rounded-full bg-gradient-to-r from-amber-500 to-amber-600 px-8 py-3.5 text-base font-semibold text-white shadow-xl shadow-amber-500/25 transition-all hover:shadow-amber-500/40 hover:brightness-110"
          >
            <span className="relative z-10">Ürünlerimizi Keşfedin</span>
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
          </a>
          <a
            href="#iletisim"
            className="rounded-full border border-white/20 px-8 py-3.5 text-base font-semibold text-white transition-all hover:border-amber-500/50 hover:bg-amber-500/10"
          >
            İletişime Geçin
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-20 flex items-center justify-center gap-8 text-center"
        >
          {[
            { value: "15+", label: "Yıllık Deneyim" },
            { value: "500+", label: "Mutlu Müşteri" },
            { value: "50+", label: "Ürün Çeşidi" },
          ].map((stat) => (
            <div key={stat.label} className="hidden sm:block">
              <div className="font-display text-3xl font-bold text-amber-400">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-slate-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <a href="#urunler" className="flex flex-col items-center gap-2 text-slate-500">
          <span className="text-xs uppercase tracking-widest">Keşfet</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="h-8 w-5 rounded-full border-2 border-slate-600 p-1"
          >
            <div className="mx-auto h-2 w-1 rounded-full bg-amber-500" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}
