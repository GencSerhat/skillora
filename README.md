# 🎮 Skillora – Çocuklar İçin Eğitici Oyun Platformu

Çocukların dijital becerilerini (mouse, klavye, programlama) oyunlarla geliştirmesi için hazırlanmış, React ve Vite tabanlı ücretsiz eğitici oyun platformu.

**🌍 Canlı Sürüm**: https://gencserhat.github.io/skillora/

## ✨ Oyunlar

| Kategori | Oyunlar |
|----------|---------|
| 🖱️ Mouse | Robo Planet, Lumina II – Kayıp Işık Krallığı, Chroma Studio, Peynir Avı |
| ⌨️ Keyboard | Klavye Şehri, Kozmik Kurye, Lezzet Ekspresi, Balon Patlat |
| 💻 Kodlama | Robot Quest Academy, CodeShift, Robot Yolculuğu, KodiLab – Algoritma Macerası, Pofuduk’un Yıldız Rotası |

## 🚀 Hızlı Başlangıç

### Kurulum
```sh
npm install
npm run dev      # Geliştirme sunucusu
npm test         # Testleri çalıştır
npm run build    # Üretim build'i
npm run preview  # Build'i önizle
```

## 📁 Proje Yapısı

```
skillora/
├── src/
│   ├── app/              # Uygulama yapılandırması ve gezinme
│   ├── components/       # Paylaşılan componentler (GameCard, CoverImage vb.)
│   ├── features/         # Özellik modülleri (Home, Mouse, Keyboard, Coding, GamePlayer, About)
│   ├── config/           # Marka yapılandırması (brand.js)
│   ├── styles/           # Global stiller
│   └── main.jsx
├── public/
│   ├── games/            # Orijinal oyun dosyaları (HTML, CSS, JS)
│   │   ├── mouse/        # Mouse oyunları
│   │   ├── keyboard/     # Keyboard oyunları
│   │   └── coding/       # Kodlama oyunları
│   └── images/           # Kapak görselleri ve kategoriler
├── .github/
│   └── workflows/
│       └── deploy.yml    # GitHub Pages otomatik dağıtımı
├── tests/                # Test dosyaları
├── vite.config.js        # Vite yapılandırması (base: '/skillora/')
├── package.json
└── AGENTS.md             # Mimari kurallar ve tasarım prensipleri
```

## 🏗️ Mimarisi

- **Feature-based**: Her oyun kategorisi (`Mouse`, `Keyboard`, `Coding`, `Home`, `GamePlayer`, `About`) ayrı feature modülü
- **Component-based**: Paylaşılan componentler (`GameCard`, `CoverImage`, `CategoryPage`, `Header`, `Footer`, `Button`) merkezi `src/components/`
- **CSS Modules**: Her component kendi stil dosyasına sahip
- **Responsive Design**: Tüm oyunlar mobil ve masaüstü uyumlu
- **Oyun Yönetimi**: Oyunlar orijinal dosyalarıyla `public/games/<kategori>/<oyun>/` altında bağımsız tutulur

## 🎯 Kategori ve Veri Yönetimi

- **Kategori Kaydı**: `src/app/categories.js` – Tüm kategoriler burada listelenir
- **Feature Verisi**: Her feature'ın `data.js` dosyasında kategori bilgileri ve oyun dizisi
  - `src/features/Mouse/data.js`
  - `src/features/Keyboard/data.js`
  - `src/features/Coding/data.js`
  - `src/features/Home/data.js` (Hero görseli)
- **Marka Yapılandırması**: `src/config/brand.js` – Site başlığı, açıklaması, logo

## 🎨 Stil ve Tasarım

- **Renk Paletleri**: Çocuklara uygun, canlı renkler
- **CSS Modülleri**: Stil çakışmasını önlemek için scoped CSS
- **Global Stil**: `src/styles/` – Reset, tipografi, renk değişkenleri
- **Hover Animasyonları**: Smooth geçişler, interaktif geri bildirim

## 🌐 GitHub Pages Dağıtımı

Proje otomatik olarak GitHub Pages üzerinden `https://gencserhat.github.io/skillora/` adresinde yayınlanır.

### Dağıtım Akışı (GitHub Actions)
1. `main` branch'e push yapıldığında
2. GitHub Actions (`deploy.yml`):
   - Testleri çalıştırır
   - Projeyi build eder (`dist/`)
   - GitHub Pages'e dağıtır

### Yapılandırma
- **Base URL**: `/skillora/` (vite.config.js)
- **Routing**: Hash-based (`#/` – sunucu-tarafı yönlendirmesiz)
- **Static Assets**: Göreli yollar – GitHub Pages uyumlu

## 📋 Oyun Dosya Yönetimi

Tüm oyunlar orijinal HTML, CSS ve JavaScript dosyalarıyla bağımsız olarak saklanmış olup, `GamePlayer` iframe bileşeni tarafından yüklenir:

```
public/games/
├── mouse/
│   ├── robo-planet/index.html
│   ├── lumina-2/index.html
│   ├── chroma-studio/index.html
│   └── cheese-hunt/index.html
├── keyboard/
│   ├── klavye-sehri/index.html
│   ├── kozmik-kurye/index.html
│   ├── lezzet-ekspresi/index.html
│   └── balloon-pop/index.html
└── coding/
    ├── robot-quest/index.html
    ├── codeshift/index.html
    ├── robot-journey/index.html
    ├── kodilab/index.html
    └── tuylu-yolcu/index.html
```

## 📦 Teknoloji Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite 7
- **Routing**: Hash-based istemci tarafı yönlendirme
- **Styling**: CSS Modules + Global CSS
- **Testing**: Node.js built-in test runner
- **Hosting**: GitHub Pages
- **CI/CD**: GitHub Actions

## 🔍 Test & Kalite Kontrol

```bash
npm test
```

Testler şunları doğrular:
- ✅ Marka metadata HTML'de doğru üretiliyor
- ✅ Kategori kaydı benzersiz ID'ler ve çalışan rotalar
- ✅ Oyun dosyaları ve kapak görselleri mevcut
- ✅ Tüm görseller yerel WebP veya PNG dosyaları
- ✅ Navigasyon linkleri çalışıyor
- ✅ Oynatıcı rotaları doğru çalışıyor

## 🤝 Katkıda Bulunma

1. Repository'yi fork et
2. Özellik branch'i oluştur (`git checkout -b feature/yeni-ozellik`)
3. Testleri çalıştır (`npm test`)
4. Değişiklikleri commit et
5. Pull Request oluştur

## 📝 Lisans

MIT Lisansı – Detaylar için LICENSE dosyasına bakın.

## 👤 Geliştirici

**Genc Serhat** – [@GencSerhat](https://github.com/GencSerhat)

---

Mimari kurallar ve tasarım prensipleri için [AGENTS.md](./AGENTS.md) dosyasına bakın.
