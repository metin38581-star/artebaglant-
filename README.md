# Arte Bağlantı Elemanları - Tanıtım Web Sitesi

Endüstriyel bağlantı elemanları üreticisi **Arte Bağlantı Elemanları** için 3D animasyonlu tanıtım sitesi.

## Özellikler

- 3D animasyonlu hero bölümü (Framer Motion + CSS 3D)
- Ürün kartlarında 3D hover efektleri ve dönen animasyonlar
- 6 ürün kategorisi: Piton Kanca, Çelik Dübel, Gömlekli Çelik Dübel, Karabina, Saplamalı Çelik Dübel Açık Ağız, Saplamalı Çelik Dübel Kapalı Ağız
- Mobil uyumlu modern tasarım
- Vercel'e tek tıkla deploy

## Kurulum

```bash
npm install
npm run dev
```

Tarayıcıda [http://localhost:3000](http://localhost:3000) adresini açın.

## Ürün Görsellerini Yükleme

Şeffaf arka planlı PNG görsellerinizi `public/products/` klasörüne yükleyin:

| Dosya adı | Ürün |
|-----------|------|
| `piton-kanca.png` | Piton Kanca |
| `celik-dubel.png` | Çelik Dübel |
| `gomlekli-celik-dubel.png` | Gömlekli Çelik Dübel |
| `karabina.png` | Karabina |
| `saplamali-celik-dubel-acik-agiz.png` | Saplamalı Çelik Dübel — Açık Ağız |
| `saplamali-celik-dubel-kapali-agiz.png` | Saplamalı Çelik Dübel — Kapalı Ağız |

Ardından `src/data/products.ts` dosyasındaki görsel yollarını `.svg` → `.png` olarak güncelleyin.

## Vercel'e Deploy

1. [vercel.com](https://vercel.com) hesabınızla giriş yapın
2. "Add New Project" → GitHub/GitLab repo bağlayın veya klasörü sürükleyin
3. Framework: **Next.js** (otomatik algılanır)
4. Deploy

Alternatif olarak Vercel CLI:

```bash
npm i -g vercel
vercel
```

## İletişim Bilgilerini Güncelleme

`src/data/products.ts` dosyasındaki `companyInfo` bölümünü düzenleyin:

- Telefon numarası
- E-posta adresi
- Adres

## Teknolojiler

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
