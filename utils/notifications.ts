import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function askNotificationPermission() {
  const setting = await Notifications.getPermissionsAsync();
  if (!setting.granted) {
    const req = await Notifications.requestPermissionsAsync();
    return req.granted;
  }
  return true;
}

export async function scheduleIn(seconds: number, title: string, body: string) {
  return Notifications.scheduleNotificationAsync({
    content: { title, body },
    trigger: { seconds, repeats: false },
  });
}

export async function cancelNotification(id: string) {
  await Notifications.cancelScheduledNotificationAsync(id);
}

export async function getAllScheduledNotifications() {}
