// =====================================================================
// components/Buton.js: Uygulamadaki BÜTÜN butonlar bu componentle yapılır
// =====================================================================
// Hoca "Buton ayrı bir Component olmalı" diyor. Her yerde tekrar tekrar stil
// yazmak yerine bir kez yazıp props ile farklı şekillerde kullanıyoruz.
// Kullanıldığı yerler: Karşılama ("Takımını Kur"), Detay ("Takıma Ekle / Çıkar"),
// Takımım ("Çıkar", "Karakterlere Git")
// =====================================================================

// Pressable: basılabilir kutu (6. hafta). Text: yazı. StyleSheet: stiller.
import { Pressable, Text, StyleSheet } from 'react-native';
import { renkler } from '../constants/renkler';

// PROPS (dışarıdan gelen bilgiler):
// baslik: butonun yazısı
// onPress: basılınca ne olacak (fonksiyon)
// pasif: true ise buton gri olur ve basılamaz (örn. takım doluyken)
// tur: 'ana' (altın) ya da 'tehlike' (kırmızı, örn. "Çıkar" butonu)
// kucuk: true ise liste satırlarına sığan küçük buton
// "pasif = false" gibi yazımlar: o prop verilmezse varsayılan değer kullanılsın demek.
export default function Buton({ baslik, onPress, pasif = false, tur = 'ana', kucuk = false }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={pasif} // pasifse basılamaz (onPress çalışmaz)
      // style'a fonksiyon verince React Native bize "pressed" bilgisini verir:
      // butona o an basılı tutuluyor mu? Basılıyken butonu biraz soluklaştırıyoruz.
      // [ ... ] dizi içinde birden fazla stil birleşir. "koşul && stil" -> koşul doğruysa o stil eklenir.
      style={({ pressed }) => [
        styles.buton, // her zaman: temel buton stili (altın)
        kucuk && styles.kucukButon, // küçükse: daha alçak
        tur === 'tehlike' && styles.tehlike, // tehlikeyse: kırmızı
        pasif && styles.pasif, // pasifse: gri
        pressed && !pasif && styles.basili, // basılıyken (ve pasif değilken): soluk
      ]}
    >
      {/* Yazının stili de aynı mantıkla birleşiyor */}
      <Text
        style={[
          styles.yazi,
          kucuk && styles.kucukYazi,
          tur === 'tehlike' && styles.tehlikeYazi,
          pasif && styles.pasifYazi,
        ]}
      >
        {baslik}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  buton: {
    backgroundColor: renkler.vurgu, // altın
    height: 52,
    borderRadius: 14, // köşe yuvarlaklığı
    justifyContent: 'center', // yazıyı dikeyde ortala
    alignItems: 'center', // yazıyı yatayda ortala
    paddingHorizontal: 24,
  },
  kucukButon: { height: 34, borderRadius: 10, paddingHorizontal: 14 },
  tehlike: { backgroundColor: renkler.tehlike }, // kırmızı
  pasif: { backgroundColor: renkler.pasif }, // gri
  basili: { opacity: 0.8 }, // %80 görünürlük = hafif soluk
  yazi: { color: renkler.zemin, fontSize: 18, fontWeight: 'bold' }, // altın üstünde koyu yazı
  kucukYazi: { fontSize: 14 },
  tehlikeYazi: { color: renkler.yazi }, // kırmızı üstünde beyaz yazı
  pasifYazi: { color: renkler.acikYazi },
});
