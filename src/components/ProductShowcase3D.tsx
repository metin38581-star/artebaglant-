"use client";

import { motion } from "framer-motion";
import { products } from "@/data/products";

const showcaseSlugs = ["piton-kanca", "celik-dubel", "karabina"];

const showcaseItems = showcaseSlugs
  .map((slug) => products.find((p) => p.slug === slug))
  .filter(Boolean)
  .map((product, index) => ({
    label: product!.name.replace(" — ", " "),
    image: product!.image,
    color: product!.color,
    x: (index - 1) * 110,
    delay: index * 0.3,
  }));

export default function ProductShowcase3D() {
  return (
    <div className="relative h-[400px] w-full overflow-hidden rounded-2xl">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-slate-800/20 to-indigo-500/5" />
      <div className="absolute inset-0 rounded-2xl border border-white/5" />

      <div className="absolute inset-0 flex items-center justify-center perspective-1000">
        <motion.div
          className="absolute h-56 w-56 rounded-full border border-dashed border-amber-500/20"
          style={{ transform: "rotateX(72deg)" }}
          animate={{ rotateZ: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute h-72 w-72 rounded-full border border-white/5"
          style={{ transform: "rotateX(55deg) rotateY(20deg)" }}
          animate={{ rotateZ: -360 }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
        />

        {showcaseItems.map((item) => (
          <motion.div
            key={item.label}
            className="absolute flex flex-col items-center gap-3"
            style={{ x: item.x }}
            animate={{ y: [0, -14, 0] }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: item.delay,
            }}
          >
            <div
              className="flex h-28 w-28 items-center justify-center rounded-2xl border p-3 shadow-lg sm:h-32 sm:w-32"
              style={{
                borderColor: `${item.color}44`,
                background: `linear-gradient(135deg, ${item.color}18, transparent)`,
                boxShadow: `0 8px 32px ${item.color}22`,
                transform: "translateZ(40px)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.label}
                className="h-full w-full object-contain drop-shadow-lg"
              />
            </div>
            <span className="text-xs font-medium text-slate-400">{item.label}</span>
          </motion.div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-arte-dark/80 to-transparent" />
    </div>
  );
}
