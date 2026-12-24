import { createContext, useContext, useEffect, useState } from 'react';

const API_URL =
  'https://gist.githubusercontent.com/canmese/b342a0ac9755ad2637aeee42aef67dbb/raw/0f9ac3a7be53c31afcbfe51e56e200b13a944821/game-data.json';

const OyunContext = createContext();

export function OyunProvider({ children }) {
  const [karakterler, setKarakterler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);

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

  return (
    <OyunContext.Provider value={{ karakterler, yukleniyor, hata }}>
      {children}
    </OyunContext.Provider>
  );
}

// Ekranlardan veriye kolayca ulaşmak için
export function useOyun() {
  return useContext(OyunContext);
}