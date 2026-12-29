// =====================================================================
// screens/KarsilamaEkrani.js: Açılış ekranı
// =====================================================================
// Figma'daki Karşılama tasarımı: koyu zemin, altın daire logo, VEYS yazısı,
// "Takımını Kur" butonu. Butona basınca alt sekmeli kısma ("Ana") geçilir.
// =====================================================================

import { StyleSheet, View, Text, Image } from 'react-native';
import Buton from '../components/Buton'; // kendi Buton componentimiz
import { renkler } from '../constants/renkler';

// { navigation }: Stack içindeki her ekrana React Navigation otomatik olarak verir.
// Ekranlar arası geçiş bununla yapılır.
export default function KarsilamaEkrani({ navigation }) {
  return (
    <View style={styles.ekran}>
      {/* Logo: assets klasöründeki resim. Projenin içindeki bir resim require(...) ile verilir
          (internetteki resim olsaydı source={{ uri: adres }} kullanırdık). */}
      <Image source={require('../assets/logo.png')} style={styles.logo} />
      <Text style={styles.baslik}>VEYS</Text>

      <View style={styles.butonAlani}>
        {/* navigate('Ana'): App.js'te name="Ana" olan ekrana (alt sekmeler) git */}
        <Buton baslik="Takımını Kur" onPress={() => navigation.navigate('Ana')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: {
    flex: 1, // bütün ekranı kapla
    backgroundColor: renkler.zemin,
    justifyContent: 'center', // içeriği dikeyde ortala
    alignItems: 'center', // içeriği yatayda ortala
  },
  logo: {
    width: 160,
    height: 160,
  },
  baslik: {
    color: renkler.yazi,
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 30, // logoyla arasında boşluk
  },
  butonAlani: { width: 240, marginTop: 120 }, // butonun genişliği ve yukarıdan boşluğu
});
