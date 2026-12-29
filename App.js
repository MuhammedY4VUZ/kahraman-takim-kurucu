// =====================================================================
// App.js: Uygulamanın giriş noktası ve NAVİGASYON yapısı
// =====================================================================
// Yapı (iç içe):
//   NavigationContainer            -> tüm navigasyonu saran kutu (tek tane olur)
//   └── AnaStack                   -> en dış katman
//       ├── Karsilama              -> açılış ekranı (alt sekmeler görünmez)
//       └── Ana -> AnaSekmeler     -> "Takımını Kur"a basınca gelinen kısım
//           ├── KarakterlerSekmesi -> KarakterlerStack: Liste -> Detay
//           └── Takimim            -> Takımım ekranı
// =====================================================================

// React Navigation'ın parçaları (hocanın 9. hafta notundaki gibi):
import { NavigationContainer } from '@react-navigation/native'; // navigasyonun ana kutusu
import { createNativeStackNavigator } from '@react-navigation/native-stack'; // üst üste ekran (deste) yapısı
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'; // alttaki sekme çubuğu
import { Ionicons } from '@expo/vector-icons'; // sekme simgeleri (people, shield)
import { StatusBar } from 'expo-status-bar'; // telefonun en üstündeki saat/pil çubuğu

// Ekranlar: her biri screens klasöründe ayrı bir dosya
import KarsilamaEkrani from './screens/KarsilamaEkrani';
import KarakterListesiEkrani from './screens/KarakterListesiEkrani';
import KarakterDetayEkrani from './screens/KarakterDetayEkrani';
import TakimimEkrani from './screens/TakimimEkrani';

// OyunProvider: veriyi ve takımı tutan ortak depo (Context). Bütün uygulamayı saracak.
import { OyunProvider } from './context/OyunContext';

// Renkler tek dosyadan gelir (Adobe Color "Navy Gold" paleti)
import { renkler } from './constants/renkler';

// Navigator nesneleri: iki ayrı Stack ve bir Tab
const AnaStack = createNativeStackNavigator(); // Karşılama <-> Ana sekmeler
const KarakterStack = createNativeStackNavigator(); // Liste <-> Detay
const Tab = createBottomTabNavigator(); // Karakterler | Takımım

// Üstteki başlık çubuğunun görünümü. Birden fazla yerde kullanıldığı için bir değişkende tuttuk.
const baslikAyarlari = {
  headerStyle: { backgroundColor: renkler.kart }, // başlık çubuğunun arka planı
  headerTintColor: renkler.yazi, // başlık yazısı ve geri okunun rengi
  headerTitleStyle: { fontWeight: 'bold' }, // başlık kalın yazılsın
  headerShadowVisible: false, // başlığın altındaki gölge çizgisi olmasın
};

// ---------------------------------------------------------------------
// Karakterler sekmesinin içindeki Stack: Liste -> Detay
// Sekmenin içinde Stack olduğu için detay açıkken de alt sekmeler görünür.
// ---------------------------------------------------------------------
function KarakterlerStack() {
  return (
    <KarakterStack.Navigator screenOptions={baslikAyarlari}>
      {/* name: navigate('...') ile gidilirken kullanılan ad. title: ekranda görünen başlık */}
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

// ---------------------------------------------------------------------
// Alttaki iki sekme: Karakterler ve Takımım
// ---------------------------------------------------------------------
function AnaSekmeler() {
  return (
    <Tab.Navigator
      screenOptions={{
        ...baslikAyarlari, // yukarıdaki başlık ayarlarını buraya da kopyala (spread)
        tabBarActiveTintColor: renkler.vurgu, // seçili sekmenin rengi (altın)
        tabBarInactiveTintColor: renkler.ikincilYazi, // seçili olmayan sekmenin rengi (soluk beyaz)
        tabBarStyle: { backgroundColor: renkler.kart, borderTopWidth: 0 }, // sekme çubuğunun arka planı
      }}
    >
      <Tab.Screen
        name="KarakterlerSekmesi"
        component={KarakterlerStack} // bu sekmenin içinde bir Stack var
        options={{
          title: 'Karakterler',
          // headerShown: false -> Tab'ın başlığını gizle. Yoksa Stack'in başlığıyla birlikte
          // üst üste iki başlık çıkardı.
          headerShown: false,
          // tabBarIcon: sekme simgesini çizen fonksiyon. color ve size'ı React Navigation verir.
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

// ---------------------------------------------------------------------
// En dış katman. "export default" sayesinde Expo uygulamayı buradan başlatır.
// ---------------------------------------------------------------------
export default function App() {
  return (
    // OyunProvider en dışta: içindeki BÜTÜN ekranlar karakter verisine ve takıma ulaşabilir
    <OyunProvider>
      <NavigationContainer>
        {/* Koyu tema olduğu için telefonun üst çubuğundaki saat/pil beyaz olsun */}
        <StatusBar style="light" />
        {/* headerShown: false -> Karşılama ekranında başlık çubuğu olmasın */}
        <AnaStack.Navigator screenOptions={{ headerShown: false }}>
          <AnaStack.Screen name="Karsilama" component={KarsilamaEkrani} />
          {/* "Ana" ekranının içinde sekmeler var. Karşılama'daki buton navigate('Ana') ile buraya gelir. */}
          <AnaStack.Screen name="Ana" component={AnaSekmeler} />
        </AnaStack.Navigator>
      </NavigationContainer>
    </OyunProvider>
  );
}
