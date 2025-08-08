export interface StoreInfo {
  id: string;
  name: string;
}

export interface PurchaseItemSnapshot {
  title: string;
  quantityValue?: number;
  unit?: string;
  price?: number;
}

export interface PurchaseRecord {
  id: string;
  date: number;
  store?: StoreInfo;
  totalAmount: number;
  currency: string;
  items: PurchaseItemSnapshot[];
}

export interface BudgetPeriodKey {
  month: number; // 1-12
  year: number;
}

export interface BudgetSetting {
  amount: number;
  currency: string;
}