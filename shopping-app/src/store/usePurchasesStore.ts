import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PurchaseRecord, StoreInfo, BudgetSetting, BudgetPeriodKey } from '../types/purchases';

function generateId(prefix: string = 'id'): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
}

function getCurrentPeriod(): BudgetPeriodKey {
  const now = new Date();
  return { month: now.getMonth() + 1, year: now.getFullYear() };
}

export interface PurchasesState {
  purchases: PurchaseRecord[];
  budgets: Record<string, BudgetSetting>; // key = `${year}-${month}`
  addPurchase: (data: Omit<PurchaseRecord, 'id'>) => string;
  setBudget: (period: BudgetPeriodKey, setting: BudgetSetting) => void;
  getBudget: (period: BudgetPeriodKey) => BudgetSetting | undefined;
}

export const usePurchasesStore = create<PurchasesState>()(
  persist(
    (set, get) => ({
      purchases: [],
      budgets: {},
      addPurchase: (data) => {
        const id = generateId('purchase');
        set({ purchases: [{ ...data, id }, ...get().purchases] });
        return id;
      },
      setBudget: (period, setting) => {
        const key = `${period.year}-${String(period.month).padStart(2, '0')}`;
        set({ budgets: { ...get().budgets, [key]: setting } });
      },
      getBudget: (period) => {
        const key = `${period.year}-${String(period.month).padStart(2, '0')}`;
        return get().budgets[key];
      },
    }),
    {
      name: 'purchases-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({ purchases: s.purchases, budgets: s.budgets }),
    }
  )
);