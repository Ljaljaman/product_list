import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import dayjs from 'dayjs';
import 'dayjs/locale/ru';
import { usePurchasesStore } from '../store/usePurchasesStore';

dayjs.locale('ru');

export default function PurchasesScreen() {
  const purchases = usePurchasesStore(s => s.purchases);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>История покупок</Text>
      <FlatList
        data={purchases}
        keyExtractor={(p) => p.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>{item.store?.name || 'Без магазина'}</Text>
              <Text style={styles.rowSub}>{dayjs(item.date).format('D MMM YYYY, HH:mm')}</Text>
            </View>
            <Text style={styles.amount}>{item.totalAmount.toFixed(2)} ₽</Text>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.sep} />}
        ListEmptyComponent={<Text style={{ color: '#666' }}>Пока нет покупок</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  rowTitle: { fontSize: 16, fontWeight: '600' },
  rowSub: { color: '#666', marginTop: 2 },
  amount: { fontWeight: '700' },
  sep: { height: 1, backgroundColor: '#eee' },
});