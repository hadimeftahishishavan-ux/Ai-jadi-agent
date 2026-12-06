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

  useFocusEffect(useCallback(() => 
