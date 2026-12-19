import { createContext, useContext } from 'react';

export interface LenisContextValue {
  scrollToTop: () => void;
  scrollToSection: (sectionId: string) => void;
  stopScroll: () => void;
  startScroll: () => void;
}

export const LenisContext = createContext<LenisContextValue>({
  scrollToTop: () => {},
  scrollToSection: () => {},
  stopScroll: () => {},
  startScroll: () => {},
});

export function useLenis() {
  return useContext(LenisContext);
}
