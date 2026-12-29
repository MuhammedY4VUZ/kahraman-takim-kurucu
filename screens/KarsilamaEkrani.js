import { StyleSheet, View, Text } from 'react-native';
import Buton from '../components/Buton';
import { renkler } from '../constants/renkler';

// Figma'daki Karşılama tasarımı: lacivert zemin, altın daire logo, VEYS yazısı, "Takımını Kur" butonu
export default function KarsilamaEkrani({ navigation }) {
  return (
    <View style={styles.ekran}>
      <View style={styles.logo} />
      <Text style={styles.baslik}>VEYS</Text>

      <View style={styles.butonAlani}>
        <Buton baslik="Takımını Kur" onPress={() => navigation.navigate('Ana')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: {
    flex: 1,
    backgroundColor: renkler.zemin,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: renkler.vurgu,
  },
  baslik: {
    color: renkler.yazi,
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 30,
  },
  butonAlani: { width: 240, marginTop: 120 },
});
