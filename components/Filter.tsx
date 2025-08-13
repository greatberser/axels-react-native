import { Button } from '@/components';
import { StyleSheet, View } from 'react-native';

type Filter = 'all' | 'active' | 'completed';

type Props = {
  filter: Filter;
  setFilter: (filter: Filter) => void;
};

export default function Filter({ filter, setFilter }: Props) {
  return (
    <View style={styles.filterContainer}>
      <Button
        title="All"
        onPress={() => setFilter('all')}
        style={filter === 'all' ? styles.activeButton : styles.button}
      />
      <Button
        title="Active"
        onPress={() => setFilter('active')}
        style={filter === 'active' ? styles.activeButton : styles.button}
      />
      <Button
        title="Completed"
        onPress={() => setFilter('completed')}
        style={filter === 'completed' ? styles.activeButton : styles.button}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  filterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginBottom: 10,
  },
  filterText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  button: {
    marginHorizontal: 5,
  },
  activeButton: {
    backgroundColor: '#007bff',
  },
});
