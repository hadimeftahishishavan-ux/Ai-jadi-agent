import React, { useCallback, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { getDb } from '../../lib/db';

type Stats = { leads: number; ideas: number; products: number };

export default function HomeScreen() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const db = await getDb();
      const result = await db.getFirstAsync<Stats>(`
        SELECT
          (SELECT COUNT(*) FROM leads) AS leads,
          (SELECT COUNT(*) FROM ideas) AS ideas,
          (SELECT COUNT(*) FROM products) AS products
      `);
      setStats(result);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(useCallback(() => {
    void load();
  }, [load]));

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={load} tintColor="#38bdf8" />}
    >
      <Text accessibilityRole="header" style={styles.heading}>دستیار کسب‌وکار جادی</Text>
      {error ? (
        <Text style={styles.text}>آمار بارگیری نشد. برای تلاش دوباره صفحه را پایین بکشید.</Text>
      ) : stats ? (
        <View style={styles.cards}>
          {([
            ['محصولات', stats.products],
            ['ایده‌ها', stats.ideas],
            ['مشتریان', stats.leads],
          ] as const).map(([label, count]) => (
            <View key={label} style={styles.card}>
              <Text style={styles.text}>{label}</Text>
              <Text style={styles.heading}>{count.toLocaleString('fa-IR')}</Text>
            </View>
          ))}
        </View>
      ) : (
        <Text style={styles.text}>در حال بارگیری…</Text>
      )}
      <Text style={styles.text}>برای ثبت اطلاعات، یکی از بخش‌های پایین صفحه را باز کنید.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, backgroundColor: '#020617', padding: 16, gap: 16 },
  heading: { color: '#fff', fontSize: 22, fontWeight: 'bold', textAlign: 'right' },
  cards: { flexDirection: 'row-reverse', flexWrap: 'wrap', gap: 8 },
  card: { flexGrow: 1, minWidth: 90, padding: 12, gap: 8, backgroundColor: '#0f172a', borderRadius: 8 },
  text: { color: '#cbd5e1', textAlign: 'right' },
});
