import { StyleSheet, ScrollView, View, Text, Image } from 'react-native';
import { useOyun, TAKIM_KAPASITESI } from '../context/OyunContext';
import StatBar from '../components/StatBar';
import Buton from '../components/Buton';
import { renkler, zorlukRenkleri, statBilgileri } from '../constants/renkler';

export default function KarakterDetayEkrani({ route }) {
  // Bu ekrana params ile SADECE id gelir
  const { id } = route.params;

  // Karakter, daha önce çekilmiş veriden bulunur (yeni istek atılmaz)
  const { karakterler, takimdaMi, takimDoluMu, takimaEkle, takimdanCikar } = useOyun();
  const karakter = karakterler.find((k) => k.id === id);

  if (!karakter) {
    return (
      <View style={styles.ortala}>
        <Text style={styles.aciklama}>Karakter bulunamadı.</Text>
      </View>
    );
  }

  const etiketRengi = zorlukRenkleri[karakter.difficulty] || renkler.ikincilYazi;
  const takimda = takimdaMi(karakter.id);
  const dolu = takimDoluMu();

  return (
    <ScrollView style={styles.ekran} contentContainerStyle={styles.icerik}>
      <Image source={{ uri: karakter.image }} style={styles.gorsel} />

      <Text style={styles.ad}>{karakter.name}</Text>

      <View style={styles.satir}>
        <Text style={styles.rol}>{karakter.role}</Text>
        <View style={[styles.etiket, { backgroundColor: etiketRengi }]}>
          <Text style={styles.etiketYazi}>{karakter.difficulty}</Text>
        </View>
      </View>

      <Text style={styles.aciklama}>{karakter.description}</Text>

      <Text style={styles.bolumBaslik}>İstatistikler</Text>
      {statBilgileri.map((s) => (
        <StatBar
          key={s.anahtar}
          etiket={s.etiket}
          deger={karakter.stats[s.anahtar]}
          renk={s.renk}
        />
      ))}

      {/* Takıma Ekle / Çıkar: takımdaysa "Çıkar", değilse "Ekle". Takım doluysa Ekle butonu pasif. */}
      <View style={styles.butonAlani}>
        {takimda ? (
          <Buton
            baslik="Takımdan Çıkar"
            tur="tehlike"
            onPress={() => takimdanCikar(karakter.id)}
          />
        ) : (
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
    width: '100%',
    height: 220,
    borderRadius: 16,
    backgroundColor: renkler.bosGorsel,
  },
  ad: { color: renkler.yazi, fontSize: 26, fontWeight: 'bold', marginTop: 18 },
  satir: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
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
