import {
  StyleSheet,
  Text,
  View,
  Pressable,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useState, useEffect, useCallback } from 'react';
import CreateScreen from './CreateScreen';
import AllItems from './AllItems';
import DashboardStats from '../components/DashboardStats';
import { fetchItems, updateItem } from '../services/api';
import { LOW_STOCK_THRESHOLD } from '../constants/storeData';

const HomeScreen = ({ user, onLogout }) => {
  const [view, setView] = useState(0);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const loadItems = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);
      const items = await fetchItems();
      setData(items);
    } catch (err) {
      setError('Backend connect nahi hua. Server & MongoDB check karein.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  const handleAdjustStock = async (item, delta) => {
    const newStock = Math.max(0, Number(item.stock) + delta);
    if (newStock === Number(item.stock)) return;

    const id = item._id || item.id;
    try {
      const updated = await updateItem(id, { stock: newStock });
      setData((prev) =>
        prev.map((i) => ((i._id || i.id) === id ? updated : i))
      );
    } catch (err) {
      Alert.alert('Error', 'Stock update nahi ho paya.');
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Shop Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.shopTitle} numberOfLines={1}>
            🏪 {user?.shopName || 'KiranaMart Store'}
          </Text>
          <Text style={styles.greeting}>
            Welcome, {user?.name || 'Owner'}
          </Text>
        </View>
        <Pressable style={styles.logoutBtn} onPress={onLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </Pressable>
      </View>

      {/* Summary Stats */}
      <DashboardStats items={data} />

      {/* Navigation Tabs */}
      <View style={styles.buttonContainer}>
        <Pressable
          style={[styles.tabButton, view === 0 && styles.activeTab]}
          onPress={() => setView(0)}
        >
          <Text style={[styles.btnText, view === 0 && styles.activeBtnText]}>
            All Items
          </Text>
        </Pressable>

        <Pressable
          style={[styles.tabButton, view === 1 && styles.activeTabRed]}
          onPress={() => setView(1)}
        >
          <Text style={[styles.btnText, view === 1 && styles.activeBtnText]}>
            Low Stock
          </Text>
        </Pressable>

        <Pressable
          style={[styles.tabButton, view === 2 && styles.activeTab]}
          onPress={() => setView(2)}
        >
          <Text style={[styles.btnText, view === 2 && styles.activeBtnText]}>
            + Add / Manage
          </Text>
        </Pressable>
      </View>

      {error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable onPress={() => loadItems()}>
            <Text style={styles.retryText}>Retry</Text>
          </Pressable>
        </View>
      ) : null}

      {loading ? (
        <ActivityIndicator
          size="large"
          color="#1b8a4b"
          style={styles.loader}
        />
      ) : (
        <View style={styles.contentArea}>
          {view === 0 && (
            <AllItems
              data={data}
              onRefresh={() => loadItems(true)}
              refreshing={refreshing}
              onAdjustStock={handleAdjustStock}
            />
          )}
          {view === 1 && (
            <AllItems
              data={data.filter((item) => Number(item.stock) < LOW_STOCK_THRESHOLD)}
              onRefresh={() => loadItems(true)}
              refreshing={refreshing}
              onAdjustStock={handleAdjustStock}
            />
          )}
          {view === 2 && <CreateScreen data={data} setdata={setData} />}
        </View>
      )}
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 14,
    backgroundColor: '#f3f7f4',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  headerLeft: {
    flex: 1,
    marginRight: 10,
  },
  shopTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#114d2b',
  },
  greeting: {
    fontSize: 12,
    color: '#526b5c',
    marginTop: 2,
  },
  logoutBtn: {
    backgroundColor: '#fee2e2',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  logoutText: {
    color: '#b91c1c',
    fontSize: 12,
    fontWeight: '700',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#ffffff',
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#1b8a4b',
    borderColor: '#1b8a4b',
  },
  activeTabRed: {
    backgroundColor: '#dc2626',
    borderColor: '#dc2626',
  },
  btnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#374151',
  },
  activeBtnText: {
    color: '#ffffff',
  },
  errorBox: {
    backgroundColor: '#fee2e2',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  errorText: {
    color: '#b91c1c',
    fontSize: 12,
    flex: 1,
  },
  retryText: {
    color: '#b91c1c',
    fontWeight: 'bold',
    fontSize: 12,
    marginLeft: 10,
  },
  loader: {
    marginTop: 40,
  },
  contentArea: {
    flex: 1,
  },
});
