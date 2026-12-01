"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { PRODUCTS, ProductItem } from "@/data/catalog";

export interface EnquiryLineItem {
  productId: string;
  qty: number;
}

export interface DetailedEnquiryItem extends EnquiryLineItem {
  product: ProductItem;
}

interface EnquiryContextValue {
  items: EnquiryLineItem[];
  detailedItems: DetailedEnquiryItem[];
  totalCount: number;
  isDrawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  addItem: (productId: string, qty?: number) => void;
  removeItem: (productId: string) => void;
  updateQty: (productId: string, qty: number) => void;
  clearItems: () => void;
  getItemQty: (productId: string) => number;
}

const STORAGE_KEY = "velan_enquiry_basket_v1";
const EMPTY_SNAPSHOT = "[]";
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_SNAPSHOT;
  } catch {
    return EMPTY_SNAPSHOT;
  }
}

function getServerSnapshot(): string {
  return EMPTY_SNAPSHOT;
}

function writeItemsToStorage(nextItems: EnquiryLineItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextItems));
  } catch {
    // Ignore storage errors
  }
  listeners.forEach((cb) => cb());
}

function parseItems(raw: string): EnquiryLineItem[] {
  try {
    const parsed = JSON.parse(raw) as EnquiryLineItem[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        typeof item?.productId === "string" &&
        typeof item?.qty === "number" &&
        item.qty > 0
    );
  } catch {
    return [];
  }
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const rawItems = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
  const items = useMemo(() => parseItems(rawItems), [rawItems]);
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  const addItem = useCallback((productId: string, qty = 1) => {
    const current = parseItems(getSnapshot());
    const existing = current.find((i) => i.productId === productId);
    const next = existing
      ? current.map((i) =>
          i.productId === productId ? { ...i, qty: i.qty + qty } : i
        )
      : [...current, { productId, qty }];
    writeItemsToStorage(next);
  }, []);

  const removeItem = useCallback((productId: string) => {
    const current = parseItems(getSnapshot());
    writeItemsToStorage(current.filter((i) => i.productId !== productId));
  }, []);

  const updateQty = useCallback((productId: string, qty: number) => {
    const current = parseItems(getSnapshot());
    if (qty <= 0) {
      writeItemsToStorage(current.filter((i) => i.productId !== productId));
      return;
    }
    writeItemsToStorage(
      current.map((i) => (i.productId === productId ? { ...i, qty } : i))
    );
  }, []);

  const clearItems = useCallback(() => {
    writeItemsToStorage([]);
  }, []);

  const getItemQty = useCallback(
    (productId: string) =>
      items.find((i) => i.productId === productId)?.qty ?? 0,
    [items]
  );

  const detailedItems = useMemo<DetailedEnquiryItem[]>(() => {
    return items
      .map((line) => {
        const product = PRODUCTS.find((p) => p.id === line.productId);
        return product ? { ...line, product } : null;
      })
      .filter((x): x is DetailedEnquiryItem => x !== null);
  }, [items]);

  const totalCount = useMemo(
    () => items.reduce((acc, item) => acc + item.qty, 0),
    [items]
  );

  const value = useMemo<EnquiryContextValue>(
    () => ({
      items,
      detailedItems,
      totalCount,
      isDrawerOpen,
      setDrawerOpen,
      addItem,
      removeItem,
      updateQty,
      clearItems,
      getItemQty,
    }),
    [
      items,
      detailedItems,
      totalCount,
      isDrawerOpen,
      addItem,
      removeItem,
      updateQty,
      clearItems,
      getItemQty,
    ]
  );

  return (
    <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error("useEnquiry must be used within an EnquiryProvider");
  }
  return ctx;
}
