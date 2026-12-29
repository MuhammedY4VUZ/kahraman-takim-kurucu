import { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  ActivityIndicator,
  FlatList,
} from 'react-native';
import { useOyun } from '../context/OyunContext';
import KarakterKarti from '../components/KarakterKarti';
import { renkler } from '../constants/renkler';

export default function KarakterListesiEkrani({ navigation }) {
  const { karakterler, yukleniyor, hata, takimdaMi } = useOyun();

  // Arama kutusu ve seçili rol butonu için iki state
  const [arama, setArama] = useState('');
  const [seciliRol, setSeciliRol] = useState('Tümü');

  // Rol butonları veriden üretilir: "Tümü" + her rolden bir tane (Set tekrarları siler)
  const roller = ['Tümü', ...new Set(karakterler.map((k) => k.role))];

  // Arama ve rol filtresi BİRLİKTE çalışır (7. hafta envanter örneğindeki gibi)
  const sonuclar = karakterler.filter((k) => {
    const rolUyuyor = seciliRol === 'Tümü' || k.role === seciliRol;
    const adUyuyor = k.name.toLowerCase().includes(arama.toLowerCase());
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

  // 2) Hata olduysa: hata mesajı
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
      <TextInput
        value={arama}
        onChangeText={setArama}
        placeholder="Karakter ara..."
        placeholderTextColor={renkler.ikincilYazi}
        style={styles.arama}
      />

      <View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.roller}
        >
          {roller.map((rol) => (
            <Pressable
              key={rol}
              onPress={() => setSeciliRol(rol)}
              style={[styles.rol, seciliRol === rol && styles.seciliRol]}
            >
              <Text style={[styles.rolYazi, seciliRol === rol && styles.seciliRolYazi]}>
                {rol}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={sonuclar}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <KarakterKarti
            karakter={item}
            takimda={takimdaMi(item.id)}
            onPress={() => navigation.navigate('KarakterDetay', { id: item.id })}
          />
        )}
        contentContainerStyle={styles.liste}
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
    marginRight: 8,
  },
  seciliRol: { backgroundColor: renkler.vurgu },
  rolYazi: { color: renkler.yazi, fontSize: 13, fontWeight: 'bold' },
  seciliRolYazi: { color: renkler.zemin },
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
