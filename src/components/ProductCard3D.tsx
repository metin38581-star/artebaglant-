"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { Product } from "@/data/products";

interface ProductCard3DProps {
  product: Product;
  index: number;
}

export default function ProductCard3D({ product, index }: ProductCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [imageError, setImageError] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), {
    stiffness: 300,
    damping: 30,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) / rect.width);
    y.set((e.clientY - centerY) / rect.height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="perspective-1000 group relative"
    >
      <div className="glass relative overflow-hidden rounded-2xl p-6 transition-all duration-500 group-hover:border-amber-500/30 group-hover:shadow-2xl group-hover:shadow-amber-500/10">
        {/* Glow effect */}
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-40"
          style={{ backgroundColor: product.color }}
        />

        {/* 3D Product Image Area */}
        <div
          className="relative mb-6 flex h-64 items-center justify-center"
          style={{ transform: "translateZ(40px)" }}
        >
          <div className="relative h-48 w-48">
            {!imageError ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-contain drop-shadow-2xl"
                onError={() => setImageError(true)}
              />
            ) : (
              <ProductPlaceholder name={product.name} color={product.color} />
            )}
          </div>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-56 w-56 rounded-full border border-dashed border-white/10" />
          </div>
        </div>

        {/* Content */}
        <div style={{ transform: "translateZ(20px)" }}>
          <div className="mb-2 flex items-center gap-2">
            <div
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: product.color }}
            />
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Bağlantı Elemanı
            </span>
          </div>

          <h3 className="font-display text-xl font-bold text-white">
            {product.name}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            {product.description}
          </p>

          <ul className="mt-4 flex flex-wrap gap-2">
            {product.features.map((feature) => (
              <li
                key={feature}
                className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-400"
              >
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

function ProductPlaceholder({ name, color }: { name: string; color: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center">
      <div
        className="mb-3 flex h-24 w-24 items-center justify-center rounded-2xl"
        style={{
          background: `linear-gradient(135deg, ${color}33, ${color}11)`,
          border: `1px solid ${color}44`,
        }}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-12 w-12"
          style={{ color }}
        >
          <path
            d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <span className="text-center text-xs text-slate-500">
        Görsel yüklenmedi
        <br />
        <code className="text-amber-500/70">{name.toLowerCase().replace(/ /g, "-")}.png</code>
      </span>
    </div>
  );
}
