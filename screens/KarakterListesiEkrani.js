import { StyleSheet, View, Text, Button } from 'react-native';

export default function KarakterListesiEkrani({ navigation }) {
  return (
    <View style={styles.ekran}>
      <Text>Karakter listesi burada olacak</Text>
      <Button
        title="Deneme: 1 numaralı karakteri aç"
        onPress={() => navigation.navigate('KarakterDetay', { id: 1 })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});