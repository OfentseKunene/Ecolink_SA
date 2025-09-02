import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const logoImg = require("../assets/images/nappies.jpg");
 const logoImgs = require("../assets/images/Toothbrushes.jpg");
 const logoImge = require("../assets/images/VitaminC.jpg");

export default function CartScreen() {
  const router = useRouter();
  
  const [cartItems, setCartItems] = useState([
    {
      id: '1',
      name: 'Aloe Vera Serum',
      price: 99.99,
      quantity: 1,
      image: require("@/assets/images/AloeVera_Serum.jpg"), 
    },
    {
      id: '2',
      name: 'Moringa Powder',
      price: 29.99,
      quantity: 2,
      image: require("@/assets/images/Moringa.jpg"),
    },
    {
      id: '3',
      name: 'Mixed Herbs ',
      price: 89.99,
      quantity: 1,
      image: require("@/assets/images/Mixed_Herbs.jpg"),
    }
  ]);

  const increaseQuantity = (id: string) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id: string) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

const removeItem = (id: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const total = cartItems
    .reduce((sum, item) => sum + item.price * item.quantity, 0)
    .toFixed(2);

  const handleCheckout = () => { 
  router.push({ pathname: './Checkout', 
    params: { total, cartItems: JSON.stringify(cartItems) } });
};

  type CartItem = {
    id: string;
    name: string;
    price: number;
    quantity: number;
    image: any;
  };

  const renderItem = ({ item }: { item: CartItem }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.imageStyling} />

      <View style={styles.rowBetween}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text>Unit: R{item.price.toFixed(2)}</Text>
      </View>

      <View style={styles.quantityRow}>
        <TouchableOpacity
          onPress={() => decreaseQuantity(item.id)}
          style={styles.quantityButton}
        >
<Text style={styles.buttonText}>−</Text>
        </TouchableOpacity>

        <Text style={styles.quantityText}>{item.quantity}</Text>

        <TouchableOpacity
          onPress={() => increaseQuantity(item.id)}
          style={styles.quantityButton}
        >
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>

        <Text style={{ marginLeft: 'auto' }}>
          Subtotal: R{(item.price * item.quantity).toFixed(2)}
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => removeItem(item.id)}
        style={styles.removeButton}
      >
        <Text style={styles.removeButtonText}>Remove Item</Text>
      </TouchableOpacity>
    </View>
  );
return (
    <View style={styles.container}>
      {cartItems.length === 0 ? (
        <Text style={styles.emptyText}>Your cart is empty</Text>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
          />

          <View style={styles.totalRow}>
            <Text style={styles.totalText}>Total:</Text>
            <Text style={styles.totalText}>R{total}</Text>
          </View>

          <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
          <Text style={styles.checkoutText}>Proceed to Checkout</Text>
          </TouchableOpacity>
        </>
      )}
    
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    elevation: 3,
  },
  imageStyling: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginBottom: 10,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  itemName: {
    fontWeight: 'bold',
  },
quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  quantityButton: {
    backgroundColor: '#ddd',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 6,
  },
  quantityText: {
    marginHorizontal: 10,
    fontSize: 16,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  removeButton: {
    marginTop: 10,
    backgroundColor: '#ff4d4d',
    paddingVertical: 6,
    borderRadius: 6,
    alignItems: 'center',
  },
removeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderColor: '#ccc',
    paddingVertical: 12,
    marginTop: 10,
  },
  totalText: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  checkoutButton: {
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 16,
  },
  checkoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
emptyText: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 40,
    color:'#777',
},
bottomButtons: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    backgroundColor: '#fff',
    paddingHorizontal: 20,
  },
   icon: {
    fontSize: 24,
  },
  iconButton: {
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    color: '#333',
    marginTop: 2,
  },
});

