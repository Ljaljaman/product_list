import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable } from 'react-native';
import dayjs from 'dayjs';
import { usePurchasesStore } from '../store/usePurchasesStore';

export default function SettingsScreen() {
  const setBudget = usePurchasesStore(s => s.setBudget);
  const getBudget = usePurchasesStore(s => s.getBudget);

  const period = { month: dayjs().month() + 1, year: dayjs().year() };
  const current = getBudget(period);

  const [amountText, setAmountText] = useState(current?.amount ? String(current.amount) : '');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Настройки</Text>

      <Text style={styles.sectionTitle}>Бюджет на {dayjs().format('MMMM YYYY')}</Text>
      <View style={styles.row}>
        <TextInput
          placeholder="Сумма, ₽"
          keyboardType="decimal-pad"
          value={amountText}
          onChangeText={setAmountText}
          style={styles.input}
        />
        <Pressable
          style={styles.saveBtn}
          onPress={() => {
            const value = parseFloat(amountText.replace(',', '.'));
            if (isNaN(value) || value <= 0) return;
            setBudget(period, { amount: value, currency: 'RUB' });
          }}
        >
          <Text style={{ color: 'white', fontWeight: '700' }}>Сохранить</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  sectionTitle: { fontSize: 16, fontWeight: '600', marginTop: 12, marginBottom: 8 },
  row: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, paddingHorizontal: 12, height: 40 },
  saveBtn: { backgroundColor: '#1976d2', paddingHorizontal: 12, paddingVertical: 10, borderRadius: 8 },
});