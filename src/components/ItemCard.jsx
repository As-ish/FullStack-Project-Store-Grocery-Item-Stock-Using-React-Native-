import { useState } from 'react';
import { StyleSheet, Text, View, Image, Pressable } from 'react-native';
import { CATEGORY_ICONS, LOW_STOCK_THRESHOLD } from '../constants/storeData';

const ItemCard = ({
  item,
  showActions = false,
  onEdit,
  onDelete,
  onAdjustStock,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const isLowStock = Number(item.stock) < LOW_STOCK_THRESHOLD;
  const fallbackIcon = CATEGORY_ICONS[item.category] || '📦';
  const hasValidImage = Boolean(item.image && item.image.trim() && !imgFailed);

  return (
    <View style={[styles.card, isLowStock ? styles.lowStockBorder : styles.inStockBorder]}>
      <View style={styles.imageBox}>
        {hasValidImage ? (
          <Image
            source={{ uri: item.image }}
            style={styles.image}
            resizeMode="cover"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <Text style={styles.fallbackEmoji}>{fallbackIcon}</Text>
        )}
      </View>

      <View style={styles.infoBox}>
        <View style={styles.topRow}>
          <Text style={styles.name} numberOfLines={1}>
            {item.name}
          </Text>
          <View style={[styles.statusBadge, isLowStock ? styles.lowBadge : styles.okBadge]}>
            <Text style={[styles.statusText, isLowStock ? styles.lowText : styles.okText]}>
              {isLowStock ? 'Low' : 'In Stock'}
            </Text>
          </View>
        </View>

        <View style={styles.metaRow}>
          <View style={styles.categoryPill}>
            <Text style={styles.categoryText}>
              {fallbackIcon} {item.category || 'Grains'}
            </Text>
          </View>
          {item.price > 0 ? (
            <Text style={styles.price}>₹{item.price}/{item.unit || 'kg'}</Text>
          ) : null}
        </View>

        <View style={styles.bottomRow}>
          <Text style={styles.stockText}>
            Qty: <Text style={styles.stockNumber}>{item.stock} {item.unit || 'kg'}</Text>
          </Text>

          {onAdjustStock ? (
            <View style={styles.qtyControls}>
              <Pressable
                style={styles.qtyBtn}
                onPress={() => onAdjustStock(item, -1)}
              >
                <Text style={styles.qtyBtnText}>−</Text>
              </Pressable>
              <Pressable
                style={[styles.qtyBtn, styles.qtyBtnPlus]}
                onPress={() => onAdjustStock(item, 1)}
              >
                <Text style={[styles.qtyBtnText, styles.qtyBtnPlusText]}>+</Text>
              </Pressable>
            </View>
          ) : null}
        </View>

        {showActions ? (
          <View style={styles.actionsRow}>
            <Pressable style={styles.editBtn} onPress={() => onEdit && onEdit(item)}>
              <Text style={styles.editBtnText}>Edit</Text>
            </Pressable>
            <Pressable
              style={styles.deleteBtn}
              onPress={() => onDelete && onDelete(item._id || item.id)}
            >
              <Text style={styles.deleteBtnText}>Delete</Text>
            </Pressable>
          </View>
        ) : null}
      </View>
    </View>
  );
};

export default ItemCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 10,
    borderWidth: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    alignItems: 'center',
    gap: 12,
  },
  lowStockBorder: {
    borderColor: '#fca5a5',
    backgroundColor: '#fffafa',
  },
  inStockBorder: {
    borderColor: '#e5e7eb',
  },
  imageBox: {
    width: 72,
    height: 72,
    borderRadius: 12,
    backgroundColor: '#f3f7f4',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  fallbackEmoji: {
    fontSize: 30,
  },
  infoBox: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 6,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 50,
  },
  lowBadge: {
    backgroundColor: '#fee2e2',
  },
  okBadge: {
    backgroundColor: '#dcfce7',
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
  },
  lowText: {
    color: '#b91c1c',
  },
  okText: {
    color: '#15803d',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  categoryPill: {
    backgroundColor: '#f3f4f6',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  categoryText: {
    fontSize: 11,
    color: '#4b5563',
    fontWeight: '500',
  },
  price: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1b8a4b',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  stockText: {
    fontSize: 12,
    color: '#6b7280',
  },
  stockNumber: {
    fontWeight: '700',
    color: '#111827',
  },
  qtyControls: {
    flexDirection: 'row',
    gap: 6,
  },
  qtyBtn: {
    width: 26,
    height: 26,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  qtyBtnPlus: {
    backgroundColor: '#eaf7ef',
    borderColor: '#bbf7d0',
  },
  qtyBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#374151',
    lineHeight: 18,
  },
  qtyBtnPlusText: {
    color: '#15803d',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  editBtn: {
    flex: 1,
    backgroundColor: '#eff6ff',
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#bfdbfe',
  },
  editBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1d4ed8',
  },
  deleteBtn: {
    flex: 1,
    backgroundColor: '#fef2f2',
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  deleteBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#b91c1c',
  },
});
