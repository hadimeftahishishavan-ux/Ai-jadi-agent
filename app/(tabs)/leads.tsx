import React, { useEffect, useState } from 'react';
import { Alert, Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { addLead, getLeads, type Lead } from '../../lib/db';

export default function LeadsScreen() {
  const [leads, setLeads] = useState<Lead[] | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState(false);

  async function loadLeads() {
    setLoadError(false);
    try {
      setLeads(await getLeads());
    } catch {
      setLoadError(true);
    }
  }

  useEffect(() => {
    void loadLeads();
  }, []);

  async function saveLead() {
    const customerName = name.trim();
    if (!customerName) {
      Alert.alert('نام مشتری را بنویس');
      return;
    }

    setSaving(true);
    try {
      await addLead(customerName, phone.trim(), 'جدید', notes.trim());
      setName('');
      setPhone('');
      setNotes('');
      await loadLeads();
    } catch {
      Alert.alert('مشتری ذخیره نشد', 'دوباره تلاش کن.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.heading}>ثبت مشتری احتمالی</Text>
      <TextInput style={styles.input} placeholder="نام مشتری" placeholderTextColor="#94a3b8" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="شماره تلفن (اختیاری)" placeholderTextColor="#94a3b8" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
      <TextInput style={[styles.input, styles.notes]} placeholder="یادداشت (اختیاری)" placeholderTextColor="#94a3b8" value={notes} onChangeText={setNotes} multiline />
      <Button title={saving ? 'در حال ذخیره…' : 'ذخیرهٔ مشتری'} disabled={saving} onPress={saveLead} />

      <Text style={styles.heading}>مشتریان ثبت‌شده</Text>
      {loadError ? (
        <Button title="بارگیری دوبارهٔ فهرست" onPress={loadLeads} />
      ) : leads === null ? (
        <Text style={styles.text}>در حال بارگیری…</Text>
      ) : leads.length === 0 ? (
        <Text style={styles.text}>هنوز مشتری‌ای ثبت نشده. اولین مورد را از فرم بالا اضافه کن.</Text>
      ) : (
        leads.map((lead) => (
          <View key={lead.id} style={styles.card}>
            <Text style={[styles.text, styles.name]}>{lead.name}</Text>
            <Text style={styles.text}>مرحله: {lead.stage}</Text>
            {!!lead.phone && <Text style={styles.text}>تلفن: {lead.phone}</Text>}
            {!!lead.notes && <Text style={styles.text}>{lead.notes}</Text>}
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#020617' },
  content: { padding: 16 },
  heading: { color: '#fff', fontSize: 20, fontWeight: 'bold', textAlign: 'right', marginVertical: 16 },
  input: { color: '#fff', backgroundColor: '#0f172a', borderRadius: 8, minHeight: 48, padding: 12, marginBottom: 8, textAlign: 'right' },
  notes: { minHeight: 80, textAlignVertical: 'top' },
  card: { backgroundColor: '#0f172a', borderRadius: 8, padding: 12, marginBottom: 8 },
  name: { color: '#fff', fontWeight: 'bold' },
  text: { color: '#cbd5e1', textAlign: 'right' },
});
