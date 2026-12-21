import { StyleSheet, View, Text } from 'react-native';

export default function TakimimEkrani() {
  return (
    <View style={styles.ekran}>
      <Text>Takımın henüz boş.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});