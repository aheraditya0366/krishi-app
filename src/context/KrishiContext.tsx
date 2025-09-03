import { createContext, useContext, useEffect, useState } from 'react';
import { initialData } from '../services/data';
import { loadPersistedData, persistData } from '../utils/storage';

type KrishiData = typeof initialData;

type KrishiContextType = {
  data: KrishiData;
  setData: React.Dispatch<React.SetStateAction<KrishiData>>;
};

const KrishiContext = createContext<KrishiContextType | undefined>(undefined);

export const KrishiProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<KrishiData>(() => loadPersistedData(initialData));

  useEffect(() => {
    persistData(data);
  }, [data]);

  return (
    <KrishiContext.Provider value={{ data, setData }}>
      {children}
    </KrishiContext.Provider>
  );
};

export const useKrishi = (): KrishiContextType => {
  const ctx = useContext(KrishiContext);
  if (!ctx) throw new Error('useKrishi must be used within KrishiProvider');
  return ctx;
};


