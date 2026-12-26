"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { BRAND } from "@/config/brand";
import type {
  BagItem,
  BlendDraft,
  BottleOption,
  CatalogProduct,
  CustomBlend,
  DiscoveryTrioSlot,
  GiftBoxItem,
  Note,
  NoteTier,
  ReferenceFragrance,
  VaultFormula,
} from "@/types/fragrance";

const STORAGE_KEYS = {
  DRAFT: "atelier_s_blend_draft_v1",
  BAG: "atelier_s_shopping_bag_v1",
  TRIO: "atelier_s_discovery_trio_v1",
} as const;

const DEFAULT_DRAFT: BlendDraft = {
  customName: "",
  dedicationLine: "",
  bottleId: "bottle-apothecary-50",
  topNoteIds: [],
  heartNoteIds: [],
  baseNoteIds: [],
  inspiredById: null,
};

const EMPTY_BAG: BagItem[] = [];
const EMPTY_TRIO: DiscoveryTrioSlot[] = [];

// Referentially cached external-store listeners for hydration-safe localStorage sync
type Listener = () => void;
const listeners = new Set<Listener>();

function emitStorageChange() {
  listeners.forEach((listener) => listener());
}

function subscribeStorage(listener: Listener): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (
      event.key === null ||
      event.key === STORAGE_KEYS.DRAFT ||
      event.key === STORAGE_KEYS.BAG ||
      event.key === STORAGE_KEYS.TRIO
    ) {
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

let cachedDraftRaw: string | null | undefined;
let cachedDraftValue: BlendDraft = DEFAULT_DRAFT;

function getDraftSnapshot(): BlendDraft {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.DRAFT);
    if (raw === cachedDraftRaw) return cachedDraftValue;
    cachedDraftRaw = raw;
    if (!raw) {
      cachedDraftValue = DEFAULT_DRAFT;
      return cachedDraftValue;
    }
    const parsed = JSON.parse(raw) as Partial<BlendDraft>;
    cachedDraftValue = {
      customName:
        typeof parsed.customName === "string"
          ? parsed.customName.slice(0, BRAND.maxCustomNameLength)
          : "",
      dedicationLine:
        typeof parsed.dedicationLine === "string"
          ? parsed.dedicationLine.slice(0, BRAND.maxDedicationLength)
          : "",
      bottleId:
        typeof parsed.bottleId === "string"
          ? parsed.bottleId
          : DEFAULT_DRAFT.bottleId,
      topNoteIds: Array.isArray(parsed.topNoteIds)
        ? parsed.topNoteIds.slice(0, BRAND.maxNotesPerTier)
        : [],
      heartNoteIds: Array.isArray(parsed.heartNoteIds)
        ? parsed.heartNoteIds.slice(0, BRAND.maxNotesPerTier)
        : [],
      baseNoteIds: Array.isArray(parsed.baseNoteIds)
        ? parsed.baseNoteIds.slice(0, BRAND.maxNotesPerTier)
        : [],
      inspiredById:
        typeof parsed.inspiredById === "string" ? parsed.inspiredById : null,
    };
    return cachedDraftValue;
  } catch {
    return DEFAULT_DRAFT;
  }
}

function getDraftServerSnapshot(): BlendDraft {
  return DEFAULT_DRAFT;
}

function writeDraft(updater: (prev: BlendDraft) => BlendDraft) {
  const next = updater(getDraftSnapshot());
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEYS.DRAFT, serialized);
    cachedDraftRaw = serialized;
    cachedDraftValue = next;
  } catch {
    cachedDraftValue = next;
  }
  emitStorageChange();
}

let cachedBagRaw: string | null | undefined;
let cachedBagValue: BagItem[] = EMPTY_BAG;

function getBagSnapshot(): BagItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.BAG);
    if (raw === cachedBagRaw) return cachedBagValue;
    cachedBagRaw = raw;
    if (!raw) {
      cachedBagValue = EMPTY_BAG;
      return cachedBagValue;
    }
    const parsed = JSON.parse(raw) as BagItem[];
    cachedBagValue = Array.isArray(parsed) ? parsed : EMPTY_BAG;
    return cachedBagValue;
  } catch {
    return EMPTY_BAG;
  }
}

function getBagServerSnapshot(): BagItem[] {
  return EMPTY_BAG;
}

function writeBag(updater: (prev: BagItem[]) => BagItem[]) {
  const next = updater(getBagSnapshot());
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEYS.BAG, serialized);
    cachedBagRaw = serialized;
    cachedBagValue = next;
  } catch {
    cachedBagValue = next;
  }
  emitStorageChange();
}

let cachedTrioRaw: string | null | undefined;
let cachedTrioValue: DiscoveryTrioSlot[] = EMPTY_TRIO;

function getTrioSnapshot(): DiscoveryTrioSlot[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.TRIO);
    if (raw === cachedTrioRaw) return cachedTrioValue;
    cachedTrioRaw = raw;
    if (!raw) {
      cachedTrioValue = EMPTY_TRIO;
      return cachedTrioValue;
    }
    const parsed = JSON.parse(raw) as DiscoveryTrioSlot[];
    cachedTrioValue = Array.isArray(parsed)
      ? parsed.slice(0, BRAND.discoveryTrioMaxSlots)
      : EMPTY_TRIO;
    return cachedTrioValue;
  } catch {
    return EMPTY_TRIO;
  }
}

function getTrioServerSnapshot(): DiscoveryTrioSlot[] {
  return EMPTY_TRIO;
}

function writeTrio(updater: (prev: DiscoveryTrioSlot[]) => DiscoveryTrioSlot[]) {
  const next = updater(getTrioSnapshot()).slice(0, BRAND.discoveryTrioMaxSlots);
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEYS.TRIO, serialized);
    cachedTrioRaw = serialized;
    cachedTrioValue = next;
  } catch {
    cachedTrioValue = next;
  }
  emitStorageChange();
}

interface ToggleNoteResult {
  added: boolean;
  limitReached: boolean;
  tier: NoteTier;
}

export interface LoadFormulaPayload {
  topNoteIds: string[];
  heartNoteIds: string[];
  baseNoteIds: string[];
  bottleId?: string;
  customName?: string;
  dedicationLine?: string;
  inspiredById?: string | null;
}

interface AtelierContextValue {
  draft: BlendDraft;
  bagItems: BagItem[];
  trioSlots: DiscoveryTrioSlot[];
  bagCount: number;
  bagSubtotalCents: number;
  isBagOpen: boolean;
  toastMessage: string | null;
  openBag: () => void;
  closeBag: () => void;
  showToast: (message: string) => void;
  dismissToast: () => void;
  toggleNote: (note: Note) => ToggleNoteResult;
  removeNoteById: (noteId: string, tier: NoteTier) => void;
  setBottleId: (bottleId: string) => void;
  setCustomName: (name: string) => void;
  setDedicationLine: (line: string) => void;
  loadReferenceAccord: (reference: ReferenceFragrance) => void;
  loadCustomFormula: (payload: LoadFormulaPayload, toastText?: string) => void;
  resetBlend: () => void;
  saveDraftToTrio: (allNotes: Note[]) => boolean;
  removeTrioSlot: (slotId: string) => void;
  clearTrio: () => void;
  addDiscoveryTrioToBag: () => void;
  addCustomBlendToBag: (bottle: BottleOption, allNotes: Note[]) => void;
  addVaultRefillToBag: (
    formula: VaultFormula,
    bottle: BottleOption,
    allNotes: Note[]
  ) => void;
  addGiftBoxToBag: (options: {
    recipientName?: string;
    giftNote?: string;
  }) => void;
  addCatalogProductToBag: (product: CatalogProduct) => void;
  updateBagQuantity: (itemId: string, delta: number) => void;
  removeBagItem: (itemId: string) => void;
}

const AtelierContext = createContext<AtelierContextValue | null>(null);

function getTierKey(
  tier: NoteTier
): "topNoteIds" | "heartNoteIds" | "baseNoteIds" {
  if (tier === "top") return "topNoteIds";
  if (tier === "heart") return "heartNoteIds";
  return "baseNoteIds";
}

function resolveNoteNames(
  ids: { top: string[]; heart: string[]; base: string[] },
  allNotes: Note[]
) {
  const noteMap = new Map(allNotes.map((n) => [n.id, n.name]));
  return {
    top: ids.top
      .map((id) => noteMap.get(id))
      .filter((v): v is string => Boolean(v)),
    heart: ids.heart
      .map((id) => noteMap.get(id))
      .filter((v): v is string => Boolean(v)),
    base: ids.base
      .map((id) => noteMap.get(id))
      .filter((v): v is string => Boolean(v)),
  };
}

export function AtelierProvider({ children }: { children: React.ReactNode }) {
  const draft = useSyncExternalStore(
    subscribeStorage,
    getDraftSnapshot,
    getDraftServerSnapshot
  );
  const bagItems = useSyncExternalStore(
    subscribeStorage,
    getBagSnapshot,
    getBagServerSnapshot
  );
  const trioSlots = useSyncExternalStore(
    subscribeStorage,
    getTrioSnapshot,
    getTrioServerSnapshot
  );

  const [isBagOpen, setIsBagOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToastMessage(message);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3800);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToastMessage(null);
  }, []);

  const openBag = useCallback(() => setIsBagOpen(true), []);
  const closeBag = useCallback(() => setIsBagOpen(false), []);

  const toggleNote = useCallback(
    (note: Note): ToggleNoteResult => {
      const key = getTierKey(note.tier);
      const currentIds = draft[key];

      if (currentIds.includes(note.id)) {
        writeDraft((prev) => ({
          ...prev,
          [key]: prev[key].filter((id) => id !== note.id),
        }));
        return { added: false, limitReached: false, tier: note.tier };
      }

      if (currentIds.length >= BRAND.maxNotesPerTier) {
        return { added: false, limitReached: true, tier: note.tier };
      }

      writeDraft((prev) => {
        if (
          prev[key].includes(note.id) ||
          prev[key].length >= BRAND.maxNotesPerTier
        ) {
          return prev;
        }
        return {
          ...prev,
          [key]: [...prev[key], note.id],
        };
      });
      return { added: true, limitReached: false, tier: note.tier };
    },
    [draft]
  );

  const removeNoteById = useCallback((noteId: string, tier: NoteTier) => {
    const key = getTierKey(tier);
    writeDraft((prev) => ({
      ...prev,
      [key]: prev[key].filter((id) => id !== noteId),
    }));
  }, []);

  const setBottleId = useCallback((bottleId: string) => {
    writeDraft((prev) => ({ ...prev, bottleId }));
  }, []);

  const setCustomName = useCallback((name: string) => {
    writeDraft((prev) => ({
      ...prev,
      customName: name.slice(0, BRAND.maxCustomNameLength),
    }));
  }, []);

  const setDedicationLine = useCallback((line: string) => {
    writeDraft((prev) => ({
      ...prev,
      dedicationLine: line.slice(0, BRAND.maxDedicationLength),
    }));
  }, []);

  const loadReferenceAccord = useCallback(
    (reference: ReferenceFragrance) => {
      writeDraft((prev) => ({
        ...prev,
        topNoteIds: reference.mappedNoteIds.top.slice(0, BRAND.maxNotesPerTier),
        heartNoteIds: reference.mappedNoteIds.heart.slice(
          0,
          BRAND.maxNotesPerTier
        ),
        baseNoteIds: reference.mappedNoteIds.base.slice(
          0,
          BRAND.maxNotesPerTier
        ),
        inspiredById: reference.id,
      }));
      showToast("Accord loaded — customize to make it yours.");
    },
    [showToast]
  );

  const loadCustomFormula = useCallback(
    (payload: LoadFormulaPayload, toastText?: string) => {
      writeDraft((prev) => ({
        customName:
          payload.customName !== undefined
            ? payload.customName.slice(0, BRAND.maxCustomNameLength)
            : prev.customName,
        dedicationLine:
          payload.dedicationLine !== undefined
            ? payload.dedicationLine.slice(0, BRAND.maxDedicationLength)
            : prev.dedicationLine,
        bottleId: payload.bottleId ?? prev.bottleId,
        topNoteIds: payload.topNoteIds.slice(0, BRAND.maxNotesPerTier),
        heartNoteIds: payload.heartNoteIds.slice(0, BRAND.maxNotesPerTier),
        baseNoteIds: payload.baseNoteIds.slice(0, BRAND.maxNotesPerTier),
        inspiredById:
          payload.inspiredById !== undefined ? payload.inspiredById : null,
      }));
      if (toastText) {
        showToast(toastText);
      }
    },
    [showToast]
  );

  const resetBlend = useCallback(() => {
    writeDraft((prev) => ({
      ...DEFAULT_DRAFT,
      bottleId: prev.bottleId,
    }));
    showToast("Formula cleared.");
  }, [showToast]);

  const saveDraftToTrio = useCallback(
    (allNotes: Note[]): boolean => {
      const currentDraft = getDraftSnapshot();
      const total =
        currentDraft.topNoteIds.length +
        currentDraft.heartNoteIds.length +
        currentDraft.baseNoteIds.length;

      if (total === 0) {
        showToast("Select at least 1 note before saving to your Discovery Trio.");
        return false;
      }

      const currentSlots = getTrioSnapshot();
      if (currentSlots.length >= BRAND.discoveryTrioMaxSlots) {
        showToast(
          "Your Discovery Trio is full (3/3). Add it to your bag or remove a slot."
        );
        return false;
      }

      const nextIndex = currentSlots.length + 1;
      const customName = (
        currentDraft.customName.trim() || `STUDY NO. 0${nextIndex}`
      ).toUpperCase();
      const dedicationLine = currentDraft.dedicationLine.trim()
        ? currentDraft.dedicationLine.trim().toUpperCase()
        : undefined;

      const blend: CustomBlend = {
        id: `trio-blend-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        customName,
        dedicationLine,
        bottleId: currentDraft.bottleId,
        topNoteIds: [...currentDraft.topNoteIds],
        heartNoteIds: [...currentDraft.heartNoteIds],
        baseNoteIds: [...currentDraft.baseNoteIds],
        createdAt: new Date().toISOString(),
      };

      const slot: DiscoveryTrioSlot = {
        slotId: `slot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        blend,
        noteNames: resolveNoteNames(
          {
            top: currentDraft.topNoteIds,
            heart: currentDraft.heartNoteIds,
            base: currentDraft.baseNoteIds,
          },
          allNotes
        ),
      };

      writeTrio((prev) => [...prev, slot]);
      showToast(
        `"${customName}" saved to Discovery Trio (${nextIndex}/${BRAND.discoveryTrioMaxSlots}).`
      );
      return true;
    },
    [showToast]
  );

  const removeTrioSlot = useCallback((slotId: string) => {
    writeTrio((prev) => prev.filter((slot) => slot.slotId !== slotId));
  }, []);

  const clearTrio = useCallback(() => {
    writeTrio(() => []);
  }, []);

  const addDiscoveryTrioToBag = useCallback(() => {
    const currentSlots = getTrioSnapshot();
    if (currentSlots.length < BRAND.discoveryTrioMaxSlots) {
      showToast("Fill all 3 sample slots to add your Discovery Trio.");
      return;
    }

    const trioId = `trio-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const newItem: BagItem = {
      kind: "trio",
      id: trioId,
      quantity: 1,
      unitPriceCents: BRAND.discoveryTrioPriceCents,
      trio: {
        id: trioId,
        slots: [...currentSlots],
        priceCents: BRAND.discoveryTrioPriceCents,
        creditValueCents: BRAND.discoveryTrioCreditCents,
      },
    };

    writeBag((prev) => [newItem, ...prev]);
    writeTrio(() => []);
    setIsBagOpen(true);
    showToast("Custom Discovery Trio (3 × 5mL) added to your bag.");
  }, [showToast]);

  const addCustomBlendToBag = useCallback(
    (bottle: BottleOption, allNotes: Note[]) => {
      const currentDraft = getDraftSnapshot();
      const trimmedName =
        currentDraft.customName.trim() || BRAND.defaultCustomName;
      const trimmedDedication =
        currentDraft.dedicationLine.trim() || undefined;

      const blend: CustomBlend = {
        id: `blend-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        customName: trimmedName.toUpperCase(),
        dedicationLine: trimmedDedication
          ? trimmedDedication.toUpperCase()
          : undefined,
        bottleId: bottle.id,
        topNoteIds: [...currentDraft.topNoteIds],
        heartNoteIds: [...currentDraft.heartNoteIds],
        baseNoteIds: [...currentDraft.baseNoteIds],
        createdAt: new Date().toISOString(),
      };

      const newItem: BagItem = {
        kind: "custom",
        id: blend.id,
        quantity: 1,
        unitPriceCents: bottle.priceCents,
        blend,
        bottleName: bottle.name,
        bottleShape: bottle.shape,
        volumeMl: bottle.volumeMl,
        noteNames: resolveNoteNames(
          {
            top: currentDraft.topNoteIds,
            heart: currentDraft.heartNoteIds,
            base: currentDraft.baseNoteIds,
          },
          allNotes
        ),
      };

      writeBag((prev) => [newItem, ...prev]);
      setIsBagOpen(true);
      showToast(`"${blend.customName}" added to your bag.`);
    },
    [showToast]
  );

  const addVaultRefillToBag = useCallback(
    (formula: VaultFormula, bottle: BottleOption, allNotes: Note[]) => {
      const discountedCents = Math.round(
        bottle.priceCents * (1 - BRAND.refillDiscountRate)
      );
      const blend: CustomBlend = {
        id: `refill-${formula.code}-${Date.now()}`,
        customName: formula.customName.toUpperCase(),
        dedicationLine: formula.dedicationLine?.toUpperCase(),
        bottleId: bottle.id,
        topNoteIds: [...formula.topNoteIds],
        heartNoteIds: [...formula.heartNoteIds],
        baseNoteIds: [...formula.baseNoteIds],
        createdAt: new Date().toISOString(),
      };

      const newItem: BagItem = {
        kind: "custom",
        id: blend.id,
        quantity: 1,
        unitPriceCents: discountedCents,
        originalUnitPriceCents: bottle.priceCents,
        isRefill: true,
        blend,
        bottleName: bottle.name,
        bottleShape: bottle.shape,
        volumeMl: bottle.volumeMl,
        noteNames: resolveNoteNames(
          {
            top: formula.topNoteIds,
            heart: formula.heartNoteIds,
            base: formula.baseNoteIds,
          },
          allNotes
        ),
      };

      writeBag((prev) => [newItem, ...prev]);
      setIsBagOpen(true);
      showToast(`Refill for "${formula.customName}" (15% off) added to your bag.`);
    },
    [showToast]
  );

  const addGiftBoxToBag = useCallback(
    (options: { recipientName?: string; giftNote?: string }) => {
      const giftId = `gift-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const giftBox: GiftBoxItem = {
        id: giftId,
        name: "GIFT-A-BLEND EXPERIENCE BOX",
        subtitle: "50ML Custom Fragrance Voucher & Keepsake Box",
        recipientName: options.recipientName?.trim() || undefined,
        giftNote: options.giftNote?.trim() || undefined,
        voucherVolumeMl: 50,
      };

      const newItem: BagItem = {
        kind: "gift",
        id: giftId,
        quantity: 1,
        unitPriceCents: BRAND.giftBoxPriceCents,
        giftBox,
      };

      writeBag((prev) => [newItem, ...prev]);
      setIsBagOpen(true);
      showToast("Gift-a-Blend Experience Box added to your bag.");
    },
    [showToast]
  );

  const addCatalogProductToBag = useCallback(
    (product: CatalogProduct) => {
      writeBag((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.kind === "catalog" && item.product.id === product.id
        );
        if (existingIndex >= 0) {
          return prev.map((item, idx) =>
            idx === existingIndex
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        const newItem: BagItem = {
          kind: "catalog",
          id: `bag-${product.id}`,
          quantity: 1,
          unitPriceCents: product.priceCents,
          product,
        };
        return [newItem, ...prev];
      });
      setIsBagOpen(true);
      showToast(`${product.name} added to your bag.`);
    },
    [showToast]
  );

  const updateBagQuantity = useCallback((itemId: string, delta: number) => {
    writeBag((prev) =>
      prev
        .map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeBagItem = useCallback((itemId: string) => {
    writeBag((prev) => prev.filter((item) => item.id !== itemId));
  }, []);

  const bagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems]
  );

  const bagSubtotalCents = useMemo(
    () =>
      bagItems.reduce(
        (sum, item) => sum + item.unitPriceCents * item.quantity,
        0
      ),
    [bagItems]
  );

  const value = useMemo<AtelierContextValue>(
    () => ({
      draft,
      bagItems,
      trioSlots,
      bagCount,
      bagSubtotalCents,
      isBagOpen,
      toastMessage,
      openBag,
      closeBag,
      showToast,
      dismissToast,
      toggleNote,
      removeNoteById,
      setBottleId,
      setCustomName,
      setDedicationLine,
      loadReferenceAccord,
      loadCustomFormula,
      resetBlend,
      saveDraftToTrio,
      removeTrioSlot,
      clearTrio,
      addDiscoveryTrioToBag,
      addCustomBlendToBag,
      addVaultRefillToBag,
      addGiftBoxToBag,
      addCatalogProductToBag,
      updateBagQuantity,
      removeBagItem,
    }),
    [
      draft,
      bagItems,
      trioSlots,
      bagCount,
      bagSubtotalCents,
      isBagOpen,
      toastMessage,
      openBag,
      closeBag,
      showToast,
      dismissToast,
      toggleNote,
      removeNoteById,
      setBottleId,
      setCustomName,
      setDedicationLine,
      loadReferenceAccord,
      loadCustomFormula,
      resetBlend,
      saveDraftToTrio,
      removeTrioSlot,
      clearTrio,
      addDiscoveryTrioToBag,
      addCustomBlendToBag,
      addVaultRefillToBag,
      addGiftBoxToBag,
      addCatalogProductToBag,
      updateBagQuantity,
      removeBagItem,
    ]
  );

  return (
    <AtelierContext.Provider value={value}>{children}</AtelierContext.Provider>
  );
}

export function useAtelier() {
  const ctx = useContext(AtelierContext);
  if (!ctx) {
    throw new Error("useAtelier must be used inside AtelierProvider");
  }
  return ctx;
}
