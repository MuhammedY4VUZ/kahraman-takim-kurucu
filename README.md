# Kahraman Takım Kurucu (VEYS)

DOT311 Mobil Uygulama Geliştirme I, Final Projesi

| | |
| --- | --- |
| **Ad Soyad** | Muhammed Yavuz |
| **Öğrenci No** | 241000110181 |
| **Figma** | https://www.figma.com/design/RVQvCF6yd6IooUhlHV5eNf/Kahraman-Takım-Kurucu |
| **Renk paleti** | Adobe Color, "Navy Gold" (Max Rushent): `#1F3646` `#D29427` `#E3B940` `#FFFFFF` `#151E23` |

## Kişisel kural

Öğrenci numaramın son hanesi **1** olduğu için:

- **Takım kapasitesi:** 3 karakter
- **Ağırlıklı stat:** power
- **Takım puanı** = takımdaki karakterlerin dört stat toplamı + power toplamı
- Kontrol: Aelthos + Lyra + Ignis → 710 + 235 = **945**

Kural `context/OyunContext.js` dosyasının başında: `TAKIM_KAPASITESI = 3`, `AGIRLIKLI_STAT = 'power'`.

## Ekranlar

1. **Karşılama:** koyu zemin, kalkan ve V harfli VEYS logosu, "Takımını Kur" butonu
2. **Karakter Listesi:** FlatList ile kartlar (görsel, ad, rol, renkli zorluk etiketi, "✓ Takımda" işareti); arama kutusu ve rol butonları birlikte çalışır
3. **Karakter Detay:** params ile sadece `id` gelir, karakter daha önce çekilen veriden bulunur; 4 renkli stat barı; "Takıma Ekle / Çıkar" butonu, takım doluysa pasif
4. **Takımım (sekme):** takımdaki karakterler ve "Çıkar" butonları, takım puanı, takım boşken mesaj

## Teknik yapı

- **Veri:** `useEffect` + `fetch` ile tek seferlik GET isteği, `useState` ile tutulur; "Yükleniyor" ve hata durumu var
- **Navigasyon:** React Navigation; dışta Stack (Karşılama → Ana), içte Tab (Karakterler, Takımım), Karakterler sekmesinin içinde Stack (Liste → Detay)
- **Takım verisi:** Context API (`context/OyunContext.js`), AsyncStorage ile kaydedilir; aynı karakter iki kez eklenemez
- **Componentler:** `Buton`, `KarakterKarti`, `StatBar` (`components/` klasörü)
- **Renkler:** hepsi `constants/renkler.js` dosyasında; zorluk ve stat renkleri anlamları olduğu için paletten bağımsız

```
App.js                  navigasyon
context/OyunContext.js  veri çekme + takım sistemi + AsyncStorage
components/             Buton, KarakterKarti, StatBar
screens/                Karşılama, Karakter Listesi, Karakter Detay, Takımım
constants/renkler.js    palet ve sabit renkler
```

## Çalıştırma

```
npm install
npx expo start
```

Telefonda Expo Go ile QR kod okutulur.

## Notlar

- Expo SDK 58'de `@expo/vector-icons` paketini ayrıca kurmam gerekti: `npx expo install @expo/vector-icons` (ders notunda hazır geldiği yazıyordu, yeni sürümde değişmiş).
- Veri setindeki Aelthos, Ignis ve Seraphina'nın resim linkleri açılmıyor; bu kartlarda resmin yerinde boş kutu görünür.
- `AGENTS.md` ve `.claude` klasörü Expo şablonunun (`create-expo-app`) projeyle birlikte oluşturduğu dosyalardır.

## Yapay zekâdan yararlanılan kısımlar

Bu projede Claude (Anthropic) yapay zekâ asistanından yardım aldım:

- **Kurulum ve 1-2. gün (navigasyon, veri çekme, kart, FlatList):** Yapay zekâ adım adım yönlendirdi ve kodları açıkladı; kodları ben yazıp çalıştırdım.
- **3. günden itibaren (arama/filtre, Buton, StatBar, Detay ekranı, takım sistemi, AsyncStorage, Takımım ekranı, paletin koda uygulanması, kodlardaki yorum satırları, Karşılama ekranındaki logo görseli `assets/logo.png`, bu README):** Kodun büyük kısmını yapay zekâ yazdı. Ben her aşamayı telefonda test ettim, sonuçları kontrol ettim ve commit attım; kodun açıklamalarını çalışma notlarımdan çalıştım.
- **Bana ait olanlar:** Figma tasarımı (ekran düzeni, VEYS adı), Adobe Color'dan palet seçimi, test ve commit geçmişi.
