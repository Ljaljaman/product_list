import React, { useState } from 'react';
import { Modal, View, Text, StyleSheet, TextInput, Pressable } from 'react-native';

interface Props {
  visible: boolean;
  onClose: () => void;
  onSubmit: (totalAmount: number, storeName?: string) => void;
}

export default function PriceInputModal({ visible, onClose, onSubmit }: Props) {
  const [amountText, setAmountText] = useState('');
  const [storeName, setStoreName] = useState('');

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title}>Введите сумму чека</Text>
          <TextInput
            placeholder="Сумма, ₽"
            keyboardType="decimal-pad"
            value={amountText}
            onChangeText={setAmountText}
            style={styles.input}
          />
          <TextInput
            placeholder="Магазин (необязательно)"
            value={storeName}
            onChangeText={setStoreName}
            style={styles.input}
          />
          <View style={styles.row}>
            <Pressable style={[styles.btn, styles.cancel]} onPress={onClose}>
              <Text style={styles.btnText}>Отмена</Text>
            </Pressable>
            <Pressable
              style={[styles.btn, styles.ok]}
              onPress={() => {
                const totalAmount = parseFloat(amountText.replace(',', '.'));
                if (isNaN(totalAmount) || totalAmount <= 0) return;
                onSubmit(totalAmount, storeName.trim() || undefined);
                setAmountText('');
                setStoreName('');
              }}
            >
              <Text style={styles.btnText}>Сохранить</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 16 },
  card: { backgroundColor: 'white', borderRadius: 12, padding: 16 },
  title: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, paddingHorizontal: 12, height: 40, marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8 },
  btn: { paddingHorizontal: 12, paddingVertical: 10, borderRadius: 8 },
  cancel: { backgroundColor: '#9e9e9e' },
  ok: { backgroundColor: '#2e7d32' },
  btnText: { color: 'white', fontWeight: '600' },
});