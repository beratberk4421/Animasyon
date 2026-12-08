# Animasyon

- **Amaç:** Bolt'ta üretilmiş animasyon tasarım sistemi örneği (Vite + React + TypeScript + Tailwind).
- **Teknoloji:** Vite, React, TypeScript, Tailwind CSS, ESLint
- **Çalıştırma:** `npm install` → `npm run dev` (geliştirme), `npm run build` (üretim → `dist/`), `npm run lint`.
- **Deploy:** Statik çıktı (`dist/`); henüz canlı dağıtım tanımlı değil. Coolify'a statik site olarak eklenebilir.
- **Kurallar:**
  - Bileşen/animasyon kodu `src/animations`, `src/components`, `src/sections` altında.
  - Aynı şablondan türeyen kardeş depolar: Animasyon, Animasyon2, Animasyon3, animasyon1 — değişiklik yaparken hangisinde olduğuna dikkat et.
- **Beyin:** Ortak not defteri: `/root/beyin` (README, proje-indeksi, sunucu-bilgisi, kararlar). Kod yapısı için önce graphify grafiği (`/root/projects/graphify-out/GRAPH_REPORT.md`), tüm dosyaları okuma.
