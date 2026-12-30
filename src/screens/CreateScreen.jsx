import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import { createItem, updateItem, deleteItem } from '../services/api';
import {
  CATEGORIES,
  UNITS,
  PRESET_IMAGES,
} from '../constants/storeData';
import ItemCard from '../components/ItemCard';

const ITEM_CATEGORIES = CATEGORIES.filter((c) => c.id !== 'All');

const CreateScreen = ({ data, setdata }) => {
  const [itemName, setItemName] = useState('');
  const [stockAmt, setStockAmt] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Grains');
  const [unit, setUnit] = useState('kg');
  const [imageUrl, setImageUrl] = useState('');
  const [isEdit, setIsEdit] = useState(false);
  const [editItemId, setEditItemId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const resetForm = () => {
    setItemName('');
    setStockAmt('');
    setPrice('');
    setCategory('Grains');
    setUnit('kg');
    setImageUrl('');
    setIsEdit(false);
    setEditItemId(null);
  };

  const addItemHandler = async () => {
    if (!itemName.trim() || !stockAmt.trim()) {
      Alert.alert('Missing Info', 'Please enter item name and stock quantity.');
      return;
    }

    try {
      setSubmitting(true);
      const created = await createItem({
        name: itemName.trim(),
        category,
        price: price.trim() ? Number(price) : 0,
        stock: Number(stockAmt),
        unit,
        image: imageUrl.trim(),
      });
      setdata([created, ...data]);
      resetForm();
    } catch (err) {
      Alert.alert('Error', err.message || 'Item add nahi ho paya');
    } finally {
      setSubmitting(false);
    }
  };

  const deleteItemHandler = (id) => {
    Alert.alert('Delete Item', 'Are you sure you want to remove this item?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteItem(id);
            setdata(data.filter((item) => (item._id || item.id) !== id));
          } catch (err) {
            Alert.alert('Error', err.message || 'Item delete nahi ho paya');
          }
        },
      },
    ]);
  };

  const editItemHandler = (item) => {
    setIsEdit(true);
    setItemName(item.name || '');
    setStockAmt(String(item.stock ?? ''));
    setPrice(item.price ? String(item.price) : '');
    setCategory(item.category || 'Grains');
    setUnit(item.unit || 'kg');
    setImageUrl(item.image || '');
    setEditItemId(item._id || item.id);
  };

  const updateItemHandler = async () => {
    if (!itemName.trim() || !stockAmt.trim()) {
      Alert.alert('Missing Info', 'Please enter item name and stock quantity.');
      return;
    }

    try {
      setSubmitting(true);
      const updated = await updateItem(editItemId, {
        name: itemName.trim(),
        category,
        price: price.trim() ? Number(price) : 0,
        stock: Number(stockAmt),
        unit,
        image: imageUrl.trim(),
      });
      setdata(
        data.map((item) =>
          (item._id || item.id) === editItemId ? updated : item
        )
      );
      resetForm();
    } catch (err) {
      Alert.alert('Error', err.message || 'Item update nahi ho paya');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.formCard}>
        <Text style={styles.formTitle}>
          {isEdit ? '✏️ Edit Shop Item' : '➕ Add New Shop Item'}
        </Text>

        {/* Image Preview & URL */}
        <View style={styles.imagePreviewRow}>
          <View style={styles.previewBox}>
            {imageUrl.trim() ? (
              <Image
                source={{ uri: imageUrl.trim() }}
                style={styles.previewImg}
                resizeMode="cover"
              />
            ) : (
              <Text style={styles.previewPlaceholder}>🖼️</Text>
            )}
          </View>
          <View style={styles.imageInputWrap}>
            <Text style={styles.label}>Product Image URL</Text>
            <TextInput
              placeholder="Paste image URL or pick below..."
              placeholderTextColor="#9ca3af"
              style={styles.input}
              value={imageUrl}
              onChangeText={setImageUrl}
              autoCapitalize="none"
            />
          </View>
        </View>

        {/* Quick preset images */}
        <Text style={styles.subLabel}>Quick Shop Images:</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.presetRow}
        >
          {PRESET_IMAGES.map((preset) => {
            const selected = imageUrl === preset.url;
            return (
              <Pressable
                key={preset.label}
                style={[styles.presetItem, selected && styles.presetSelected]}
                onPress={() => setImageUrl(preset.url)}
              >
                <Image
                  source={{ uri: preset.url }}
                  style={styles.presetImg}
                />
                <Text style={styles.presetLabel}>{preset.label}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <Text style={styles.label}>Item Name</Text>
        <TextInput
          placeholder="e.g. Basmati Rice, Amul Milk, Soap..."
          placeholderTextColor="#9ca3af"
          style={styles.input}
          value={itemName}
          onChangeText={setItemName}
        />

        <View style={styles.rowInputs}>
          <View style={styles.halfInput}>
            <Text style={styles.label}>Stock Quantity</Text>
            <TextInput
              placeholder="e.g. 25"
              placeholderTextColor="#9ca3af"
              style={styles.input}
              value={stockAmt}
              onChangeText={setStockAmt}
              keyboardType="numeric"
            />
          </View>
          <View style={styles.halfInput}>
            <Text style={styles.label}>Price (₹ per unit)</Text>
            <TextInput
              placeholder="e.g. 95"
              placeholderTextColor="#9ca3af"
              style={styles.input}
              value={price}
              onChangeText={setPrice}
              keyboardType="numeric"
            />
          </View>
        </View>

        <Text style={styles.label}>Category</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
        >
          {ITEM_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <Pressable
                key={cat.id}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => setCategory(cat.id)}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {cat.icon} {cat.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <Text style={styles.label}>Unit</Text>
        <View style={styles.unitRow}>
          {UNITS.map((u) => {
            const active = unit === u;
            return (
              <Pressable
                key={u}
                style={[styles.unitChip, active && styles.chipActive]}
                onPress={() => setUnit(u)}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {u}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.buttonRow}>
          <Pressable
            style={[styles.addButton, submitting && styles.disabledBtn]}
            onPress={() => (isEdit ? updateItemHandler() : addItemHandler())}
            disabled={submitting}
          >
            <Text style={styles.addText}>
              {isEdit ? 'Save Changes' : 'Add Item to Store'}
            </Text>
          </Pressable>
          {isEdit ? (
            <Pressable style={styles.cancelBtn} onPress={resetForm}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </Pressable>
          ) : null}
        </View>
      </View>

      <Text style={styles.headingText}>
        Manage All Items ({data.length})
      </Text>

      <View style={styles.listGap}>
        {data.map((item) => (
          <ItemCard
            key={String(item._id || item.id)}
            item={item}
            showActions
            onEdit={editItemHandler}
            onDelete={deleteItemHandler}
          />
        ))}
      </View>
    </ScrollView>
  );
};

export default CreateScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 28,
  },
  formCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    elevation: 2,
    marginBottom: 16,
  },
  formTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#114d2b',
    marginBottom: 12,
  },
  imagePreviewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  previewBox: {
    width: 64,
    height: 64,
    borderRadius: 12,
    backgroundColor: '#f3f7f4',
    borderWidth: 1,
    borderColor: '#d1d5db',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  previewImg: {
    width: '100%',
    height: '100%',
  },
  previewPlaceholder: {
    fontSize: 26,
  },
  imageInputWrap: {
    flex: 1,
  },
  subLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#6b7280',
    marginBottom: 6,
  },
  presetRow: {
    gap: 8,
    paddingBottom: 6,
  },
  presetItem: {
    alignItems: 'center',
    borderRadius: 10,
    padding: 4,
    borderWidth: 1.5,
    borderColor: '#e5e7eb',
    backgroundColor: '#f9fafb',
  },
  presetSelected: {
    borderColor: '#1b8a4b',
    backgroundColor: '#eaf7ef',
  },
  presetImg: {
    width: 44,
    height: 44,
    borderRadius: 8,
  },
  presetLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#374151',
    marginTop: 2,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 5,
    marginTop: 8,
  },
  input: {
    borderWidth: 1.2,
    borderColor: '#d1d5db',
    backgroundColor: '#f9fafb',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 10,
    fontSize: 13,
    color: '#111827',
  },
  rowInputs: {
    flexDirection: 'row',
    gap: 10,
  },
  halfInput: {
    flex: 1,
  },
  chipRow: {
    gap: 6,
    paddingVertical: 2,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#f9fafb',
  },
  unitRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  unitChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#f9fafb',
  },
  chipActive: {
    backgroundColor: '#1b8a4b',
    borderColor: '#1b8a4b',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
  },
  chipTextActive: {
    color: '#ffffff',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  addButton: {
    flex: 1,
    backgroundColor: '#1b8a4b',
    paddingVertical: 12,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  disabledBtn: {
    opacity: 0.7,
  },
  addText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
  cancelBtn: {
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 16,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  cancelBtnText: {
    color: '#374151',
    fontWeight: '600',
    fontSize: 13,
  },
  headingText: {
    fontWeight: '700',
    fontSize: 16,
    color: '#1f2937',
    marginBottom: 10,
  },
  listGap: {
    gap: 10,
  },
});
