export const codingGames = [
  {
    id: 'robot-quest',
    title: 'Robot Quest Academy',
    description: 'Robot komutlarını öğren, görevleri tamamla ve Akademi\'nin tüm seviyelerini geç!',
    level: '15 Görev',
    age: '7–12 yaş',
    skills: 'Temel programlama, komut sırası, algoritma',
    file: 'games/coding/robot-quest/index.html',
    image: 'images/games/coding/robot-quest.webp',
    imageFallback: 'Robot Quest Academy',
  },
  {
    id: 'codeshift',
    title: 'CodeShift',
    description: 'Algoritma laboratuvarında kod yapı taşlarıyla kutuları kaydır, döngüler ve koşulları keşfet!',
    level: '50 Bölüm',
    age: '8–13 yaş',
    skills: 'Döngüler, koşullar, fonksiyonlar, mantık',
    file: 'games/coding/codeshift/index.html',
    image: 'images/games/coding/codeshift.webp',
    imageFallback: 'CodeShift',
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
