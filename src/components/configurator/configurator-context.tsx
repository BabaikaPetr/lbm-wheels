"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { MotorcycleModel, Service, Wheel } from "@prisma/client";

export type Catalog = {
  motorcycles: MotorcycleModel[];
  wheels: Wheel[];
  services: Service[];
};

type ConfiguratorContextValue = {
  catalog: Catalog | null;
  loadError: string | null;
  loading: boolean;
  step: number;
  setStep: (s: number) => void;
  next: () => void;
  back: () => void;
  bikeId: string | null;
  setBikeId: (id: string) => void;
  wheelId: string | null;
  setWheelId: (id: string) => void;
  toggleService: (id: string) => void;
  serviceIds: string[];
  selectedBike: MotorcycleModel | undefined;
  selectedWheel: Wheel | undefined;
  selectedServices: Service[];
  totalPrice: number;
  canNext: boolean;
};

const ConfiguratorContext = createContext<ConfiguratorContextValue | null>(
  null,
);

export function ConfiguratorProvider({ children }: { children: React.ReactNode }) {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(0);
  const [bikeId, setBikeId] = useState<string | null>(null);
  const [wheelId, setWheelId] = useState<string | null>(null);
  const [serviceIds, setServiceIds] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/catalog")
      .then((r) => r.json())
      .then((data: Catalog & { error?: string }) => {
        if (cancelled) return;
        if (data.error) setLoadError(data.error);
        else
          setCatalog({
            motorcycles: data.motorcycles ?? [],
            wheels: data.wheels ?? [],
            services: data.services ?? [],
          });
      })
      .catch(() => {
        if (!cancelled) setLoadError("Не удалось загрузить каталог");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const selectedBike = useMemo(
    () => catalog?.motorcycles.find((m) => m.id === bikeId),
    [catalog, bikeId],
  );
  const selectedWheel = useMemo(
    () => catalog?.wheels.find((w) => w.id === wheelId),
    [catalog, wheelId],
  );
  const selectedServices = useMemo(
    () => catalog?.services.filter((s) => serviceIds.includes(s.id)) ?? [],
    [catalog, serviceIds],
  );

  const totalPrice =
    (selectedWheel?.price ?? 0) +
    selectedServices.reduce((a, s) => a + s.price, 0);

  const toggleService = useCallback((id: string) => {
    setServiceIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }, []);

  const canNext = useMemo(() => {
    if (step === 0) return !!bikeId;
    if (step === 1) return !!wheelId;
    return true;
  }, [step, bikeId, wheelId]);

  const next = useCallback(() => {
    setStep((s) => {
      if (s >= 3) return s;
      if (s === 0 && !bikeId) return s;
      if (s === 1 && !wheelId) return s;
      return s + 1;
    });
  }, [bikeId, wheelId]);

  const back = useCallback(() => {
    setStep((s) => (s > 0 ? s - 1 : s));
  }, []);

  const value = useMemo(
    () => ({
      catalog,
      loadError,
      loading,
      step,
      setStep,
      next,
      back,
      bikeId,
      setBikeId,
      wheelId,
      setWheelId,
      toggleService,
      serviceIds,
      selectedBike,
      selectedWheel,
      selectedServices,
      totalPrice,
      canNext,
    }),
    [
      catalog,
      loadError,
      loading,
      step,
      next,
      back,
      bikeId,
      wheelId,
      toggleService,
      serviceIds,
      selectedBike,
      selectedWheel,
      selectedServices,
      totalPrice,
      canNext,
    ],
  );

  return (
    <ConfiguratorContext.Provider value={value}>
      {children}
    </ConfiguratorContext.Provider>
  );
}

export function useConfigurator() {
  const ctx = useContext(ConfiguratorContext);
  if (!ctx) {
    throw new Error("useConfigurator вне ConfiguratorProvider");
  }
  return ctx;
}
