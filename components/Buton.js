import { Pressable, Text, StyleSheet } from 'react-native';
import { renkler } from '../constants/renkler';

// Uygulamadaki bütün butonlar bu componentle yapılır.
// baslik: butonun yazısı
// onPress: basılınca ne olacak
// pasif: true ise buton gri olur ve basılamaz (örn. takım doluyken)
// tur: 'ana' (altın) ya da 'tehlike' (kırmızı, örn. "Çıkar" butonu)
// kucuk: true ise liste satırlarına sığan küçük buton
export default function Buton({ baslik, onPress, pasif = false, tur = 'ana', kucuk = false }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={pasif}
      style={({ pressed }) => [
        styles.buton,
        kucuk && styles.kucukButon,
        tur === 'tehlike' && styles.tehlike,
        pasif && styles.pasif,
        pressed && !pasif && styles.basili,
      ]}
    >
      <Text
        style={[
          styles.yazi,
          kucuk && styles.kucukYazi,
          tur === 'tehlike' && styles.tehlikeYazi,
          pasif && styles.pasifYazi,
        ]}
      >
        {baslik}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  buton: {
    backgroundColor: renkler.vurgu,
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  kucukButon: { height: 34, borderRadius: 10, paddingHorizontal: 14 },
  tehlike: { backgroundColor: renkler.tehlike },
  pasif: { backgroundColor: renkler.pasif },
  basili: { opacity: 0.8 },
  yazi: { color: renkler.zemin, fontSize: 18, fontWeight: 'bold' },
  kucukYazi: { fontSize: 14 },
  tehlikeYazi: { color: renkler.yazi },
  pasifYazi: { color: renkler.acikYazi },
});
