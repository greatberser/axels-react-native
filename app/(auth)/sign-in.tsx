import { useAuthStore } from '@/stores/authStore';
import { router } from 'expo-router';
import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { getAccount, login } from '../../utils/auth';

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const loginStore = useAuthStore((s) => s.login);

  const onSignIn = async () => {
    try {
      setError('');
      if (!email.trim() || !password) {
        throw new Error('Email and password are required');
      }
      await login(email.trim(), password);
      const acc = await getAccount();
      if (acc) {
        await loginStore({ name: acc.name, email: acc.email });
      }
      router.replace('/(tabs)/home');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>

      <TextInput
        placeholder="Email"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />
      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />

      {!!error && <Text style={styles.error}>{error}</Text>}

      <Button title="Sign in" onPress={onSignIn} />
      <Button title="Register" onPress={() => router.push('/(auth)/sign-up')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
    gap: 12,
    justifyContent: 'center',
  },
  title: { fontSize: 20, fontWeight: '600', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
  error: { color: 'red' },
});
