import React, { useMemo, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet, TextInput } from 'react-native';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { useListsStore } from '../store/useListsStore';
import PriceInputModal from '../components/PriceInputModal';
import { usePurchasesStore } from '../store/usePurchasesStore';

export default function ListDetailsScreen() {
  const route = useRoute<RouteProp<{ params: { listId: string } }, 'params'>>();
  const navigation = useNavigation<any>();
  const { listId } = route.params as any;

  const lists = useListsStore(s => s.lists);
  const addItem = useListsStore(s => s.addItem);
  const toggleItem = useListsStore(s => s.toggleItem);
  const removeItem = useListsStore(s => s.removeItem);

  const list = useMemo(() => lists.find(l => l.id === listId), [lists, listId]);

  const [newItemTitle, setNewItemTitle] = useState('');
  const [checkoutVisible, setCheckoutVisible] = useState(false);
  const addPurchase = usePurchasesStore(s => s.addPurchase);

  if (!list) return (
    <View style={styles.container}><Text>Список не найден</Text></View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.addRow}>
        <TextInput
          placeholder="Добавить товар"
          value={newItemTitle}
          onChangeText={setNewItemTitle}
          style={styles.input}
        />
        <Pressable
          style={styles.addBtn}
          onPress={() => {
            if (!newItemTitle.trim()) return;
            addItem(list.id, newItemTitle.trim());
            setNewItemTitle('');
          }}
        >
          <Text style={{ color: 'white' }}>Добавить</Text>
        </Pressable>
        <Pressable style={styles.scanBtn} onPress={() => navigation.navigate('Scanner', { listId: list.id })}>
          <Text style={{ color: 'white' }}>Сканер</Text>
        </Pressable>
      </View>

      <FlatList
        data={list.items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <Pressable onPress={() => toggleItem(list.id, item.id)} style={[styles.checkbox, item.isChecked && styles.checkboxOn]} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.itemTitle, item.isChecked && { textDecorationLine: 'line-through', color: '#999' }]}>{item.title}</Text>
            </View>
            <Pressable onPress={() => removeItem(list.id, item.id)} style={styles.removeBtn}>
              <Text style={{ color: 'white' }}>Удалить</Text>
            </Pressable>
          </View>
        )}
        ListEmptyComponent={<Text style={{ color: '#666', textAlign: 'center', marginTop: 20 }}>Список пуст</Text>}
      />
      <View style={styles.checkoutBar}>
        <Pressable style={styles.checkoutBtn} onPress={() => setCheckoutVisible(true)}>
          <Text style={{ color: 'white', fontWeight: '700' }}>Оформить покупку</Text>
        </Pressable>
      </View>
      <PriceInputModal
        visible={checkoutVisible}
        onClose={() => setCheckoutVisible(false)}
        onSubmit={(totalAmount, storeName) => {
          const itemsSnapshot = list.items.filter(i => i.isChecked).map(i => ({
            title: i.title,
            quantityValue: i.quantityValue,
            unit: i.unit,
            price: i.plannedPrice,
          }));
          addPurchase({
            date: Date.now(),
            totalAmount,
            currency: 'RUB',
            store: storeName ? { id: `store_${storeName}`, name: storeName } : undefined,
            items: itemsSnapshot,
          });
          // remove checked items
          list.items.filter(i => i.isChecked).forEach(i => removeItem(list.id, i.id));
          setCheckoutVisible(false);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#e2e2e2',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 40,
  },
  addBtn: { backgroundColor: '#1976d2', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  scanBtn: { backgroundColor: '#6a1b9a', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  itemRow: { flexDirection: 'row', alignItems: 'center', padding: 12, gap: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: '#eee' },
  checkbox: { width: 20, height: 20, borderRadius: 4, borderWidth: 2, borderColor: '#999' },
  checkboxOn: { backgroundColor: '#2e7d32', borderColor: '#2e7d32' },
  itemTitle: { fontSize: 16 },
  removeBtn: { backgroundColor: '#e53935', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6 },
  checkoutBar: {
    padding: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: '#e2e2e2',
    backgroundColor: 'white',
  },
  checkoutBtn: { backgroundColor: '#2e7d32', alignItems: 'center', paddingVertical: 12, borderRadius: 10 },
});