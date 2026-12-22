"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { getProductById, type Product, type ThreadOption } from "@/data/products";

const STORAGE_KEY = "songket-tenun-rajang:bag:v1";
export const MAX_QUANTITY = 10;

/** What is persisted. Names and prices are always read from the catalogue. */
interface StoredLine {
  productId: string;
  threadId: string;
  quantity: number;
}

export interface BagLine {
  key: string;
  product: Product;
  thread: ThreadOption;
  quantity: number;
}

interface BagContextValue {
  lines: BagLine[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  /** Adds to any matching line and opens the drawer */
  addItem: (productId: string, threadId: string, quantity?: number) => void;
  setQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearBag: () => void;
}

const EMPTY: StoredLine[] = [];
const listeners = new Set<() => void>();
let cache: StoredLine[] | null = null;

const clamp = (n: number) => Math.min(MAX_QUANTITY, Math.max(1, Math.trunc(n)));
const keyOf = (l: StoredLine) => `${l.productId}:${l.threadId}`;

function load(): StoredLine[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return EMPTY;
    return parsed
      .filter(
        (l): l is StoredLine =>
          typeof l?.productId === "string" && typeof l?.threadId === "string" && Number.isFinite(l?.quantity),
      )
      .map((l) => ({ productId: l.productId, threadId: l.threadId, quantity: clamp(l.quantity) }));
  } catch {
    return EMPTY;
  }
}

const read = () => (cache ??= load());

function write(update: (lines: StoredLine[]) => StoredLine[]) {
  cache = update(read());
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
  } catch {
    // storage is full or blocked: the bag still works for this visit
  }
  listeners.forEach((notify) => notify());
}

function onStorage(event: StorageEvent) {
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  cache = null;
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

const BagContext = createContext<BagContextValue | null>(null);

export function BagProvider({ children }: { children: ReactNode }) {
  const stored = useSyncExternalStore(subscribe, read, () => EMPTY);
  const [isOpen, setIsOpen] = useState(false);

  const openBag = useCallback(() => setIsOpen(true), []);
  const closeBag = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((productId: string, threadId: string, quantity = 1) => {
    write((lines) => {
      const key = keyOf({ productId, threadId, quantity });
      return lines.some((l) => keyOf(l) === key)
        ? lines.map((l) => (keyOf(l) === key ? { ...l, quantity: clamp(l.quantity + quantity) } : l))
        : [...lines, { productId, threadId, quantity: clamp(quantity) }];
    });
    setIsOpen(true);
  }, []);

  const setQuantity = useCallback((key: string, quantity: number) => {
    write((lines) => lines.map((l) => (keyOf(l) === key ? { ...l, quantity: clamp(quantity) } : l)));
  }, []);

  const removeItem = useCallback((key: string) => write((lines) => lines.filter((l) => keyOf(l) !== key)), []);
  const clearBag = useCallback(() => write(() => EMPTY), []);

  const value = useMemo(() => {
    // lines whose product or thread has left the catalogue are dropped
    const lines = stored.flatMap((l): BagLine[] => {
      const product = getProductById(l.productId);
      const thread = product?.threads.find((t) => t.id === l.threadId);
      return product && thread ? [{ key: keyOf(l), product, thread, quantity: l.quantity }] : [];
    });
    return {
      lines,
      count: lines.reduce((n, l) => n + l.quantity, 0),
      subtotal: lines.reduce((n, l) => n + l.quantity * l.product.price, 0),
      isOpen,
      openBag,
      closeBag,
      addItem,
      setQuantity,
      removeItem,
      clearBag,
    };
  }, [stored, isOpen, openBag, closeBag, addItem, setQuantity, removeItem, clearBag]);

  return <BagContext value={value}>{children}</BagContext>;
}

export function useBag() {
  const bag = useContext(BagContext);
  if (!bag) throw new Error("useBag must be used inside <BagProvider>");
  return bag;
}
