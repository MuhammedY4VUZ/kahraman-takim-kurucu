// =====================================================================
// context/OyunContext.js: Uygulamanın ORTAK VERİ DEPOSU (Context API)
// =====================================================================
// Burada 2 şey tutulur ve bütün ekranlar buradan okur:
//   1) Karakter verisi: internetten BİR KEZ çekilir (fetch)
//   2) Takım: hangi karakterlerin takımda olduğu (AsyncStorage'a da kaydedilir)
// Neden Context? Liste, Detay ve Takımım ekranlarının hepsi aynı veriye ihtiyaç
// duyuyor. Veri tek yerde durunca her ekran tekrar internete gitmek zorunda kalmaz.
// =====================================================================

// React'ten kullandığımız 4 şey:
//   createContext: depoyu oluşturur
//   useContext:    ekranların depoya ulaşmasını sağlar
//   useEffect:     ekran açılınca bir kez çalışacak işler için (veri çekme, kayıt okuma)
//   useState:      değişince ekranı yeniden çizen değişkenler
import { createContext, useContext, useEffect, useState } from 'react';

// AsyncStorage: telefona kalıcı kayıt. Uygulama kapanınca bile silinmez.
import AsyncStorage from '@react-native-async-storage/async-storage';

// Hocanın verdiği karakter verisinin adresi (GitHub Gist'te JSON dosyası)
const API_URL =
  'https://gist.githubusercontent.com/canmese/b342a0ac9755ad2637aeee42aef67dbb/raw/0f9ac3a7be53c31afcbfe51e56e200b13a944821/game-data.json';

// KİŞİSEL KURAL: öğrenci numaramın son hanesi 1
// Tabloya göre: kapasite 3, ağırlıklı stat power
// "export" ettik ki Detay ve Takımım ekranları da bu sayıları kullanabilsin.
export const TAKIM_KAPASITESI = 3;
export const AGIRLIKLI_STAT = 'power';

// AsyncStorage'da takımın kaydedildiği anahtar (kaydın "adı")
const TAKIM_ANAHTARI = 'kahraman-takimi';

// Depoyu oluşturuyoruz. İçi aşağıdaki OyunProvider'da doldurulacak.
const OyunContext = createContext();

// OyunProvider: App.js'te bütün uygulamayı saran component.
// children = içine konan her şey (yani bütün navigasyon ve ekranlar)
export function OyunProvider({ children }) {
  // --- Karakter verisi ---
  const [karakterler, setKarakterler] = useState([]); // gelen karakter listesi (başta boş)
  const [yukleniyor, setYukleniyor] = useState(true); // veri hâlâ geliyor mu? (başta evet)
  const [hata, setHata] = useState(null); // hata mesajı (yoksa null)

  // --- Takım verisi: takımdaki karakterlerin sadece id'leri tutulur ---
  // Örnek: [1, 2, 3] -> Aelthos, Lyra, Ignis takımda.
  // Tüm karakteri değil sadece id'yi tutuyoruz: bilgiler zaten karakterler listesinde var.
  const [takim, setTakim] = useState([]);
  // Kayıtlı takım okunmadan kaydetmeye başlamayalım diye bir bayrak (aşağıda açıklandı)
  const [takimYuklendi, setTakimYuklendi] = useState(false);

  // -------------------------------------------------------------------
  // 1) VERİYİ ÇEK: useEffect + fetch
  // Sondaki [] (boş bağımlılık dizisi) sayesinde bu kod SADECE uygulama ilk açıldığında
  // BİR KEZ çalışır. [] silinirse her yeniden çizimde tekrar istek atar ve sonsuz döngü olur.
  // -------------------------------------------------------------------
  useEffect(() => {
    // useEffect'in içine doğrudan async yazılamadığı için içeride async bir fonksiyon tanımlayıp çağırıyoruz
    async function veriyiCek() {
      try {
        const cevap = await fetch(API_URL); // GET isteği at, cevabı bekle
        if (!cevap.ok) {
          // cevap.ok false ise sunucu hata döndürmüş demektir (örn. 404). catch'e düşsün diye hata fırlatıyoruz.
          throw new Error('Sunucu hatası');
        }
        const veri = await cevap.json(); // gelen metni JavaScript dizisine çevir
        setKarakterler(veri); // diziyi state'e koy -> ekranlar yeniden çizilir
      } catch (e) {
        // try içinde herhangi bir hata olursa buraya gelir (internet yoksa, sunucu hatası vb.)
        setHata('Karakterler yüklenemedi. İnternet bağlantını kontrol et.');
      } finally {
        // finally her durumda çalışır (başarılı da olsa hatalı da olsa): yükleniyor'u kapat
        setYukleniyor(false);
      }
    }
    veriyiCek();
  }, []);

  // -------------------------------------------------------------------
  // 2) KAYITLI TAKIMI OKU: uygulama açılınca AsyncStorage'dan
  // -------------------------------------------------------------------
  useEffect(() => {
    async function takimiOku() {
      try {
        const kayit = await AsyncStorage.getItem(TAKIM_ANAHTARI); // kayıt metin olarak gelir, örn. "[1,2,3]"
        if (kayit !== null) {
          // null değilse daha önce kaydedilmiş bir takım var
          setTakim(JSON.parse(kayit)); // metni tekrar diziye çevir: "[1,2,3]" -> [1, 2, 3]
        }
      } catch (e) {
        // Okunamazsa takım boş başlar
      } finally {
        setTakimYuklendi(true); // okuma bitti, artık kaydetmeye başlayabiliriz
      }
    }
    takimiOku();
  }, []);

  // -------------------------------------------------------------------
  // 3) TAKIMI KAYDET: takım her değiştiğinde AsyncStorage'a yaz
  // [takim, takimYuklendi] -> bu ikisinden biri değişince çalışır.
  // takimYuklendi kontrolü: okuma bitmeden boş takımı kaydedip eski kaydı silmeyelim diye.
  // -------------------------------------------------------------------
  useEffect(() => {
    if (takimYuklendi) {
      // AsyncStorage sadece metin saklar, o yüzden diziyi metne çeviriyoruz: [1, 2] -> "[1,2]"
      AsyncStorage.setItem(TAKIM_ANAHTARI, JSON.stringify(takim));
    }
  }, [takim, takimYuklendi]);

  // -------------------------------------------------------------------
  // TAKIM FONKSİYONLARI: ekranlar bunları çağırır
  // -------------------------------------------------------------------

  // Bu karakter takımda mı? (includes: dizide bu id var mı?)
  function takimdaMi(id) {
    return takim.includes(id);
  }

  // Takım dolu mu? (3 kişi olduysa dolu)
  function takimDoluMu() {
    return takim.length >= TAKIM_KAPASITESI;
  }

  // Takıma ekle
  function takimaEkle(id) {
    // KURAL: aynı karakter iki kez eklenemez, takım doluysa eklenemez -> fonksiyondan çık
    if (takimdaMi(id) || takimDoluMu()) {
      return;
    }
    // Eski diziyi değiştirmeden, sonuna id eklenmiş YENİ bir dizi oluşturuyoruz (spread ...)
    setTakim([...takim, id]);
  }

  // Takımdan çıkar: filter ile bu id dışındakileri tut -> o karakter listeden çıkar
  function takimdanCikar(id) {
    setTakim(takim.filter((t) => t !== id));
  }

  // Takımdaki karakterlerin tüm bilgileri.
  // map: her id için karakterler listesinden o karakteri bul (find)
  // filter: veri henüz gelmediyse bulunamayanları (undefined) at
  const takimKarakterleri = takim
    .map((id) => karakterler.find((k) => k.id === id))
    .filter((k) => k !== undefined);

  // TAKIM PUANI = dört stat toplamı + ağırlıklı stat (power) bir kez daha
  // reduce: diziyi tek bir sayıya indirger. toplam 0'dan başlar, her karakterin puanı eklenir.
  // Örnek: Aelthos + Lyra + Ignis -> 710 + 235 = 945
  const takimPuani = takimKarakterleri.reduce((toplam, k) => {
    const dortStat = k.stats.power + k.stats.defense + k.stats.magic + k.stats.speed;
    // k.stats[AGIRLIKLI_STAT] = k.stats['power'] = k.stats.power
    return toplam + dortStat + k.stats[AGIRLIKLI_STAT];
  }, 0);

  // Depoya koyduğumuz her şey (value). Ekranlar useOyun() ile bunlara ulaşır.
  return (
    <OyunContext.Provider
      value={{
        karakterler,
        yukleniyor,
        hata,
        takim,
        takimKarakterleri,
        takimPuani,
        takimdaMi,
        takimDoluMu,
        takimaEkle,
        takimdanCikar,
      }}
    >
      {children}
    </OyunContext.Provider>
  );
}

// Ekranlardan veriye kolayca ulaşmak için kısayol.
// Kullanımı: const { karakterler, takimaEkle } = useOyun();
export function useOyun() {
  return useContext(OyunContext);
}
