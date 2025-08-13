import { Pressable, StyleSheet, Text, View } from 'react-native';

type Props = {
  text: string;
  completed: boolean;
  date: string;
  priority: 'Low' | 'Medium' | 'High';
  onToggle: () => void;
  onDelete: () => void;
  onPress?: () => void;
};

export default function TodoItem({
  text,
  completed,
  date,
  priority,
  onToggle,
  onDelete,
  onPress,
}: Props) {
  return (
    <View style={styles.todoItem}>
      <Pressable onPress={onToggle} style={styles.toggleWrapper}>
        <Text>{completed ? '✔️' : '❌'}</Text>
      </Pressable>

      <Text style={styles.text}>{text}</Text>

      <Text style={styles.date}>
        {date} | Priority: {priority}
      </Text>

      <Pressable onPress={onDelete} style={styles.deleteButton}>
        <Text style={styles.deleteText}>Delete</Text>
      </Pressable>
      <Pressable onPress={onPress} style={{ flex: 1 }}>
        <Text style={styles.text}>Open</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  todoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    padding: 10,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    justifyContent: 'space-between',
  },
  text: {
    fontSize: 16,
    flex: 1,
  },
  deleteButton: {
    marginLeft: 10,
    padding: 4,
  },
  deleteText: {
    fontSize: 18,
    color: 'red',
  },

  toggleWrapper: {
    padding: 8,
    borderRadius: 50,
    backgroundColor: '#e0e0e0',
    marginRight: 10,
  },
  date: {
    fontSize: 12,
    color: '#666',
    marginLeft: 10,
  },
});
