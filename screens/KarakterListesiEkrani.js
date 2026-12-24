import { StyleSheet, View, Text, ActivityIndicator, FlatList } from 'react-native';
import { useOyun } from '../context/OyunContext';
import KarakterKarti from '../components/KarakterKarti';

export default function KarakterListesiEkrani({ navigation }) {
  const { karakterler, yukleniyor, hata } = useOyun();

  // 1) Veri henüz gelmediyse: Yükleniyor göstergesi
  if (yukleniyor) {
    return (
      <View style={styles.ortala}>
        <ActivityIndicator size="large" color="#e2a400" />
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

  // 3) Veri geldiyse: FlatList ile kartlar
  return (
    <View style={styles.ekran}>
      <FlatList
        data={karakterler}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <KarakterKarti
            karakter={item}
            takimda={false}
            onPress={() => navigation.navigate('KarakterDetay', { id: item.id })}
          />
        )}
        contentContainerStyle={styles.liste}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: '#14213d' },
  liste: { padding: 20 },
  ortala: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#14213d',
  },
  bilgi: { fontSize: 16, marginTop: 10, color: '#ffffff' },
  hata: { fontSize: 16, color: '#ef4444', textAlign: 'center' },
});