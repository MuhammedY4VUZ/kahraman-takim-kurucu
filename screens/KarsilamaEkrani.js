import { StyleSheet, View, Text, Button } from 'react-native';

export default function KarsilamaEkrani({ navigation }) {
  return (
    <View style={styles.ekran}>
      <Text style={styles.baslik}>Kahraman Takım Kurucu</Text>
      <Button title="Takımını Kur" onPress={() => navigation.navigate('Ana')} />
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  baslik: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
});