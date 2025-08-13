import { Button, Filter, ThemedText, TodoItem } from '@/components';
import { Priority, useTodoStore } from '@/stores/useTodoStore';
import { Picker } from '@react-native-picker/picker';
import { useNavigation } from 'expo-router';
import { useState } from 'react';
import { FlatList, StyleSheet, TextInput, View } from 'react-native';

const getCurrentDate = (): string => {
  const now = new Date();
  return `${now.getDate()}.${now.getMonth() + 1}.${now.getFullYear()}`;
};

export default function HomeScreen() {
  const navigation = useNavigation();
  const todos = useTodoStore((s) => s.todos);
  const addTodo = useTodoStore((s) => s.addTodo);
  const toggleTodo = useTodoStore((s) => s.toggleTodo);
  const deleteTodo = useTodoStore((s) => s.deleteTodo);

  const [todo, setTodo] = useState('');
  const [priority, setPriority] = useState<Priority>('Low');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  const filteredTodos = todos.filter((t) => {
    if (filter === 'all') return true;
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return false;
  });

  const handleAdd = () => {
    if (!todo.trim()) return;
    addTodo({
      id: Date.now().toString(),
      text: todo,
      completed: false,
      date: getCurrentDate(),
      priority,
    });
    setTodo('');
  };

  return (
    <View style={styles.container}>
      <ThemedText style={styles.title}>📝 My Todo List</ThemedText>

      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          value={todo}
          onChangeText={setTodo}
          placeholder="Add a new todo"
        />
        <Picker
          selectedValue={priority}
          style={styles.picker}
          onValueChange={(val) => setPriority(val as Priority)}
        >
          <Picker.Item label="Low" value="Low" />
          <Picker.Item label="Medium" value="Medium" />
          <Picker.Item label="High" value="High" />
        </Picker>
        <Button title="Add" onPress={handleAdd} />
      </View>

      <Filter filter={filter} setFilter={setFilter} />

      <FlatList
        data={filteredTodos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TodoItem
            text={item.text}
            completed={item.completed}
            date={item.date}
            priority={item.priority}
            onToggle={() => toggleTodo(item.id)}
            onDelete={() => deleteTodo(item.id)}
            onPress={() => navigation.navigate('todo/[id]', { id: item.id })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingTop: 60, flex: 1, backgroundColor: '#fff' },
  title: {
    fontSize: 24,
    marginBottom: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#000',
  },
  inputWrapper: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderColor: '#aaa',
    borderWidth: 1,
    padding: 10,
    borderRadius: 6,
  },
  picker: {
    height: 38,
    width: 120,
    borderColor: '#aaa',
    borderWidth: 1,
    borderRadius: 6,
    backgroundColor: '#fff',
  },
});
