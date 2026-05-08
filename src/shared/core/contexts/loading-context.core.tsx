import { createContext, useContext } from "react";

// Thêm vào cuối file
export interface ILoadingContext {
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

export const LoadingContextCore = createContext<ILoadingContext | null>(null);

export function useLoadingContextCore() {
  const context = useContext(LoadingContextCore);
  if (!context) {
    throw new Error("useLoadingContextCore must be used within LoadingProvider");
  }
  return context;
}
