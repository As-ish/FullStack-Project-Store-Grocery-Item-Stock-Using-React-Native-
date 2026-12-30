import { StyleSheet, Text, View } from 'react-native';
import { LOW_STOCK_THRESHOLD } from '../constants/storeData';

const DashboardStats = ({ items = [] }) => {
  const totalItems = items.length;
  const lowStockCount = items.filter((i) => Number(i.stock) < LOW_STOCK_THRESHOLD).length;
  const totalValue = items.reduce(
    (sum, i) => sum + Number(i.price || 0) * Number(i.stock || 0),
    0
  );
  const categoriesCount = new Set(items.map((i) => i.category || 'Grains')).size;

  const formattedValue =
    totalValue >= 1000
      ? `₹${(totalValue / 1000).toFixed(1)}k`
      : `₹${totalValue.toFixed(0)}`;

  return (
    <View style={styles.grid}>
      <View style={[styles.card, styles.greenCard]}>
        <Text style={styles.cardIcon}>📦</Text>
        <Text style={styles.cardValue}>{totalItems}</Text>
        <Text style={styles.cardLabel}>Total Items</Text>
      </View>

      <View style={[styles.card, styles.redCard]}>
        <Text style={styles.cardIcon}>⚠️</Text>
        <Text style={[styles.cardValue, styles.redText]}>{lowStockCount}</Text>
        <Text style={styles.cardLabel}>Low Stock</Text>
      </View>

      <View style={[styles.card, styles.blueCard]}>
        <Text style={styles.cardIcon}>💰</Text>
        <Text style={[styles.cardValue, styles.blueText]}>{formattedValue}</Text>
        <Text style={styles.cardLabel}>Stock Value</Text>
      </View>

      <View style={[styles.card, styles.amberCard]}>
        <Text style={styles.cardIcon}>🏷️</Text>
        <Text style={[styles.cardValue, styles.amberText]}>{categoriesCount}</Text>
        <Text style={styles.cardLabel}>Categories</Text>
      </View>
    </View>
  );
};

export default DashboardStats;

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  card: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 6,
    alignItems: 'center',
    borderWidth: 1,
  },
  greenCard: {
    backgroundColor: '#eaf7ef',
    borderColor: '#bbf7d0',
  },
  redCard: {
    backgroundColor: '#fef2f2',
    borderColor: '#fecaca',
  },
  blueCard: {
    backgroundColor: '#eff6ff',
    borderColor: '#bfdbfe',
  },
  amberCard: {
    backgroundColor: '#fffbeb',
    borderColor: '#fde68a',
  },
  cardIcon: {
    fontSize: 16,
    marginBottom: 2,
  },
  cardValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#166534',
  },
  redText: {
    color: '#b91c1c',
  },
  blueText: {
    color: '#1d4ed8',
  },
  amberText: {
    color: '#b45309',
  },
  cardLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#4b5563',
    marginTop: 1,
  },
});
