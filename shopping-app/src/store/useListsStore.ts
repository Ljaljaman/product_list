import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ShoppingList } from '../types/domain';

export interface ListsState {
  lists: ShoppingList[];
  createList: (title: string) => string;
  renameList: (listId: string, title: string) => void;
  deleteList: (listId: string) => void;
  addItem: (listId: string, title: string, quantityValue?: number, unit?: string) => string | null;
  toggleItem: (listId: string, itemId: string) => void;
  removeItem: (listId: string, itemId: string) => void;
  setItemPrice: (listId: string, itemId: string, price: number) => void;
}

function generateId(prefix: string = 'id'): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
}

export const useListsStore = create<ListsState>()(
  persist(
    (set, get) => ({
      lists: [],
      createList: (title: string) => {
        const newList: ShoppingList = {
          id: generateId('list'),
          title: title.trim() || 'Новый список',
          createdAt: Date.now(),
          items: [],
        };
        set({ lists: [newList, ...get().lists] });
        return newList.id;
      },
      renameList: (listId, title) => {
        set({
          lists: get().lists.map(l => (l.id === listId ? { ...l, title } : l)),
        });
      },
      deleteList: (listId) => {
        set({ lists: get().lists.filter(l => l.id !== listId) });
      },
      addItem: (listId, title, quantityValue, unit) => {
        const lists = get().lists.slice();
        const list = lists.find(l => l.id === listId);
        if (!list) return null;
        const newItemId = generateId('item');
        list.items = [
          { id: newItemId, title: title.trim(), quantityValue, unit: unit as any, isChecked: false },
          ...list.items,
        ];
        set({ lists });
        return newItemId;
      },
      toggleItem: (listId, itemId) => {
        set({
          lists: get().lists.map(l =>
            l.id !== listId
              ? l
              : { ...l, items: l.items.map(i => (i.id === itemId ? { ...i, isChecked: !i.isChecked } : i)) }
          ),
        });
      },
      removeItem: (listId, itemId) => {
        set({
          lists: get().lists.map(l =>
            l.id !== listId ? l : { ...l, items: l.items.filter(i => i.id !== itemId) }
          ),
        });
      },
      setItemPrice: (listId, itemId, price) => {
        set({
          lists: get().lists.map(l =>
            l.id !== listId
              ? l
              : {
                  ...l,
                  items: l.items.map(i => (i.id === itemId ? { ...i, plannedPrice: price } : i)),
                }
          ),
        });
      },
    }),
    {
      name: 'shopping-lists-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ lists: state.lists }),
    }
  )
);