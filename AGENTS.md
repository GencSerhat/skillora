# Proje mimarisi

Bu kurallar mevcut ve sonraki tüm geliştirmeler için geçerlidir:

- Feature-based ve component-based mimari kullan.
- Her componenti kendi klasöründe tut; JSX ve CSS Module dosyalarını aynı
  klasöre yerleştir (örneğin `Header/Header.jsx` ve `Header/Header.module.css`).
- Mouse, Keyboard, Coding, Home ve GamePlayer özelliklerini `src/features`
  altında ayrı klasörlerde tut.
- Özelliğe özel alt componentleri, CSS ve veri dosyalarını ilgili feature
  klasöründe tut. Birden fazla feature tarafından kullanılan Header, Footer,
  GameCard, CategoryCard ve Button gibi componentleri `src/components` altında
  tut.
- Büyük ve karmaşık JSX dosyaları yerine sorumlulukları ayrılmış küçük
  componentler oluştur.
- Componentlere özel stilleri global CSS'e yazma. Global CSS'i reset,
  tipografi, renk değişkenleri ve genel tasarım kurallarıyla sınırla.
- Oyunların orijinal HTML, CSS ve JavaScript dosyalarını `public/games` altında
  kategorilerine göre bağımsız oyun klasörlerinde sakla.
- GitHub Pages uyumluluğunu koru: varlık yolları alt dizinde de çalışmalı ve
  gezinme sunucu tarafı yönlendirmesine bağlı olmamalıdır.
- Ana sayfadaki kategori kartlarında ve kategori sayfalarında toplam oyun
  sayısını gösterme.
- Mevcut veya gelecekteki oyunların kartlarında yaş aralığı ya da yaş
  kategorisi gösterme; seviye, görev ve serbest tasarım bilgilerini koru.
- Kartların görsel bütünlüğünü ve eşit yüksekliğini koru.
- İlgili testleri çalıştır ve build başarısını doğrula.
