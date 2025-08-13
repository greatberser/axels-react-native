import { useAuthStore } from '@/stores/authStore';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
  const user = useAuthStore((s) => s.user);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const loading = useAuthStore((s) => s.loading);
  const logout = useAuthStore((s) => s.logout);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.replace('/(auth)/sign-in');
    }
  }, [loading, isAuthenticated]);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'white',
        }}
      >
        <Text style={{ color: 'black', fontSize: 20 }}>Loading...</Text>
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.center}>
        <Text style={{ color: 'black' }}>No user</Text>
        <Button
          title="Go to Sign In"
          onPress={() => router.replace('/(auth)/sign-in')}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <View style={styles.card}>
        <Text style={styles.row}>
          Name: <Text style={styles.value}>{user.name}</Text>
        </Text>
        <Text style={styles.row}>
          Email: <Text style={styles.value}>{user.email}</Text>
        </Text>
      </View>
      <Button
        title="Log out"
        onPress={async () => {
          await logout();
          router.replace('/(auth)/sign-in');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 16, backgroundColor: '#fff' },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 8, color: '#000' },
  card: {
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    backgroundColor: '#fafafa',
    gap: 8,
  },
  row: { fontSize: 16, color: '#000' },
  value: { fontWeight: '600', color: '#000' },
});
