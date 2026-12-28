// Uygulamada birden fazla dosyada kullanılan renkler tek yerde durur.
// Bir rengi değiştirmek için sadece burayı değiştirmek yeter.

// Zorluk etiketlerinin renkleri (kartta ve detay ekranında kullanılıyor)
export const zorlukRenkleri = {
  Kolay: '#22c55e',
  Orta: '#eab308',
  Zor: '#f97316',
  'Çok Zor': '#ef4444',
};

// Stat barlarının renkleri ve ekranda görünen adları
export const statBilgileri = [
  { anahtar: 'power', etiket: 'Güç (Power)', renk: '#ef4444' },
  { anahtar: 'defense', etiket: 'Savunma (Defense)', renk: '#3b82f6' },
  { anahtar: 'magic', etiket: 'Büyü (Magic)', renk: '#a855f7' },
  { anahtar: 'speed', etiket: 'Hız (Speed)', renk: '#22c55e' },
];
