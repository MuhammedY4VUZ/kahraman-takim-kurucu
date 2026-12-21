import { StyleSheet, View, Text } from 'react-native';

export default function KarakterDetayEkrani({ route }) {
  const { id } = route.params;

  return (
    <View style={styles.ekran}>
      <Text>Seçilen karakterin id'si: {id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});