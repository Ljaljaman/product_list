import React, { useMemo } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useListsStore } from '../store/useListsStore';

export default function ListsScreen() {
  const navigation = useNavigation<any>();
  const lists = useListsStore(s => s.lists);
  const createList = useListsStore(s => s.createList);
  const deleteList = useListsStore(s => s.deleteList);

  const sorted = useMemo(() => [...lists].sort((a, b) => b.createdAt - a.createdAt), [lists]);

  return (
    <View style={styles.container}>
      <FlatList
        data={sorted}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable style={styles.listRow} onPress={() => navigation.navigate('ListDetails', { listId: item.id })}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.subtitle}>{item.items.filter(i => !i.isChecked).length} из {item.items.length} осталось</Text>
            </View>
            <Pressable onPress={() => deleteList(item.id)} style={styles.deleteBtn}>
              <Text style={{ color: 'white' }}>Удалить</Text>
            </Pressable>
          </Pressable>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Нет списков. Создайте первый.</Text>}
        contentContainerStyle={sorted.length === 0 ? { flex: 1, justifyContent: 'center', alignItems: 'center' } : undefined}
      />
      <Pressable
        style={styles.addBtn}
        onPress={() => {
          const id = createList('Новый список');
          navigation.navigate('ListDetails', { listId: id });
        }}
      >
        <Text style={styles.addBtnText}>＋</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#e2e2e2',
    gap: 12,
  },
  title: { fontSize: 16, fontWeight: '600' },
  subtitle: { color: '#666', marginTop: 4 },
  deleteBtn: { backgroundColor: '#e53935', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6 },
  empty: { color: '#666' },
  addBtn: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: '#2e7d32',
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  addBtnText: { color: 'white', fontSize: 28, lineHeight: 28 },
});