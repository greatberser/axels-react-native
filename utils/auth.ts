import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY_USER = 'auth:user';
const KEY_SESSIOM = 'auth:session';

export async function register(name: string, email: string, password: string) {
  await AsyncStorage.setItem(
    KEY_USER,
    JSON.stringify({ name, email, password })
  );
}

export async function login(email: string, password: string) {
  const user = await AsyncStorage.getItem(KEY_USER);
  if (!user) {
    throw new Error('User not found');
  }
  const parsedUser = JSON.parse(user);
  if (parsedUser.email !== email || parsedUser.password !== password) {
    throw new Error('Invalid credentials');
  }
  await AsyncStorage.setItem(KEY_SESSIOM, JSON.stringify({ email }));
}

export async function logout() {
  await AsyncStorage.removeItem(KEY_SESSIOM);
}

export async function getCurrentUser() {
  const session = await AsyncStorage.getItem(KEY_SESSIOM);
  if (!session) {
    return null;
  }
  return JSON.parse(session);
}
