import Constants from 'expo-constants';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function SettingsScreen() {
  const version = Constants.expoConfig?.version;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>تنظیمات</Text>

      <View style={styles.card}>
        <Text style={styles.title}>دستیار هوشمند کسب‌وکار جادی</Text>
        {version ? <Text style={styles.text}>نسخهٔ برنامه: {version}</Text> : null}
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>ذخیره‌سازی</Text>
        <Text style={styles.text}>
          محصولات، ایده‌ها و اطلاعات مشتریان در این نسخه روی همین دستگاه ذخیره
          می‌شوند و بین دستگاه‌ها همگام نمی‌شوند.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#020617' },
  content: { padding: 16 },
  heading: { color: '#fff', fontSize: 22, fontWeight: 'bold', textAlign: 'right', marginBottom: 16 },
  card: { backgroundColor: '#0f172a', borderRadius: 8, padding: 14, marginBottom: 12 },
  title: { color: '#fff', fontSize: 16, fontWeight: 'bold', textAlign: 'right' },
  text: { color: '#cbd5e1', textAlign: 'right', marginTop: 6, lineHeight: 22 },
});
