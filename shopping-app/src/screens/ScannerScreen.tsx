import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { BarCodeScanner } from 'expo-barcode-scanner';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { useListsStore } from '../store/useListsStore';
import { getProductByBarcode } from '../services/catalog';

export default function ScannerScreen() {
  const route = useRoute<RouteProp<{ params: { listId: string } }, 'params'>>();
  const navigation = useNavigation<any>();
  const listId = (route.params as any)?.listId as string;
  const addItem = useListsStore(s => s.addItem);

  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const handleBarCodeScanned = async ({ data, type }: { data: string; type: string }) => {
    if (isProcessing) return;
    setIsProcessing(true);
    try {
      const product = await getProductByBarcode(data);
      const title = product?.name || `Штрихкод ${data}`;
      addItem(listId, title);
      Alert.alert('Добавлено', `${title}`);
      navigation.goBack();
    } catch (e: any) {
      Alert.alert('Ошибка', 'Не удалось распознать товар');
    } finally {
      setIsProcessing(false);
    }
  };

  if (hasPermission === null) {
    return <View style={styles.center}><ActivityIndicator /></View>;
  }
  if (hasPermission === false) {
    return <View style={styles.center}><Text>Нет доступа к камере</Text></View>;
  }

  return (
    <View style={{ flex: 1 }}>
      <BarCodeScanner onBarCodeScanned={handleBarCodeScanned} style={StyleSheet.absoluteFillObject} />
      {isProcessing && (
        <View style={[StyleSheet.absoluteFillObject, styles.overlay]}>
          <ActivityIndicator color="#fff" />
          <Text style={{ color: '#fff', marginTop: 8 }}>Обработка…</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  overlay: { backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center' },
});