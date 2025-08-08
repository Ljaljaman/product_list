import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Svg, { Rect, G, Text as SvgText } from 'react-native-svg';
import dayjs from 'dayjs';
import 'dayjs/locale/ru';
import { usePurchasesStore } from '../store/usePurchasesStore';

dayjs.locale('ru');

export default function AnalyticsScreen() {
  const purchases = usePurchasesStore(s => s.purchases);

  const data = useMemo(() => {
    const map = new Map<string, number>();
    purchases.forEach(p => {
      const key = dayjs(p.date).format('YYYY-MM');
      map.set(key, (map.get(key) || 0) + p.totalAmount);
    });
    const arr = Array.from(map.entries())
      .sort(([a], [b]) => (a < b ? -1 : 1))
      .slice(-6)
      .map(([k, v]) => ({ label: dayjs(k + '-01').format('MMM'), value: v }));
    return arr;
  }, [purchases]);

  const width = Dimensions.get('window').width - 32;
  const height = 220;
  const padding = { top: 20, bottom: 30, left: 20, right: 10 };
  const innerWidth = width - padding.left - padding.right;
  const innerHeight = height - padding.top - padding.bottom;

  const maxValue = Math.max(1, ...data.map(d => d.value));
  const barWidth = data.length > 0 ? innerWidth / data.length * 0.6 : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Расходы по месяцам</Text>
      {data.length === 0 ? (
        <Text style={{ color: '#666' }}>Нет данных</Text>
      ) : (
        <Svg width={width} height={height}>
          <G x={padding.left} y={padding.top}>
            {data.map((d, i) => {
              const x = (innerWidth / data.length) * i + (innerWidth / data.length - barWidth) / 2;
              const h = (d.value / maxValue) * innerHeight;
              const y = innerHeight - h;
              return (
                <G key={i}>
                  <Rect x={x} y={y} width={barWidth} height={h} fill="#1976d2" rx={4} />
                  <SvgText x={x + barWidth / 2} y={innerHeight + 16} fontSize="10" fill="#444" textAnchor="middle">
                    {d.label}
                  </SvgText>
                </G>
              );
            })}
            {/* Y-axis labels: 0, 50%, 100% */}
            {[0, 0.5, 1].map((t, idx) => (
              <G key={idx}>
                <SvgText x={-8} y={innerHeight - t * innerHeight} fontSize="10" fill="#444" textAnchor="end" alignmentBaseline="middle">
                  {Math.round(maxValue * t)} ₽
                </SvgText>
              </G>
            ))}
          </G>
        </Svg>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
});