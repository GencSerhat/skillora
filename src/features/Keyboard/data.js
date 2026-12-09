export const keyboardGames = [
  {
    id: 'klavye-sehri',
    title: 'Klavye Şehri',
    description: 'Harfleri ve kelimeleri yaz, puan kazan ve hayalindeki şehri inşa et!',
    level: '40 Yapı',
    file: 'games/keyboard/klavye-sehri/index.html',
    image: 'images/games/keyboard/klavye-sehri.webp',
  },
  {
    id: 'kozmik-kurye',
    title: 'Kozmik Kurye',
    description: 'Klavyenle uzay gemini yönet, gezegenleri keşfet ve galaksiler arası teslimatları tamamla!',
    level: '12 Gezegen · 240 Görev',
    file: 'games/keyboard/kozmik-kurye/index.html',
    image: 'images/games/keyboard/kozmik-kurye.webp',
  },
  {
    id: 'lezzet-ekspresi',
    title: 'Lezzet Ekspresi',
    description: 'Klavyeni kullanarak nefis yemekler hazırla, siparişleri tamamla ve restoranını geliştir!',
    level: '60 Sipariş',
    file: 'games/keyboard/lezzet-ekspresi/index.html',
    image: 'images/games/keyboard/lezzet-ekspresi.webp',
  },
  {
    id: 'balloon-pop',
    title: 'Balon Patlat',
    description: 'Doğru tuşlara basarak renkli balonları patlat, harflerden kelimelere uzanan eğlenceli görevleri tamamla.',
    level: '48 Seviye',
    file: 'games/keyboard/balloon-pop/index.html',
    image: 'images/games/keyboard/balloon-pop.webp',
  },
];

export const keyboardCategory = {
  id: 'keyboard',
  path: '#/keyboard',
  title: 'Klavye Oyunları',
  description: 'Klavye hâkimiyeti, hızlı ve doğru yazma.',
  detail: 'Tuşları keşfet, hızlan ve yazma becerilerini oyunlarla güçlendir.',
  artwork: 'keyboard',
  image: 'images/categories/keyboard.webp',
  number: '02',
  games: keyboardGames,
};
