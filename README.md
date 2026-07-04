# Astro Learning Guide 🚀

Astro framework'ünü adım adım öğreten interaktif bir kılavuz. Her sayfa bir konuyu pratikte gösteriyor.

![Astro](https://img.shields.io/badge/Astro-v7-6366f1?style=flat-square&logo=astro&logoColor=white)
![React](https://img.shields.io/badge/React-v19-61dafb?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?style=flat-square&logo=typescript&logoColor=white)

## Hakkında

Bu proje, Astro'nun temel kavramlarını öğrenmek için oluşturulmuş bir kılavuz sitesidir. Her sayfa bir konuyu hem açıklayarak hem de çalışan örneklerle göstererek öğretir.

**Canlı site:** `http://localhost:4321`

## Konular

| # | Konu | Sayfa | Açıklama |
|---|------|-------|----------|
| 1 | Astro Nedir? | `/astro-nedir` | Özellikleri, diğer framework'lerden farkı, karşılaştırma tablosu |
| 2 | Temel Kavramlar | `/temel-kavramlar` | Proje yapısı, .astro dosya anatomisi (frontmatter, template, style) |
| 3 | Routing | `/routing` | File-based routing, nested routes, dinamik sayfalar, getStaticPaths |
| 4 | Componentler | `/componentler` | Props, slot, composition — adım adım örneklerle |
| 5 | Layout Sistemi | `/layout` | Ortak şablonlar, navbar/footer, props ile sayfa başlığı |
| 6 | Islands Architecture | `/islands` | React entegrasyonu, client: direktifleri, statik vs interaktif fark |

## Proje Yapısı

```
src/
├── components/
│   ├── Navbar.astro         # Navigasyon (aktif sayfa vurgulama)
│   ├── Footer.astro         # Site footer
│   ├── Baslik.astro         # Props örneği
│   ├── Kutu.astro           # Slot örneği
│   ├── Kart.astro           # Props + Slot birlikte
│   ├── Sayac.tsx            # React island — sayaç
│   └── BegenButonu.tsx      # React island — beğen butonu
├── layouts/
│   └── Layout.astro         # Ana layout (navbar + footer + global stil)
├── pages/
│   ├── index.astro          # Ana sayfa
│   ├── astro-nedir.astro    # Astro nedir?
│   ├── temel-kavramlar.astro
│   ├── routing.astro
│   ├── componentler.astro
│   ├── layout.astro
│   ├── islands.astro
│   └── hakkimda.astro
└── assets/
```

## Başlangıç

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusu
npm run dev

# Production build
npm run build

# Build önizleme
npm run preview
```

## Teknolojiler

- **Astro v7** — Statik site generator
- **React v19** — Islands için interaktif component'ler
- **TypeScript** — Strict mode
- **Scoped CSS** — Ek kütüphane olmadan component-level stil

## Öğrenilen Kavramlar

### Temel
- `.astro` dosya yapısı (frontmatter / template / style)
- File-based routing ve dinamik sayfalar
- Component oluşturma, props ve slot kullanımı
- Layout sistemi ve `<slot />` mantığı
- Scoped CSS

### İleri
- Islands Architecture (statik HTML + interaktif adalar)
- React entegrasyonu (`@astrojs/react`)
- `client:load`, `client:idle`, `client:visible` direktifleri
- `getStaticPaths()` ile statik sayfa üretimi
- `class:list` ile koşullu class yönetimi

## Lisans

MIT
