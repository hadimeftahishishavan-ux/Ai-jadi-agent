import React, { useEffect, useState } from 'react';
import { Alert, Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { addProduct, getProducts, type Product } from '../../lib/db';

export default function ProductsScreen() {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState(false);

  async function loadProducts() {
    setLoadError(false);
    try {
      setProducts(await getProducts());
    } catch {
      setLoadError(true);
    }
  }

  useEffect(() => {
    void loadProducts();
  }, []);

  async function saveProduct() {
    const name = title.trim();
    const normalized = price
      .trim()
      .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
      .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)));

    if (!name || !/^\d+$/.test(normalized) || !Number.isSafeInteger(Number(normalized))) {
      Alert.alert('نام و قیمت را بررسی کن', 'نام را بنویس و قیمت را به تومان، بدون جداکننده وارد کن.');
      return;
    }

    setSaving(true);
    try {
      await addProduct(name, Number(normalized), category.trim() || 'عمومی');
      setTitle('');
      setPrice('');
      setCategory('');
      await loadProducts();
    } catch {
      Alert.alert('محصول ذخیره نشد', 'دوباره تلاش کن.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.heading}>ثبت محصول یا خدمت</Text>
      <TextInput style={styles.input} placeholder="نام محصول یا خدمت" placeholderTextColor="#94a3b8" value={title} onChangeText={setTitle} />
      <TextInput style={styles.input} placeholder="قیمت به تومان" placeholderTextColor="#94a3b8" keyboardType="number-pad" value={price} onChangeText={setPrice} />
      <TextInput style={styles.input} placeholder="دسته‌بندی (اختیاری)" placeholderTextColor="#94a3b8" value={category} onChangeText={setCategory} />
      <Button title={saving ? 'در حال ذخیره…' : 'ذخیره'} disabled={saving} onPress={saveProduct} />

      <Text style={styles.heading}>محصولات و خدمات</Text>
      {loadError ? (
        <Button title="بارگیری دوبارهٔ فهرست" onPress={loadProducts} />
      ) : products === null ? (
        <Text style={styles.text}>در حال بارگیری…</Text>
      ) : products.length === 0 ? (
        <Text style={styles.text}>هنوز چیزی ثبت نشده. اولین مورد را از فرم بالا اضافه کن.</Text>
      ) : (
        products.map((product) => (
          <View key={product.id} style={styles.card}>
            <Text style={styles.text}>{product.title}</Text>
            <Text style={styles.text}>{product.category} · {product.price.toLocaleString('fa-IR')} تومان</Text>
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
  card: { backgroundColor: '#0f172a', borderRadius: 8, padding: 12, marginBottom: 8 },
  text: { color: '#cbd5e1', textAlign: 'right' },
});
