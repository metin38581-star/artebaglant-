"use client";

import { motion } from "framer-motion";
import { products } from "@/data/products";
import ProductCard3D from "./ProductCard3D";

export default function Products() {
  return (
    <section id="urunler" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-arte-dark via-arte-navy/50 to-arte-dark" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-amber-500">
            Ürünlerimiz
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">
            Bağlantı Elemanları
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
            Endüstriyel standartlarda üretilen, güvenilir ve dayanıklı bağlantı
            elemanlarımızı keşfedin.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <ProductCard3D key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
