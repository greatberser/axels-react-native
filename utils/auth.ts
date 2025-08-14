import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY_ACCOUNT = 'auth:account';
const KEY_SESSION = 'auth:session';

type Account = { name: string; email: string; password: string };
type Session = { name: string; email: string };

export async function register(name: string, email: string, password: string) {
  const acc: Account = { name, email: email.trim().toLowerCase(), password };
  await AsyncStorage.setItem(KEY_ACCOUNT, JSON.stringify(acc));
}

export async function login(email: string, password: string): Promise<Session> {
  const raw = await AsyncStorage.getItem(KEY_ACCOUNT);
  if (!raw) throw new Error('User not found');
  const acc: Account = JSON.parse(raw);
  const normalized = email.trim().toLowerCase();
  if (acc.email !== normalized || acc.password !== password) {
    throw new Error('Invalid credentials');
  }
  const session: Session = { name: acc.name, email: acc.email };
  await AsyncStorage.setItem(KEY_SESSION, JSON.stringify(session));
  return session;
}

export async function getAccount(): Promise<Account | null> {
  const raw = await AsyncStorage.getItem(KEY_ACCOUNT);
  return raw ? (JSON.parse(raw) as Account) : null;
}

export async function getSession(): Promise<Session | null> {
  const raw = await AsyncStorage.getItem(KEY_SESSION);
  return raw ? (JSON.parse(raw) as Session) : null;
}

export async function logoutSession() {
  await AsyncStorage.removeItem(KEY_SESSION);
}
