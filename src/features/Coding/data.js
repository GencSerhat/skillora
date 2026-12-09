export const codingGames = [
  {
    id: 'robot-quest',
    title: 'Robot Quest Academy',
    description: 'Robot komutlarını öğren, görevleri tamamla ve Akademi\'nin tüm seviyelerini geç!',
    level: '15 Görev',
    skills: 'Temel programlama, komut sırası, algoritma',
    file: 'games/coding/robot-quest/index.html',
    image: 'images/games/coding/robot-quest.webp',
  },
  {
    id: 'codeshift',
    title: 'CodeShift',
    description: 'Algoritma laboratuvarında kod yapı taşlarıyla kutuları kaydır, döngüler ve koşulları keşfet!',
    level: '50 Bölüm',
    skills: 'Döngüler, koşullar, fonksiyonlar, mantık',
    file: 'games/coding/codeshift/index.html',
    image: 'images/games/coding/codeshift.webp',
  },
  {
    id: 'robot-journey',
    title: 'Robot Yolculuğu',
    description: 'Komutları, döngüleri ve koşulları kullanarak robotu hedefe ulaştır. 60 farklı seviyede algoritma becerilerini geliştir.',
    level: '60 Seviye',
    skills: 'Algoritma, döngüler, koşullar, problem çözme',
    file: 'games/coding/robot-journey/index.html',
    image: 'images/games/coding/robot-journey.webp',
  },
];

export const codingCategory = {
  id: 'coding',
  path: '#/coding',
  title: 'Kodlama Oyunları',
  description: 'Algoritma, problem çözme ve mantıksal düşünme.',
  detail: 'Adım adım düşün, çözümler üret ve kodlamanın dünyasına ilk adımını at.',
  artwork: 'coding',
  image: 'images/categories/coding.webp',
  number: '03',
  games: codingGames,
};
