import React, { useEffect, useState } from 'react';
import { Alert, Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { addIdea, getIdeas, type Idea } from '../../lib/db';

export default function IdeasScreen() {
  const [ideas, setIdeas] = useState<Idea[] | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState(false);

  async function loadIdeas() {
    setLoadError(false);
    try {
      setIdeas(await getIdeas());
    } catch {
      setLoadError(true);
    }
  }

  useEffect(() => {
    void loadIdeas();
  }, []);

  async function saveIdea() {
    const name = title.trim();
    if (!name) {
      Alert.alert('عنوان ایده را بنویس');
      return;
    }

    setSaving(true);
    try {
      await addIdea(name, description.trim(), 'ایده خام');
      setTitle('');
      setDescription('');
      await loadIdeas();
    } catch {
      Alert.alert('ایده ذخیره نشد', 'دوباره تلاش کن.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.heading}>ثبت ایده</Text>
      <TextInput style={styles.input} placeholder="عنوان ایده" placeholderTextColor="#94a3b8" value={title} onChangeText={setTitle} />
      <TextInput style={[styles.input, styles.description]} placeholder="توضیحات (اختیاری)" placeholderTextColor="#94a3b8" value={description} onChangeText={setDescription} multiline />
      <Button title={saving ? 'در حال ذخیره…' : 'ذخیرهٔ ایده'} disabled={saving} onPress={saveIdea} />

      <Text style={styles.heading}>ایده‌های ثبت‌شده</Text>
      {loadError ? (
        <Button title="بارگیری دوبارهٔ فهرست" onPress={loadIdeas} />
      ) : ideas === null ? (
        <Text style={styles.text}>در حال بارگیری…</Text>
      ) : ideas.length === 0 ? (
        <Text style={styles.text}>هنوز ایده‌ای ثبت نشده. اولین ایده‌ات را از بالا اضافه کن.</Text>
      ) : (
        ideas.map((idea) => (
          <View key={idea.id} style={styles.card}>
            <Text style={[styles.text, styles.title]}>{idea.title}</Text>
            <Text style={styles.text}>{idea.status}</Text>
            {!!idea.description && <Text style={styles.text}>{idea.description}</Text>}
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
  description: { minHeight: 88, textAlignVertical: 'top' },
  card: { backgroundColor: '#0f172a', borderRadius: 8, padding: 12, marginBottom: 8 },
  title: { color: '#fff', fontWeight: 'bold' },
  text: { color: '#cbd5e1', textAlign: 'right' },
});
