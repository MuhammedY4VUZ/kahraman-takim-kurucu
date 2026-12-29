import { StyleSheet, View, Text, Image, Pressable } from 'react-native';
import { renkler, zorlukRenkleri } from '../constants/renkler';

export default function KarakterKarti({ karakter, takimda, onPress }) {
  const etiketRengi = zorlukRenkleri[karakter.difficulty] || renkler.ikincilYazi;

  return (
    <Pressable style={styles.kart} onPress={onPress}>
      <Image source={{ uri: karakter.image }} style={styles.gorsel} />

      <View style={styles.bilgi}>
        <View style={styles.ustSatir}>
          <Text style={styles.ad} numberOfLines={1}>
            {karakter.name}
          </Text>
          {takimda && <Text style={styles.takimda}>✓ Takımda</Text>}
        </View>

        <Text style={styles.rol}>{karakter.role}</Text>

        <View style={[styles.etiket, { backgroundColor: etiketRengi }]}>
          <Text style={styles.etiketYazi}>{karakter.difficulty}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kart: {
    flexDirection: 'row',
    backgroundColor: renkler.kart,
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
  },
  gorsel: { width: 76, height: 76, borderRadius: 10, backgroundColor: renkler.bosGorsel },
  bilgi: { flex: 1, marginLeft: 12, justifyContent: 'center' },
  ustSatir: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  ad: { color: renkler.yazi, fontSize: 16, fontWeight: 'bold', flexShrink: 1 },
  takimda: { color: renkler.koyuVurgu, fontSize: 12, fontWeight: 'bold', marginLeft: 8 },
  rol: { color: renkler.ikincilYazi, fontSize: 13, marginTop: 2 },
  etiket: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 11,
    marginTop: 6,
  },
  etiketYazi: { color: renkler.yazi, fontSize: 11, fontWeight: 'bold' },
});