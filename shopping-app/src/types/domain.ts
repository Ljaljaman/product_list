export type Unit = 'шт' | 'кг' | 'г' | 'л' | 'мл' | 'уп';

export interface ListItem {
  id: string;
  title: string;
  quantityValue?: number;
  unit?: Unit;
  isChecked: boolean;
  plannedPrice?: number;
  notes?: string;
}

export interface ShoppingList {
  id: string;
  title: string;
  createdAt: number;
  items: ListItem[];
}