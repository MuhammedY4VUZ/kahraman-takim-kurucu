import { StyleSheet, View, Text, ActivityIndicator } from 'react-native';
import { useOyun } from '../context/OyunContext';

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

  // 3) Veri geldiyse: şimdilik sadece isimler
  return (
    <View style={styles.ekran}>
      <Text style={styles.bilgi}>{karakterler.length} karakter yüklendi</Text>
      {karakterler.map((k) => (
        <Text key={k.id} style={styles.isim}>
          {k.name} - {k.role}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, padding: 20 },
  ortala: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  bilgi: { fontSize: 16, marginVertical: 10 },
  hata: { fontSize: 16, color: 'red', textAlign: 'center' },
  isim: { fontSize: 15, paddingVertical: 6 },
});