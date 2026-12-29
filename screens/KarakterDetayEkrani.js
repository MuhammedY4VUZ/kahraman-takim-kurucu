// =====================================================================
// screens/KarakterDetayEkrani.js: Tek bir karakterin detay sayfası
// =====================================================================
// Hocanın istedikleri:
//   - Bu sayfaya params ile YALNIZCA id gönderilir
//   - Karakter daha önce çekilen veri içinden bulunur (yeni istek atılmaz)
//   - Statlar (power, defense, magic, speed) renkli barlarla gösterilir
//   - "Takıma Ekle / Çıkar" butonu olmalı, takım doluysa buton pasif olmalı
// =====================================================================

import { StyleSheet, ScrollView, View, Text, Image } from 'react-native';
import { useOyun, TAKIM_KAPASITESI } from '../context/OyunContext';
import StatBar from '../components/StatBar';
import Buton from '../components/Buton';
import { renkler, zorlukRenkleri, statBilgileri } from '../constants/renkler';

// { route }: bu ekrana gönderilen bilgileri (params) taşır
export default function KarakterDetayEkrani({ route }) {
  // Bu ekrana params ile SADECE id gelir.
  // Liste ekranında: navigation.navigate('KarakterDetay', { id: item.id })
  // Burada: route.params = { id: 2 } -> destructuring ile id'yi çıkarıyoruz
  const { id } = route.params;

  // Karakter, daha önce çekilmiş veriden bulunur (yeni istek atılmaz)
  const { karakterler, takimdaMi, takimDoluMu, takimaEkle, takimdanCikar } = useOyun();
  // find: listedeki id'si eşleşen İLK karakteri döndürür (bulamazsa undefined)
  const karakter = karakterler.find((k) => k.id === id);

  // Karakter bulunamazsa (örn. veri henüz gelmediyse) uygulama çökmesin diye mesaj göster
  if (!karakter) {
    return (
      <View style={styles.ortala}>
        <Text style={styles.aciklama}>Karakter bulunamadı.</Text>
      </View>
    );
  }

  const etiketRengi = zorlukRenkleri[karakter.difficulty] || renkler.ikincilYazi; // zorluk etiketinin rengi
  const takimda = takimdaMi(karakter.id); // bu karakter takımda mı? (true/false)
  const dolu = takimDoluMu(); // takım dolu mu? (3/3 ise true)

  return (
    // ScrollView: içerik ekrana sığmazsa aşağı kaydırılabilsin
    <ScrollView style={styles.ekran} contentContainerStyle={styles.icerik}>
      <Image source={{ uri: karakter.image }} style={styles.gorsel} />

      <Text style={styles.ad}>{karakter.name}</Text>

      {/* Rol ve zorluk etiketi yan yana */}
      <View style={styles.satir}>
        <Text style={styles.rol}>{karakter.role}</Text>
        <View style={[styles.etiket, { backgroundColor: etiketRengi }]}>
          <Text style={styles.etiketYazi}>{karakter.difficulty}</Text>
        </View>
      </View>

      <Text style={styles.aciklama}>{karakter.description}</Text>

      <Text style={styles.bolumBaslik}>İstatistikler</Text>
      {/* statBilgileri dizisinde 4 stat var (constants/renkler.js). map ile her biri için bir StatBar çiziyoruz. */}
      {statBilgileri.map((s) => (
        <StatBar
          key={s.anahtar}
          etiket={s.etiket}
          // karakter.stats['power'] gibi: köşeli parantezle anahtarın değerini alıyoruz
          deger={karakter.stats[s.anahtar]}
          renk={s.renk}
        />
      ))}

      {/* Takıma Ekle / Çıkar: takımdaysa "Çıkar", değilse "Ekle". Takım doluysa Ekle butonu pasif. */}
      <View style={styles.butonAlani}>
        {/* Üçlü operatör: koşul ? doğruysa bu : yanlışsa bu */}
        {takimda ? (
          // Karakter takımda -> kırmızı "Takımdan Çıkar"
          <Buton
            baslik="Takımdan Çıkar"
            tur="tehlike"
            onPress={() => takimdanCikar(karakter.id)}
          />
        ) : (
          // Karakter takımda değil -> "Takıma Ekle". Takım doluysa yazı değişir ve buton pasif (gri) olur.
          <Buton
            baslik={dolu ? `Takım Dolu (${TAKIM_KAPASITESI}/${TAKIM_KAPASITESI})` : 'Takıma Ekle'}
            pasif={dolu}
            onPress={() => takimaEkle(karakter.id)}
          />
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: renkler.zemin },
  icerik: { padding: 20, paddingBottom: 40 },
  ortala: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: renkler.zemin,
  },
  gorsel: {
    width: '100%', // ekran genişliği kadar
    height: 220,
    borderRadius: 16,
    backgroundColor: renkler.bosGorsel, // resim yüklenemezse görünen kutu
  },
  ad: { color: renkler.yazi, fontSize: 26, fontWeight: 'bold', marginTop: 18 },
  satir: { flexDirection: 'row', alignItems: 'center', marginTop: 6 }, // rol ve etiket yan yana
  rol: { color: renkler.ikincilYazi, fontSize: 16, marginRight: 10 },
  etiket: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 11 },
  etiketYazi: { color: renkler.yazi, fontSize: 12, fontWeight: 'bold' },
  aciklama: { color: renkler.acikYazi, fontSize: 15, lineHeight: 22, marginTop: 14 },
  butonAlani: { marginTop: 16 },
  bolumBaslik: {
    color: renkler.yazi,
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 24,
    marginBottom: 14,
  },
});
