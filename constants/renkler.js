// =====================================================================
// constants/renkler.js: Uygulamadaki BÜTÜN renkler tek yerde
// =====================================================================
// Neden? Aynı renk birçok dosyada kullanılıyor. Renk kodunu her yere ayrı ayrı yazsaydık,
// değiştirmek için bütün dosyaları tek tek düzeltmemiz gerekirdi. Burada tek satırı
// değiştirince bütün uygulama güncellenir (hocanın 9. hafta Colors.ts örneğindeki gibi).
// "export const" -> diğer dosyalar import { renkler } from '../constants/renkler' ile kullanır.
// =====================================================================

// --- ARAYÜZ PALETİ: Adobe Color "Navy Gold" (Max Rushent) ---
// #1F3646 · #D29427 · #E3B940 · #FFFFFF · #151E23
export const renkler = {
  zemin: '#151E23', // ekranların arka planı (paletin en koyu rengi)
  kart: '#1F3646', // kartlar, arama kutusu, rol butonları, başlık ve sekme çubuğu
  vurgu: '#E3B940', // butonlar, seçili rol/sekme, logo
  koyuVurgu: '#D29427', // "Takımda" işareti, takım puanı
  yazi: '#FFFFFF', // ana yazılar

  // Paletteki beyazın şeffaf tonları (yeni renk değil, beyazın soluk halleri)
  ikincilYazi: 'rgba(255, 255, 255, 0.6)', // rol, açıklama gibi ikincil yazılar
  acikYazi: 'rgba(255, 255, 255, 0.85)', // uzun açıklama metni
  bosGorsel: 'rgba(255, 255, 255, 0.08)', // resim yüklenemeyince görünen kutu
  barZemin: 'rgba(255, 255, 255, 0.12)', // stat barlarının boş kısmı
  pasif: 'rgba(255, 255, 255, 0.15)', // pasif (basılamayan) buton

  // Anlamı olan renk: paletten bağımsız
  tehlike: '#EF4444', // "Çıkar" butonu ve hata mesajı
};

// --- ANLAMI OLAN RENKLER (paletten bağımsız, sabit) ---

// Zorluk etiketlerinin renkleri: yeşil kolay, kırmızı çok zor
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
