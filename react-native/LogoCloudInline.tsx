import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export interface LogoCloudInlineProps {
  title?: string;
  subtitle?: string;
}

const ROW_ONE = ['Google', 'Apple', 'GitHub', 'Stripe', 'PayPal', 'LinkedIn'];
const ROW_TWO = ['Meta', 'Instagram', 'YouTube', 'X', 'WhatsApp', 'Telegram'];

export function LogoCloudInline({
  title = "Powering the world's best product teams.",
  subtitle = 'From next-gen startups to established enterprises.',
}: LogoCloudInlineProps) {
  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {ROW_ONE.map((name) => (
          <Text key={name} style={styles.logo}>{name}</Text>
        ))}
      </ScrollView>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {ROW_TWO.map((name) => (
          <Text key={name} style={styles.logo}>{name}</Text>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { backgroundColor: '#04040c', paddingVertical: 40, gap: 20 },
  header: { paddingHorizontal: 16, alignItems: 'center', gap: 4 },
  title: { color: '#ffffff', fontSize: 18, fontWeight: '600', textAlign: 'center' },
  subtitle: { color: '#9ca3af', fontSize: 14, textAlign: 'center' },
  row: { paddingHorizontal: 20, gap: 28, alignItems: 'center' },
  logo: { color: 'rgba(255,255,255,0.8)', fontSize: 18, fontWeight: '600' },
});

export default LogoCloudInline;
