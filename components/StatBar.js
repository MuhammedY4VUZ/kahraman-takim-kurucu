import { StyleSheet, View, Text } from 'react-native';
import { renkler } from '../constants/renkler';

// Renkli stat barı: iç içe iki kutu (Ek Etkinlik'teki ilerleme çubuğu gibi).
// Dıştaki gri kutu tam genişlik, içteki renkli kutunun genişliği statın yüzdesi kadar.
// etiket: barın adı (örn. "Güç"), deger: stat değeri (0-100), renk: barın rengi
export default function StatBar({ etiket, deger, renk, enFazla = 100 }) {
  const yuzde = Math.min(deger / enFazla, 1) * 100;

  return (
    <View style={styles.kapsayici}>
      <View style={styles.ustSatir}>
        <Text style={styles.etiket}>{etiket}</Text>
        <Text style={[styles.deger, { color: renk }]}>{deger}</Text>
      </View>
      <View style={styles.cubukDis}>
        <View style={[styles.cubukIc, { width: `${yuzde}%`, backgroundColor: renk }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: { marginBottom: 14 },
  ustSatir: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  etiket: { color: renkler.yazi, fontSize: 14, fontWeight: 'bold' },
  deger: { fontSize: 14, fontWeight: 'bold' },
  cubukDis: { height: 12, backgroundColor: renkler.barZemin, borderRadius: 6 },
  cubukIc: { height: 12, borderRadius: 6 },
});
