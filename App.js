import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

import KarsilamaEkrani from './screens/KarsilamaEkrani';
import KarakterListesiEkrani from './screens/KarakterListesiEkrani';
import KarakterDetayEkrani from './screens/KarakterDetayEkrani';
import TakimimEkrani from './screens/TakimimEkrani';
import { OyunProvider } from './context/OyunContext';
import { renkler } from './constants/renkler';

const AnaStack = createNativeStackNavigator();
const KarakterStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Üstteki başlık çubuğunun görünümü (paletin kart rengi)
const baslikAyarlari = {
  headerStyle: { backgroundColor: renkler.kart },
  headerTintColor: renkler.yazi, // başlık yazısı ve geri oku
  headerTitleStyle: { fontWeight: 'bold' },
  headerShadowVisible: false,
};

// Karakterler sekmesinin içindeki Stack: Liste -> Detay
function KarakterlerStack() {
  return (
    <KarakterStack.Navigator screenOptions={baslikAyarlari}>
      <KarakterStack.Screen
        name="KarakterListesi"
        component={KarakterListesiEkrani}
        options={{ title: 'Karakterler' }}
      />
      <KarakterStack.Screen
        name="KarakterDetay"
        component={KarakterDetayEkrani}
        options={{ title: 'Karakter Detayı' }}
      />
    </KarakterStack.Navigator>
  );
}

// Alttaki iki sekme: Karakterler ve Takımım
function AnaSekmeler() {
  return (
    <Tab.Navigator
      screenOptions={{
        ...baslikAyarlari,
        tabBarActiveTintColor: renkler.vurgu,
        tabBarInactiveTintColor: renkler.ikincilYazi,
        tabBarStyle: { backgroundColor: renkler.kart, borderTopWidth: 0 },
      }}
    >
      <Tab.Screen
        name="KarakterlerSekmesi"
        component={KarakterlerStack}
        options={{
          title: 'Karakterler',
          headerShown: false,
          tabBarIcon: ({ color, size }) => <Ionicons name="people" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Takimim"
        component={TakimimEkrani}
        options={{
          title: 'Takımım',
          tabBarIcon: ({ color, size }) => <Ionicons name="shield" size={size} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}

// En dış katman: Karşılama ekranı -> Ana sekmeler
export default function App() {
  return (
    <OyunProvider>
      <NavigationContainer>
        {/* Koyu tema olduğu için telefonun üst çubuğundaki saat/pil beyaz olsun */}
        <StatusBar style="light" />
        <AnaStack.Navigator screenOptions={{ headerShown: false }}>
          <AnaStack.Screen name="Karsilama" component={KarsilamaEkrani} />
          <AnaStack.Screen name="Ana" component={AnaSekmeler} />
        </AnaStack.Navigator>
      </NavigationContainer>
    </OyunProvider>
  );
}
