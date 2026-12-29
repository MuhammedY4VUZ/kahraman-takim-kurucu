// =====================================================================
// components/StatBar.js: Renkli stat barı
// =====================================================================
// Hoca "stat barı ayrı bir Component olmalı" diyor.
// Mantık Ek Etkinlik'teki ilerleme çubuğunun aynısı: İÇ İÇE İKİ KUTU.
//   - Dıştaki kutu (cubukDis): tam genişlikte, soluk renkli zemin
//   - İçteki kutu (cubukIc): statın yüzdesi kadar genişlikte, renkli
// Örn. power 85 ise içteki kutu %85 genişlikte olur.
// Kullanıldığı yer: screens/KarakterDetayEkrani.js (4 kez: power, defense, magic, speed)
// =====================================================================

import { StyleSheet, View, Text } from 'react-native';
import { renkler } from '../constants/renkler';

// PROPS:
// etiket: barın adı (örn. "Güç (Power)")
// deger: stat değeri (0-100)
// renk: barın rengi
// enFazla: statın en yüksek değeri (verilmezse 100)
export default function StatBar({ etiket, deger, renk, enFazla = 100 }) {
  // Yüzde hesabı: 85 / 100 = 0.85 -> × 100 = 85 (%)
  // Math.min(..., 1): değer 100'ü geçse bile bar %100'den taşmasın
  const yuzde = Math.min(deger / enFazla, 1) * 100;

  return (
    <View style={styles.kapsayici}>
      {/* Üst satır: solda barın adı, sağda değeri (barın renginde) */}
      <View style={styles.ustSatir}>
        <Text style={styles.etiket}>{etiket}</Text>
        <Text style={[styles.deger, { color: renk }]}>{deger}</Text>
      </View>
      {/* Dış kutu */}
      <View style={styles.cubukDis}>
        {/* İç kutu: genişliği yüzde olarak veriliyor. `${yuzde}%` -> örn. "85%" (template string) */}
        <View style={[styles.cubukIc, { width: `${yuzde}%`, backgroundColor: renk }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: { marginBottom: 14 }, // barlar arasında boşluk
  ustSatir: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  etiket: { color: renkler.yazi, fontSize: 14, fontWeight: 'bold' },
  deger: { fontSize: 14, fontWeight: 'bold' },
  cubukDis: { height: 12, backgroundColor: renkler.barZemin, borderRadius: 6 }, // barın kalınlığı: height
  cubukIc: { height: 12, borderRadius: 6 },
});
