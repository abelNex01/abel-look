import { createContext, useContext, useState, type ReactNode } from "react";

type PreloaderContextType = {
  preloaderDone: boolean;
  setPreloaderDone: (done: boolean) => void;
  isMoving: boolean;
  setIsMoving: (moving: boolean) => void;
};

const PreloaderContext = createContext<PreloaderContextType | undefined>(undefined);

export function PreloaderProvider({ children }: { children: ReactNode }) {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [isMoving, setIsMoving] = useState(false);

  return (
    <PreloaderContext.Provider
      value={{
        preloaderDone,
        setPreloaderDone,
        isMoving,
        setIsMoving,
      }}
    >
      {children}
    </PreloaderContext.Provider>
  );
}

export function usePreloader() {
  const context = useContext(PreloaderContext);
  if (!context) {
    throw new Error("usePreloader must be used within a PreloaderProvider");
  }
  return context;
}

