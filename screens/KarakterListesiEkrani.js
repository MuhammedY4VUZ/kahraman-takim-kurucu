// =====================================================================
// screens/KarakterListesiEkrani.js: Karakter listesi
// =====================================================================
// Hocanın istedikleri:
//   - Çekilen veri FlatList ile listelenir (kart: görsel, ad, rol, renkli zorluk)
//   - TextInput ile arama + rol butonlarıyla (Pressable) filtreleme BİRLİKTE çalışır
//   - Takımdaki karakterlerde "Takımda" işareti görünür
//   - Karta basınca detaya SADECE id gönderilir
// =====================================================================

import { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput, // arama kutusu (6. hafta)
  Pressable, // rol butonları (6. hafta)
  ScrollView, // rol butonlarını yana kaydırmak için
  ActivityIndicator, // dönen "yükleniyor" simgesi
  FlatList, // liste (7. hafta)
} from 'react-native';
import { useOyun } from '../context/OyunContext';
import KarakterKarti from '../components/KarakterKarti';
import { renkler } from '../constants/renkler';

export default function KarakterListesiEkrani({ navigation }) {
  // Context'ten (ortak depodan) ihtiyacımız olanları alıyoruz (destructuring)
  const { karakterler, yukleniyor, hata, takimdaMi } = useOyun();

  // Arama kutusu ve seçili rol butonu için iki state
  const [arama, setArama] = useState(''); // kutuya yazılan metin (başta boş)
  const [seciliRol, setSeciliRol] = useState('Tümü'); // seçili rol (başta Tümü)

  // Rol butonları veriden üretilir: "Tümü" + her rolden bir tane.
  // map ile bütün rolleri al -> new Set ile tekrarları sil -> ... ile diziye aç
  // Sonuç: ['Tümü', 'Tank', 'Suikastçı', 'Büyücü', 'Destek', 'Dövüşçü', 'Savaşçı']
  const roller = ['Tümü', ...new Set(karakterler.map((k) => k.role))];

  // ARAMA + ROL FİLTRESİ BİRLİKTE (7. hafta envanter örneğindeki gibi)
  // sonuclar bir state değil; her yeniden çizimde arama ve seciliRol'den yeniden hesaplanır.
  const sonuclar = karakterler.filter((k) => {
    // "Tümü" seçiliyse her karakter uyar, değilse sadece o roldekiler
    const rolUyuyor = seciliRol === 'Tümü' || k.role === seciliRol;
    // toLowerCase: büyük/küçük harf fark etmesin ("lyra" yazınca "Lyra" bulunsun)
    // includes: adın içinde aranan parça geçiyor mu? (kutu boşsa her ad uyar)
    const adUyuyor = k.name.toLowerCase().includes(arama.toLowerCase());
    // && : karakter İKİ koşula da uymalı. İki filtrenin birlikte çalışmasını sağlayan satır bu.
    return rolUyuyor && adUyuyor;
  });

  // 1) Veri henüz gelmediyse: Yükleniyor göstergesi
  if (yukleniyor) {
    return (
      <View style={styles.ortala}>
        <ActivityIndicator size="large" color={renkler.vurgu} />
        <Text style={styles.bilgi}>Yükleniyor...</Text>
      </View>
    );
  }

  // 2) Hata olduysa: hata mesajı (OyunContext'teki catch bu mesajı koyuyor)
  if (hata) {
    return (
      <View style={styles.ortala}>
        <Text style={styles.hata}>{hata}</Text>
      </View>
    );
  }

  // 3) Veri geldiyse: arama kutusu + rol butonları + FlatList
  return (
    <View style={styles.ekran}>
      {/* value + onChangeText: kutudaki yazı "arama" state'inde tutulur, her harfte güncellenir */}
      <TextInput
        value={arama}
        onChangeText={setArama}
        placeholder="Karakter ara..."
        placeholderTextColor={renkler.ikincilYazi}
        style={styles.arama}
      />

      <View>
        {/* horizontal: yana kaydırılabilir. 7 rol ekrana sığmadığı için. */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false} // alttaki kaydırma çubuğu görünmesin
          contentContainerStyle={styles.roller}
        >
          {/* Rol sayısı az ve sabit olduğu için FlatList'e gerek yok, map yeterli */}
          {roller.map((rol) => (
            <Pressable
              key={rol} // map ile basılan her elemanın benzersiz bir key'i olmalı
              onPress={() => setSeciliRol(rol)} // basılınca bu rolü seç
              // seçili rol ise ikinci stil (altın arka plan) de eklenir
              style={[styles.rol, seciliRol === rol && styles.seciliRol]}
            >
              <Text style={[styles.rolYazi, seciliRol === rol && styles.seciliRolYazi]}>
                {rol}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* FlatList'in 3 zorunlu özelliği: data, keyExtractor, renderItem */}
      <FlatList
        data={sonuclar} // filtrelenmiş liste
        // keyExtractor: her karta benzersiz anahtar. id sayı olduğu için String() ile metne çeviriyoruz.
        keyExtractor={(item) => String(item.id)}
        // renderItem: listedeki her eleman için ne çizilecek -> bizim KarakterKarti componentimiz
        renderItem={({ item }) => (
          <KarakterKarti
            karakter={item}
            takimda={takimdaMi(item.id)} // takımdaysa kartta "✓ Takımda" yazar
            // Detaya SADECE id gönderiliyor (hocanın şartı). Detay karakteri kendisi bulur.
            onPress={() => navigation.navigate('KarakterDetay', { id: item.id })}
          />
        )}
        contentContainerStyle={styles.liste}
        // Liste boşsa (aramaya uyan karakter yoksa) gösterilecek yazı
        ListEmptyComponent={<Text style={styles.bos}>Aradığın karakter bulunamadı.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: renkler.zemin },
  arama: {
    backgroundColor: renkler.kart,
    color: renkler.yazi,
    fontSize: 15,
    height: 44,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginHorizontal: 20,
    marginTop: 16,
  },
  roller: { paddingHorizontal: 20, paddingVertical: 14 },
  rol: {
    backgroundColor: renkler.kart,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 16,
    marginRight: 8, // butonlar arasında boşluk
  },
  seciliRol: { backgroundColor: renkler.vurgu }, // seçili rol altın
  rolYazi: { color: renkler.yazi, fontSize: 13, fontWeight: 'bold' },
  seciliRolYazi: { color: renkler.zemin }, // altın üstünde koyu yazı
  liste: { paddingHorizontal: 20, paddingBottom: 20 },
  bos: { color: renkler.ikincilYazi, textAlign: 'center', marginTop: 30, fontSize: 15 },
  ortala: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: renkler.zemin,
  },
  bilgi: { fontSize: 16, marginTop: 10, color: renkler.yazi },
  hata: { fontSize: 16, color: renkler.tehlike, textAlign: 'center' },
});
