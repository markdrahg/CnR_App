import React from 'react'
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={{
        headerShown: false,
        animation: false,
        headerStyle: { backgroundColor: '#6200EE' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}>
        <Stack.Screen name="index" options={{ title: 'Start', headerShown: false }} />
        <Stack.Screen name="(vendor_tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="VendorSignUp" options={{ title: 'Sign Up', headerShown: false }} />
        <Stack.Screen name="VendorLogin" options={{ title: 'Login', headerShown: false }} />
        <Stack.Screen name="CustomerSignUp" options={{ title: 'Sign Up', headerShown: false }} />
        <Stack.Screen name="CustomerLogin" options={{ title: 'Login', headerShown: false }} />
      </Stack>
    </>
  )
}
