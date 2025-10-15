import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const PRIMARY_COLOR = '#EECC60';

interface ShoppingItem {
  id: string;
  name: string;
  amount: string;
  checked: boolean;
  store?: string;
  price?: string;
}

const SAMPLE_ITEMS: ShoppingItem[] = [
  { id: '1', name: 'Chicken breast', amount: '500g', checked: false, store: 'Whole Foods', price: '$8.99' },
  { id: '2', name: 'Butter', amount: '3 tbsp', checked: false, store: 'Trader Joe\'s', price: '$3.49' },
  { id: '3', name: 'Heavy cream', amount: '1 cup', checked: true, store: 'Safeway', price: '$4.99' },
  { id: '4', name: 'Tomato puree', amount: '2 cups', checked: false, store: 'Whole Foods', price: '$2.99' },
  { id: '5', name: 'Garam masala', amount: '2 tsp', checked: false, store: 'Indian Store', price: '$5.99' },
  { id: '6', name: 'Ginger-garlic paste', amount: '2 tbsp', checked: false, store: 'Indian Store', price: '$4.49' },
];

export default function ShoppingListScreen() {
  const [items, setItems] = useState<ShoppingItem[]>(SAMPLE_ITEMS);
  const [newItemName, setNewItemName] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const toggleItem = (id: string) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const deleteItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const addItem = () => {
    if (newItemName.trim()) {
      const newItem: ShoppingItem = {
        id: Date.now().toString(),
        name: newItemName,
        amount: '1',
        checked: false,
      };
      setItems([...items, newItem]);
      setNewItemName('');
      setShowAddForm(false);
    }
  };

  const clearCompleted = () => {
    setItems(items.filter(item => !item.checked));
  };

  const optimizeRoute = () => {
    Alert.alert(
      'Route Optimization',
      'AI will organize your shopping list by store location and suggest the most efficient route.'
    );
  };

  const comparePrice = () => {
    Alert.alert(
      'Price Comparison',
      'Comparing prices across nearby stores...\n\nSuggested Store: Whole Foods\nEstimated Savings: $5.47'
    );
  };

  const uncheckedItems = items.filter(item => !item.checked);
  const checkedItems = items.filter(item => item.checked);
  const totalPrice = items.reduce((sum, item) => {
    const price = parseFloat(item.price?.replace('$', '') || '0');
    return sum + price;
  }, 0);

  const renderItem = ({ item }: { item: ShoppingItem }) => (
    <View style={[styles.itemContainer, item.checked && styles.itemChecked]}>
      <TouchableOpacity
        style={styles.checkbox}
        onPress={() => toggleItem(item.id)}
      >
        <Ionicons
          name={item.checked ? 'checkmark-circle' : 'ellipse-outline'}
          size={28}
          color={item.checked ? '#4CAF50' : PRIMARY_COLOR}
        />
      </TouchableOpacity>
      
      <View style={styles.itemContent}>
        <Text style={[styles.itemName, item.checked && styles.itemNameChecked]}>
          {item.name}
        </Text>
        <View style={styles.itemDetails}>
          <Text style={styles.itemAmount}>{item.amount}</Text>
          {item.store && (
            <>
              <Text style={styles.dotSeparator}>•</Text>
              <Ionicons name="storefront-outline" size={14} color="#666" />
              <Text style={styles.itemStore}>{item.store}</Text>
            </>
          )}
        </View>
      </View>

      {item.price && (
        <Text style={[styles.itemPrice, item.checked && styles.itemPriceChecked]}>
          {item.price}
        </Text>
      )}

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => deleteItem(item.id)}
      >
        <Ionicons name="close-circle" size={24} color="#FF6B6B" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header Stats */}
      <View style={styles.headerStats}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{uncheckedItems.length}</Text>
          <Text style={styles.statLabel}>Items Left</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>${totalPrice.toFixed(2)}</Text>
          <Text style={styles.statLabel}>Est. Total</Text>
        </View>
      </View>

      {/* AI Features */}
      <View style={styles.aiFeatures}>
        <TouchableOpacity style={styles.aiButton} onPress={comparePrice}>
          <Ionicons name="pricetag-outline" size={20} color={PRIMARY_COLOR} />
          <Text style={styles.aiButtonText}>Compare Prices</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.aiButton} onPress={optimizeRoute}>
          <Ionicons name="navigate-outline" size={20} color={PRIMARY_COLOR} />
          <Text style={styles.aiButtonText}>Optimize Route</Text>
        </TouchableOpacity>
      </View>

      {/* Add Item Form */}
      {showAddForm && (
        <View style={styles.addForm}>
          <TextInput
            style={styles.addInput}
            placeholder="Add item..."
            placeholderTextColor="#999"
            value={newItemName}
            onChangeText={setNewItemName}
            autoFocus
          />
          <TouchableOpacity style={styles.addButton} onPress={addItem}>
            <Ionicons name="add-circle" size={32} color={PRIMARY_COLOR} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => {
              setShowAddForm(false);
              setNewItemName('');
            }}
          >
            <Ionicons name="close-circle" size={32} color="#999" />
          </TouchableOpacity>
        </View>
      )}

      {/* Shopping List */}
      <FlatList
        data={[...uncheckedItems, ...checkedItems]}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="cart-outline" size={80} color="#ccc" />
            <Text style={styles.emptyText}>Your shopping list is empty</Text>
            <Text style={styles.emptySubtext}>Add items from recipes or manually</Text>
          </View>
        }
      />

      {/* Bottom Actions */}
      <View style={styles.bottomActions}>
        {checkedItems.length > 0 && (
          <TouchableOpacity style={styles.clearButton} onPress={clearCompleted}>
            <Ionicons name="trash-outline" size={20} color="#fff" />
            <Text style={styles.clearButtonText}>Clear Completed ({checkedItems.length})</Text>
          </TouchableOpacity>
        )}
        
        {!showAddForm && (
          <TouchableOpacity
            style={styles.fab}
            onPress={() => setShowAddForm(true)}
          >
            <Ionicons name="add" size={28} color="#fff" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  headerStats: {
    flexDirection: 'row',
    padding: 15,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  aiFeatures: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    gap: 10,
    marginBottom: 15,
  },
  aiButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: PRIMARY_COLOR,
  },
  aiButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginLeft: 8,
  },
  addForm: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginBottom: 15,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: PRIMARY_COLOR,
  },
  addInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  addButton: {
    marginLeft: 10,
  },
  cancelButton: {
    marginLeft: 5,
  },
  listContent: {
    paddingHorizontal: 15,
    paddingBottom: 100,
  },
  itemContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: 'center',
  },
  itemChecked: {
    opacity: 0.6,
  },
  checkbox: {
    marginRight: 12,
  },
  itemContent: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  itemNameChecked: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  itemDetails: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemAmount: {
    fontSize: 13,
    color: '#666',
  },
  dotSeparator: {
    marginHorizontal: 6,
    color: '#666',
  },
  itemStore: {
    fontSize: 13,
    color: '#666',
    marginLeft: 4,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
    marginRight: 10,
  },
  itemPriceChecked: {
    color: '#999',
  },
  deleteButton: {
    padding: 5,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#999',
    marginTop: 20,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#ccc',
    marginTop: 8,
  },
  bottomActions: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 15,
  },
  clearButton: {
    flexDirection: 'row',
    backgroundColor: '#FF6B6B',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  fab: {
    position: 'absolute',
    bottom: 15,
    right: 15,
    backgroundColor: PRIMARY_COLOR,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
});

