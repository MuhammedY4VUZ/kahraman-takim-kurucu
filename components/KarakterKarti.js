// =====================================================================
// components/KarakterKarti.js: Listedeki her karakterin kartı
// =====================================================================
// Hoca "karakter kartı ayrı bir Component olmalı" diyor.
// Kartta: görsel, ad, rol, renkli zorluk etiketi ve takımdaysa "✓ Takımda" işareti.
// Kullanıldığı yer: screens/KarakterListesiEkrani.js (FlatList'in renderItem'ı)
// =====================================================================

import { StyleSheet, View, Text, Image, Pressable } from 'react-native';
import { renkler, zorlukRenkleri } from '../constants/renkler';

// PROPS:
// karakter: tek bir karakterin bütün bilgileri (name, role, difficulty, image...)
// takimda: true ise "✓ Takımda" yazısı görünür
// onPress: karta basılınca ne olacak (liste ekranı detaya gitmeyi veriyor)
export default function KarakterKarti({ karakter, takimda, onPress }) {
  // Zorluk etiketinin rengi: zorlukRenkleri nesnesinden karakterin zorluğuna göre seçilir.
  // Örn. karakter.difficulty = 'Zor' -> zorlukRenkleri['Zor'] -> turuncu
  // "|| ..." : listede olmayan bir zorluk gelirse yedek olarak gri kullan
  const etiketRengi = zorlukRenkleri[karakter.difficulty] || renkler.ikincilYazi;

  return (
    // Bütün kart basılabilir (Pressable)
    <Pressable style={styles.kart} onPress={onPress}>
      {/* İnternetteki bir resim: source={{ uri: adres }} şeklinde verilir */}
      <Image source={{ uri: karakter.image }} style={styles.gorsel} />

      <View style={styles.bilgi}>
        {/* Üst satır: solda ad, sağda "Takımda" işareti */}
        <View style={styles.ustSatir}>
          {/* numberOfLines={1}: ad uzunsa tek satıra sığdır, sonuna ... koy */}
          <Text style={styles.ad} numberOfLines={1}>
            {karakter.name}
          </Text>
          {/* Koşullu gösterim: takimda true ise yazıyı göster, false ise hiçbir şey gösterme */}
          {takimda && <Text style={styles.takimda}>✓ Takımda</Text>}
        </View>

        <Text style={styles.rol}>{karakter.role}</Text>

        {/* Zorluk etiketi: iki stil birleşiyor. Sabit stil + karaktere göre değişen arka plan rengi. */}
        <View style={[styles.etiket, { backgroundColor: etiketRengi }]}>
          <Text style={styles.etiketYazi}>{karakter.difficulty}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kart: {
    flexDirection: 'row', // resim solda, bilgiler sağda YAN YANA
    backgroundColor: renkler.kart,
    borderRadius: 14,
    padding: 12,
    marginBottom: 12, // kartlar arasında boşluk
  },
  // backgroundColor: resim yüklenemezse görünen soluk kutu
  gorsel: { width: 76, height: 76, borderRadius: 10, backgroundColor: renkler.bosGorsel },
  bilgi: { flex: 1, marginLeft: 12, justifyContent: 'center' }, // flex: 1 -> kalan genişliğin hepsini kapla
  // space-between: ad en sola, "Takımda" en sağa yaslanır
  ustSatir: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  ad: { color: renkler.yazi, fontSize: 16, fontWeight: 'bold', flexShrink: 1 }, // flexShrink: sığmazsa küçül
  takimda: { color: renkler.koyuVurgu, fontSize: 12, fontWeight: 'bold', marginLeft: 8 },
  rol: { color: renkler.ikincilYazi, fontSize: 13, marginTop: 2 },
  etiket: {
    alignSelf: 'flex-start', // etiket bütün satırı kaplamasın, yazısı kadar olsun
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 11,
    marginTop: 6,
  },
  etiketYazi: { color: renkler.yazi, fontSize: 11, fontWeight: 'bold' },
});
