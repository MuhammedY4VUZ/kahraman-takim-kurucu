import { Pressable, Text, StyleSheet } from 'react-native';

// Uygulamadaki bütün butonlar bu componentle yapılır.
// baslik: butonun yazısı
// onPress: basılınca ne olacak
// pasif: true ise buton gri olur ve basılamaz (örn. takım doluyken)
// tur: 'ana' (altın) ya da 'tehlike' (kırmızı, örn. "Çıkar" butonu)
export default function Buton({ baslik, onPress, pasif = false, tur = 'ana' }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={pasif}
      style={({ pressed }) => [
        styles.buton,
        tur === 'tehlike' && styles.tehlike,
        pasif && styles.pasif,
        pressed && !pasif && styles.basili,
      ]}
    >
      <Text style={[styles.yazi, tur === 'tehlike' && styles.tehlikeYazi, pasif && styles.pasifYazi]}>
        {baslik}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  buton: {
    backgroundColor: '#e2a400',
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  tehlike: { backgroundColor: '#ef4444' },
  pasif: { backgroundColor: '#4a5568' },
  basili: { opacity: 0.8 },
  yazi: { color: '#14213d', fontSize: 18, fontWeight: 'bold' },
  tehlikeYazi: { color: '#ffffff' },
  pasifYazi: { color: '#cbd5e1' },
});
