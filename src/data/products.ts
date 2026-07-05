export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  features: string[];
  image: string;
  color: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Piton Kanca",
    slug: "piton-kanca",
    description:
      "Yüksek mukavemetli çelikten üretilen piton kancalar, ağır yük taşıma ve güvenli bağlantı uygulamaları için idealdir.",
    features: ["CE sertifikalı", "Paslanmaz çelik", "Yüksek taşıma kapasitesi"],
    image: "/products/piton-kanca.png",
    color: "#f59e0b",
  },
  {
    id: "2",
    name: "Çelik Dübel",
    slug: "celik-dubel",
    description:
      "Beton ve yapı elemanlarına güvenli sabitleme sağlayan, endüstriyel standartlarda üretilmiş çelik dübeller.",
    features: ["Kolay montaj", "Yüksek dayanım", "Çeşitli boyutlar"],
    image: "/products/saplamali-celik-dubel.png",
    color: "#94a3b8",
  },
  {
    id: "3",
    name: "Karabina",
    slug: "karabina",
    description:
      "Profesyonel kullanım için tasarlanmış, yüksek güvenlik standartlarına sahip çelik karabinalar.",
    features: ["Otomatik kilit", "Hafif & dayanıklı", "Profesyonel kalite"],
    image: "/products/karabina.png",
    color: "#10b981",
  },
  {
    id: "4",
    name: "Saplamalı Çelik Dübel — Açık Ağız",
    slug: "saplamali-celik-dubel-acik-agiz",
    description:
      "Açık uçlu dişli yapısı sayesinde montaj sonrası ayar ve söküm kolaylığı sunan saplamalı çelik dübel. Somun ve pul uygulamaları için idealdir.",
    features: ["Açık uçlu diş", "Kolay montaj", "Ayarlanabilir bağlantı"],
    image: "/products/celik-dubel-acik-agiz.png",
    color: "#ef4444",
  },
  {
    id: "5",
    name: "Saplamalı Çelik Dübel — Kapalı Ağız",
    slug: "saplamali-celik-dubel-kapali-agiz",
    description:
      "Kapalı uç tasarımı ile toz, nem ve dış etkenlere karşı koruma sağlayan saplamalı çelik dübel. Estetik ve dayanıklı sabitleme çözümü.",
    features: ["Kapalı uç koruması", "Yüksek dayanım", "Estetik görünüm"],
    image: "/products/celik-dubel-kapali-agiz.png",
    color: "#f97316",
  },
];

export const companyInfo = {
  name: "Arte Bağlantı Elemanları",
  tagline: "Güvenin Bağlantı Noktası",
  description:
    "Yılların deneyimi ve modern üretim teknolojileriyle, inşaat ve endüstriyel sektörün ihtiyaç duyduğu bağlantı elemanlarını en yüksek kalite standartlarında üretiyoruz.",
  logo: "/logo.png",
  phone: "0553 351 74 86",
  phoneHref: "tel:+905533517486",
  email: "artebaglantielemanlari@gmail.com",
  address:
    "YAVUZ SELİM MAHALLESİ KÜÇÜKSANAYİ SİTESİ 23/1.CADDE NO:9 DULKADİROĞLU / KAHRAMANMARAŞ",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Yavuz+Selim+Mahallesi+K%C3%BC%C3%A7%C3%BCksanayi+Sitesi+23%2F1+Cadde+No%3A9+Dulkadiro%C4%9Flu+Kahramanmara%C5%9F",
};

export function getGmailComposeUrl(options?: { subject?: string; body?: string }) {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: companyInfo.email,
  });

  if (options?.subject) params.set("su", options.subject);
  if (options?.body) params.set("body", options.body);

  return `https://mail.google.com/mail/?${params.toString()}`;
}
