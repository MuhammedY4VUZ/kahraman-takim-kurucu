import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL =
  'https://gist.githubusercontent.com/canmese/b342a0ac9755ad2637aeee42aef67dbb/raw/0f9ac3a7be53c31afcbfe51e56e200b13a944821/game-data.json';

// KİŞİSEL KURAL: öğrenci numaramın son hanesi 1
// Tabloya göre: kapasite 3, ağırlıklı stat power
export const TAKIM_KAPASITESI = 3;
export const AGIRLIKLI_STAT = 'power';

// AsyncStorage'da takımın kaydedildiği anahtar
const TAKIM_ANAHTARI = 'kahraman-takimi';

const OyunContext = createContext();

export function OyunProvider({ children }) {
  // --- Karakter verisi ---
  const [karakterler, setKarakterler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);

  // --- Takım verisi: takımdaki karakterlerin sadece id'leri tutulur ---
  const [takim, setTakim] = useState([]);
  const [takimYuklendi, setTakimYuklendi] = useState(false);

  // Veri uygulama açılınca YALNIZCA BİR KEZ çekilir ([] sayesinde)
  useEffect(() => {
    async function veriyiCek() {
      try {
        const cevap = await fetch(API_URL);
        if (!cevap.ok) {
          throw new Error('Sunucu hatası');
        }
        const veri = await cevap.json();
        setKarakterler(veri);
      } catch (e) {
        setHata('Karakterler yüklenemedi. İnternet bağlantını kontrol et.');
      } finally {
        setYukleniyor(false);
      }
    }
    veriyiCek();
  }, []);

  // Uygulama açılınca kayıtlı takımı AsyncStorage'dan oku
  useEffect(() => {
    async function takimiOku() {
      try {
        const kayit = await AsyncStorage.getItem(TAKIM_ANAHTARI);
        if (kayit !== null) {
          setTakim(JSON.parse(kayit));
        }
      } catch (e) {
        // Okunamazsa takım boş başlar
      } finally {
        setTakimYuklendi(true);
      }
    }
    takimiOku();
  }, []);

  // Takım her değiştiğinde AsyncStorage'a kaydet (uygulama kapanınca kaybolmasın)
  useEffect(() => {
    if (takimYuklendi) {
      AsyncStorage.setItem(TAKIM_ANAHTARI, JSON.stringify(takim));
    }
  }, [takim, takimYuklendi]);

  // --- Takım fonksiyonları ---
  function takimdaMi(id) {
    return takim.includes(id);
  }

  function takimDoluMu() {
    return takim.length >= TAKIM_KAPASITESI;
  }

  function takimaEkle(id) {
    // Aynı karakter iki kez eklenemez, takım doluysa eklenemez
    if (takimdaMi(id) || takimDoluMu()) {
      return;
    }
    setTakim([...takim, id]);
  }

  function takimdanCikar(id) {
    setTakim(takim.filter((t) => t !== id));
  }

  // Takımdaki karakterlerin tüm bilgileri (id'lerden bulunur)
  const takimKarakterleri = takim
    .map((id) => karakterler.find((k) => k.id === id))
    .filter((k) => k !== undefined);

  // TAKIM PUANI = dört stat toplamı + ağırlıklı stat (power) bir kez daha
  // Örnek: Aelthos + Lyra + Ignis -> 710 + 235 = 945
  const takimPuani = takimKarakterleri.reduce((toplam, k) => {
    const dortStat = k.stats.power + k.stats.defense + k.stats.magic + k.stats.speed;
    return toplam + dortStat + k.stats[AGIRLIKLI_STAT];
  }, 0);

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

// Ekranlardan veriye kolayca ulaşmak için
export function useOyun() {
  return useContext(OyunContext);
}
