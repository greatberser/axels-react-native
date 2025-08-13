import { askNotificationPermission, scheduleIn } from '@/utils/notifications';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Button,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useTodoStore } from '../../stores/useTodoStore';

export default function TodoDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const { todos, updateTodo } = useTodoStore();
  const todo = todos.find((t) => t.id === id);

  const [text, setText] = useState(todo?.text ?? '');
  const [completed, setCompleted] = useState(todo?.completed ?? false);
  const [priority, setPriority] = useState(todo?.priority ?? 'Low');

  if (!todo) {
    return (
      <View style={styles.container}>
        <Text>Todo not found</Text>
      </View>
    );
  }

  const handleSave = () => {
    updateTodo(id!, {
      text,
      completed,
      priority,
    });

    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Edit Todo</Text>

      <TextInput
        style={styles.input}
        value={text}
        onChangeText={setText}
        placeholder="Todo text"
      />

      <Text style={styles.label}>Priority: {priority}</Text>

      <View style={styles.statusRow}>
        <Text style={styles.label}>Completed:</Text>
        <Switch value={completed} onValueChange={setCompleted} />
      </View>

      <Button title="Save Changes" onPress={handleSave} />
      <View style={{ marginTop: 10 }}>
        <Button title="Back" onPress={() => router.back()} />
      </View>
      <Button
        title="Renind in 1h"
        onPress={async () => {
          const ok = await askNotificationPermission();
          if (!ok) {
            const id = await scheduleIn(
              3600,
              'Todo Reminder',
              `Don't forget: ${text}`
            );
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, flex: 1, backgroundColor: '#fff' },
  label: { fontSize: 16, marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    borderRadius: 6,
    marginBottom: 16,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 10,
  },
});
