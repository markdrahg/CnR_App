import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { Link } from 'expo-router';

export default function Home() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.headerBackground} />

      <View style={styles.container}>
        <View style={styles.card}>
          <View style={styles.logoWrap}>
            <Text style={styles.logoText}>C&R</Text>
          </View>

          <Text style={styles.title}>Welcome to Come & Rent</Text>
          <Text style={styles.subtitle}>Your number 1 place for occational services</Text>

          <Link href="/userselect" asChild>
            <TouchableOpacity style={styles.cta} activeOpacity={0.85}>
              <Text style={styles.ctaText}>Get Started</Text>
            </TouchableOpacity>
          </Link>

          <Text style={styles.footer}>Secure • Private • An MDD Designed</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F6F8FA' },
  headerBackground: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: '45%',
    backgroundColor: '#0A63C7',
  },
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  logoWrap: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#E8F3FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -64,
    marginBottom: 12,
  },
  logoText: { fontSize: 28, fontWeight: '800', color: '#002A5C' },
  title: { fontSize: 20, fontWeight: '800', color: '#152A36', marginTop: 6, textAlign: 'center' },
  subtitle: { color: '#6F7E87', textAlign: 'center', marginTop: 10, lineHeight: 20 },
  cta: {
    marginTop: 18,
    backgroundColor: '#0A63C7',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 10,
  },
  ctaText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  footer: { marginTop: 14, color: '#9AA0A6', fontSize: 12, textAlign: 'center' },
});
