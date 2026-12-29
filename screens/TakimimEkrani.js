import { StyleSheet, View, Text, Image, FlatList, Pressable } from 'react-native';
import { useOyun, TAKIM_KAPASITESI, AGIRLIKLI_STAT } from '../context/OyunContext';
import Buton from '../components/Buton';
import { renkler } from '../constants/renkler';

export default function TakimimEkrani({ navigation }) {
  const { takimKarakterleri, takimPuani, takimdanCikar } = useOyun();

  // Takım boşken gösterilecek mesaj
  if (takimKarakterleri.length === 0) {
    return (
      <View style={styles.bosEkran}>
        <Text style={styles.bosBaslik}>Takımın henüz boş.</Text>
        <Text style={styles.bosYazi}>
          Karakterler sekmesinden en fazla {TAKIM_KAPASITESI} kahraman ekleyebilirsin.
        </Text>
        <View style={styles.bosButon}>
          <Buton
            baslik="Karakterlere Git"
            onPress={() => navigation.navigate('KarakterlerSekmesi')}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.ekran}>
      {/* Takım puanı kartı */}
      <View style={styles.puanKarti}>
        <Text style={styles.puanBaslik}>Takım Puanı</Text>
        <Text style={styles.puan}>{takimPuani}</Text>
        <Text style={styles.puanAciklama}>
          4 stat toplamı + ağırlıklı stat ({AGIRLIKLI_STAT})
        </Text>
        <Text style={styles.kapasite}>
          Takım: {takimKarakterleri.length} / {TAKIM_KAPASITESI}
        </Text>
      </View>

      {/* Takımdaki karakterler ve "Çıkar" butonları */}
      <FlatList
        data={takimKarakterleri}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.liste}
        renderItem={({ item }) => {
          const s = item.stats;
          const karakterPuani = s.power + s.defense + s.magic + s.speed + s[AGIRLIKLI_STAT];
          return (
            <View style={styles.satir}>
              <Pressable
                style={styles.satirBilgi}
                onPress={() =>
                  navigation.navigate('KarakterlerSekmesi', {
                    screen: 'KarakterDetay',
                    params: { id: item.id },
                  })
                }
              >
                <Image source={{ uri: item.image }} style={styles.gorsel} />
                <View style={styles.yazilar}>
                  <Text style={styles.ad} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={styles.rol}>
                    {item.role} · {karakterPuani} puan
                  </Text>
                </View>
              </Pressable>
              <Buton
                baslik="Çıkar"
                tur="tehlike"
                kucuk
                onPress={() => takimdanCikar(item.id)}
              />
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: renkler.zemin },
  puanKarti: {
    backgroundColor: renkler.kart,
    margin: 20,
    marginBottom: 8,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: renkler.koyuVurgu,
  },
  puanBaslik: { color: renkler.ikincilYazi, fontSize: 14, fontWeight: 'bold' },
  puan: { color: renkler.vurgu, fontSize: 44, fontWeight: 'bold', marginVertical: 4 },
  puanAciklama: { color: renkler.ikincilYazi, fontSize: 12 },
  kapasite: { color: renkler.yazi, fontSize: 14, fontWeight: 'bold', marginTop: 10 },
  liste: { paddingHorizontal: 20, paddingBottom: 20 },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: renkler.kart,
    borderRadius: 14,
    padding: 10,
    marginTop: 12,
  },
  satirBilgi: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  gorsel: { width: 56, height: 56, borderRadius: 10, backgroundColor: renkler.bosGorsel },
  yazilar: { flex: 1, marginLeft: 12, marginRight: 8 },
  ad: { color: renkler.yazi, fontSize: 15, fontWeight: 'bold' },
  rol: { color: renkler.ikincilYazi, fontSize: 13, marginTop: 2 },
  bosEkran: {
    flex: 1,
    backgroundColor: renkler.zemin,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  bosBaslik: { color: renkler.yazi, fontSize: 22, fontWeight: 'bold' },
  bosYazi: { color: renkler.ikincilYazi, fontSize: 15, textAlign: 'center', marginTop: 10 },
  bosButon: { width: 220, marginTop: 24 },
});
