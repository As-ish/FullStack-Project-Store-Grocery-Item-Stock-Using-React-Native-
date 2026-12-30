import { StyleSheet, Text, ScrollView, Pressable } from 'react-native';
import { CATEGORIES } from '../constants/storeData';

const CategoryFilter = ({ selectedCategory, onSelectCategory }) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {CATEGORIES.map((cat) => {
        const isActive = selectedCategory === cat.id;
        return (
          <Pressable
            key={cat.id}
            style={[styles.chip, isActive && styles.activeChip]}
            onPress={() => onSelectCategory(cat.id)}
          >
            <Text style={styles.icon}>{cat.icon}</Text>
            <Text style={[styles.label, isActive && styles.activeLabel]}>
              {cat.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
};

export default CategoryFilter;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 6,
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 50,
    paddingHorizontal: 12,
    paddingVertical: 7,
    gap: 5,
  },
  activeChip: {
    backgroundColor: '#1b8a4b',
    borderColor: '#1b8a4b',
  },
  icon: {
    fontSize: 13,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
  },
  activeLabel: {
    color: '#ffffff',
  },
});
