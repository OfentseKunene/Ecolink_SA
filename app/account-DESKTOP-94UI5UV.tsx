
import { FontAwesome } from '@expo/vector-icons';
import Entypo from '@expo/vector-icons/Entypo';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import { Link, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Alert, Button, FlatList, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import WelcomeScreen from './Welcome';



 type RootStackParamList = {
  Main: undefined
  UserDetails: undefined
  OrderHistory: undefined;
  Rewards: undefined;
  Settings: undefined;
  EditProfile: undefined;
  LanguageSettings: undefined;
  NotificationsSettings: undefined;
  AddAccount: undefined;
  Login: undefined;
  Register: undefined;
  
  
};

const Stack = createNativeStackNavigator();
 const AccountScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <View style={styles.topke}>
      <Text style={styles.welcome}>Welcome,</Text>
      <Text style={styles.username}>Ofentse Kunene</Text>
         
       
         <TouchableOpacity style={styles.item} onPress = {() => navigation.navigate('UserDetails')}>
        <FontAwesome name="user" size = {30} color = "forestgreen" />
        <Text style={styles.card2}>Account Details</Text>
        </TouchableOpacity>
        </View>
        <View style={{ height: 1, backgroundColor: '#e0e0e0', marginVertical: 10 }} />
        <TouchableOpacity style={styles.item} onPress = {() => navigation.navigate('Order History')}>
        <FontAwesome name="history" size = {30} color = "forestgreen" />
        <Text style={styles.card2}>Order History</Text>
        </TouchableOpacity>
        <View style={{ height: 1, backgroundColor: '#e0e0e0', marginVertical: 10 }} />
        <TouchableOpacity style={styles.item} onPress = {() => navigation.navigate('Returns')}>
        <FontAwesome name="reply" size = {30} color = "forestgreen" />
        <Text style={styles.card2}>Returns</Text>
        </TouchableOpacity>
        <View style={{ height: 1, backgroundColor: '#e0e0e0', marginVertical: 10 }} />
        <TouchableOpacity style={styles.item} onPress = {() => navigation.navigate('My Rewards')}>
        <FontAwesome name="gift" size = {30} color = "forestgreen" />
        <Text style={styles.card2}>My Rewards</Text>
        </TouchableOpacity>
         <View style={{ height: 1, backgroundColor: '#e0e0e0', marginVertical: 10 }} />
        <TouchableOpacity style={styles.item} onPress = {() => navigation.navigate('Settings')}>
        <FontAwesome name="cog" size = {30} color = "forestgreen" />
        <Text style={styles.card2}>Settings</Text>
        </TouchableOpacity>
        <View style={{ height: 1, backgroundColor: '#e0e0e0', marginVertical: 10 }} />
        <TouchableOpacity style={styles.item} onPress = {() => navigation.navigate('Help and Support')}>
        <FontAwesome name="question" size = {30} color = "forestgreen" />
        <Text style={styles.card2}>Help</Text>
        </TouchableOpacity>
        <View style={{ height: 1, backgroundColor: '#e0e0e0', marginVertical: 10 }} />
        <TouchableOpacity style={styles.item} onPress = {() => handleLogout(navigation)}>
        <FontAwesome name="sign-out" size = {30} color = "forestgreen" />
        <Text style={styles.card2}>LogOut</Text>
        </TouchableOpacity>

      <View style={styles.privacyContainer}>
      <Text style={styles.privacy}>Privacy Policy  · Terms of Service</Text>
      </View>
     
      <StatusBar style="auto" />
            <View style={styles.bottomButtons}>
                    <TouchableOpacity style={styles.iconButton}>
                      <Text style={styles.icon}><FontAwesome name="home" size={24} color="forestgreen" />
                    </Text>
                      <Text style={styles.label}>Home</Text>
                    </TouchableOpacity>
            
                    <TouchableOpacity style={styles.iconButton}>
                      <Link href="/Categories"><Text style={styles.icon}><MaterialIcons name="category" size={24} color="forestgreen" />
                    </Text></Link>
                      <Text style={styles.label}>Categories</Text>
                    </TouchableOpacity>
            
                    <TouchableOpacity style={styles.iconButton} >
                      <Link href="/Cart"><Text style={styles.icon}><Entypo name="shopping-cart" size={24} color="forestgreen" />
                    </Text></Link>
                      <Text style={styles.label}>Cart</Text>
                    </TouchableOpacity>
            
                    <TouchableOpacity style={styles.iconButton}>
                      <Link href="/account"><Text style={styles.icon}><MaterialCommunityIcons name="account" size={24} color="forestgreen" />
                      </Text></Link>
                      <Text style={styles.label}>Account</Text>
                    </TouchableOpacity>
                    
                  </View>
    </View>
    
  );
}

const Divider = () => (
  <View
    style={{
      height: 1,
      backgroundColor: "#ccc",
      marginHorizontal: 54
    }}
  />
);
const UserDetailsScreen = () => {
const user = {
name: 'Ofentse',
surname: 'Kunene',
email: 'ofentsekunene222@gmail.com'
};

return (
<View style={styles.container}>
    <View>
<Text style={styles.heading}>Account Details</Text>
<Text style={styles.detail}>Name: {user.name}</Text>
<Text style={styles.detail}>Surname: {user.surname}</Text>
<Text style={styles.detail}>Email: {user.email}</Text>
    </View>
<View style={styles.buttonContainer}>
<Button color={'forestgreen'} title="Add Another Account" onPress={() => {}}></Button>
</View>
</View> );
};

const OrderHistoryScreen = () => {
  const orders = [
    { id: '1', item: 'Nappies', date: '2025-07-20', price: 'R289.99' },
    { id: '2', item: 'Bamboo Toothbrush', date: '2025-07-18', price: 'R119.99' },
    { id: '2', item: 'Bamboo Toothbrush', date: '2025-07-18', price: 'R119.99' },
    { id: '3', item: 'Vitamin C', date: '2025-07-10', price: 'R89.99' },

    
 
  ];


  const groupedOrders: { [date: string]: { total: number; items: string[] } } = {};

  orders.forEach((order) => {
    const price = parseFloat(order.price.replace('R', '')) || 0;
    if (!groupedOrders[order.date]) {
      groupedOrders[order.date] = { total: 0, items: [] };
    }
    groupedOrders[order.date].total += price;
    groupedOrders[order.date].items.push(order.item);
  });


  const summaryData = Object.keys(groupedOrders).map((date) => ({
    date,
    total: groupedOrders[date].total.toFixed(2),
    items: groupedOrders[date].items,
  }));

  return (
    <View style={styles.container}>
     
      <FlatList
        data={summaryData}
        keyExtractor={(item) => item.date}
        renderItem={({ item }) => (
          <View style={styles.orderSummary}>
            <Text style={styles.date}>Date: {item.date}</Text>
            <Text style={styles.detail}>Items: {item.items.join(', ')}</Text>
            <Text style={styles.total}>Total Spent: R{item.total}</Text>
          </View>
        )}
        ListEmptyComponent={<Text>No orders found.</Text>}
      />
    </View>
  );
};
const ReturnsScreen = () => {
 const [returns, setReturns] = useState([
    { id: '1', item: 'Nappies', date: '2025-07-20', status: 'Not Requested' },
    { id: '2', item: 'Vitamin C', date: '2025-07-10', status: 'Returned' },
  ]);

  const handleReturn = (id: string) => {
    setReturns(prev =>
      prev.map(r => r.id === id ? { ...r, status: 'Return Requested' } : r)
    );
  };

  return (
    <View style={styles.container}>
     
      <FlatList
        data={returns}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.orderItem}>
            <Text style={styles.detail}>{item.item}</Text>
            <Text style={styles.subdetail}>Ordered: {item.date}</Text>
            <Text style={styles.subdetail}>Status: {item.status}</Text>
            {item.status === 'Not Requested' && (
              <TouchableOpacity
                style={styles.button}
                onPress={() => handleReturn(item.id)}
              >
                <Text style={styles.buttonText}>Request Return</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      />
    </View>
  );
};

const RewardsScreen = () => {
  const orders = [
    {
      id: '1',
      date: '2025-07-10',
      items: [
        { name: 'Vitamin C', price: 89.99 },
       
      ],
    },
    {
      id: '2',
      date: '2025-07-18',
      items: [{ name: 'Bamboo Toothbrush', price: 119.99 }],
    },
    {
      id: '3',
      date: '2025-08-20',
      items: [{ name: 'Nappies', price: 289.99 }],
    },
  ];

  const calculateDiscount = (total: number) => {
    if (total > 350) return 20; 
    if (total > 250) return 15; 
    if (total > 100) return 5;  
    return 0; 
  };

  const rewardEntries = orders.map((order) => {
    const total = order.items.reduce((sum, item) => sum + item.price, 0);
    const discountPercent = calculateDiscount(total);
    const discountAmount = (discountPercent / 100) * total;
    const finalPrice = total - discountAmount;

    return {
      id: order.id,
      activity: `Order on ${order.date} (Total: R${total.toFixed(2)})`,
      discount: `${discountPercent}%`,
      saved: `You save: R${discountAmount.toFixed(2)}`,
      finalPrice: `Final price: R${finalPrice.toFixed(2)}`,
    };
  });

  return (
    <View style={styles.container}>
    <FlatList
        data={rewardEntries}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.orderItem}>
            <Text style={styles.detail}>{item.activity}</Text>
            <Text style={styles.subdetail}>Discount: {item.discount}</Text>
            <Text style={styles.subdetail}>{item.saved}</Text>
            <Text style={styles.subdetail}>{item.finalPrice}</Text>
          </View>
        )}
      />
    </View>
  );
};


const SettingsScreen = () => {
 const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.settingItem}
        onPress={() => navigation.navigate('Notification Settings')}
      >
        <Text style={styles.detail}>Notifications Settings</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.settingItem}
        onPress={() => navigation.navigate('Language Settings')}
      >
        <Text style={styles.detail}>Language Settings</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.settingItem}
        onPress={() => navigation.navigate('App Version')}
      >
        <Text style={styles.detail}>App Version</Text>
      </TouchableOpacity>
    </View>
  );
};

const NotificationSettings = () => {
  const [enabled, setEnabled] = useState(true);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Notifications</Text>
      <Switch value={enabled} onValueChange={setEnabled} />
    </View>
  );
};
const LanguageSettings = () => {
  const [language, setLanguage] = useState('en');

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Select Language</Text>
      <Picker
        selectedValue={language}
        onValueChange={(value) => setLanguage(value)}
        style={styles.picker}
      >
        <Picker.Item label="English" value="en" />
        <Picker.Item label="isiZulu" value="zu" />
        <Picker.Item label="Sesotho" value="st" />
      </Picker>
    </View>
  );
};
const AppVersion = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>App Version</Text>
      <Text style={styles.versionText}>Version: 1.0.0</Text>
      <Text style={styles.notes}>- Initial release with user profile, order history, and eco rewards features.</Text>
    </View>
  );
};


const HelpScreen = () => {
  return (
    <View style={styles.container}>
   

      <View style={styles.helpSection}>
        <Text style={styles.detail}>🛒 How to Place an Order</Text>
        <Text style={styles.subdetail}>Browse products, add to cart, and complete checkout under 'Payment Method'.</Text>
      </View>

      <View style={styles.helpSection}>
        <Text style={styles.detail}>↩️ How to Return a Product</Text>
        <Text style={styles.subdetail}>Go to the Returns section and submit a return request with reason.</Text>
      </View>

      <View style={styles.helpSection}>
        <Text style={styles.detail}>🎁 Understanding Rewards</Text>
        <Text style={styles.subdetail}>Get up to 20% discount off your purchase if you buy items worth R350 OR more.</Text>
      </View>

      <View style={styles.helpSection}>
        <Text style={styles.detail}>📞 Need Help?</Text>
        <Text style={styles.subdetail}>Contact us at: support@ecolink.co.za</Text>
        <Text style={styles.subdetail}>Customer Care Line: 081 277 4449</Text>
      </View>
    </View>
  );
};
const handleLogout = async (navigation: any) => {
  try {
    await AsyncStorage.clear();

    Alert.alert(
      'Logged Out',
      'You have been logged out of your account.',
      [
        {
          text: 'OK',
          onPress: () => navigation.navigate('Welcome'),
        },
      ],
      { cancelable: false }
    );
  } catch (e) {
    console.error('Logout error:', e);
  }
};

export default function App() {
  return (
     
      <Stack.Navigator>
        <Stack.Screen name="Main" component={AccountScreen} options = {{headerShown: false}}/>
         <Stack.Screen name="UserDetails" component={UserDetailsScreen} />
        <Stack.Screen name="Order History" component={OrderHistoryScreen}/>
        <Stack.Screen name="Returns" component={ReturnsScreen}/>
        <Stack.Screen name="My Rewards" component={RewardsScreen}/>
        <Stack.Screen name="Help and Support" component={HelpScreen}/>
        <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="Notification Settings" component={NotificationSettings} />
        <Stack.Screen name="Language Settings" component={LanguageSettings} />
        <Stack.Screen name="App Version" component={AppVersion} />
        

      </Stack.Navigator>
     
    
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topke:{
    marginTop: 50,
    fontSize: 30,

  },
  title: {
    fontSize: 30,
    marginTop: 20,
  },
  card: {
    backgroundColor: '#fff',
    fontSize: 22,
    marginTop: 2,
  },
  card1: {
    backgroundColor: '#fff',
    fontSize: 22,
    marginTop: 90,
  },
   row: {
    flexDirection: 'row',      
    alignItems: 'center',      
    marginBottom: 20,          
  },
  card2: {
    fontSize: 18,
    marginLeft: 10,
  },
  
  lad: {
    flexDirection: 'row',      
    alignItems: 'center',      
    marginBottom: 20,
    marginTop: 40,  
  },
  privacyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
  },
  privacy: {
    textAlign: 'center',
    fontSize: 20,
    color: 'gray',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
  },
   heading: {
fontSize: 24,
fontWeight: 'bold',
marginBottom: 20,
},detail: {
 fontSize: 18,
    marginVertical: 5,
  },
  buttonContainer: {
    marginTop: 30,
  },
 subdetail: { 
  fontSize: 14, 
  color: 'forestgreen' 
},
orderItem: {
    marginBottom: 15,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
  },
  welcome: {
  fontSize: 26,
  fontWeight: 'bold',
},
username: {
  fontSize: 22,
  fontWeight: '600',
  color: 'bold',
},
button: {
  marginTop: 10,
  backgroundColor: 'forestgreen',
  padding: 10,
  borderRadius: 8,
},
buttonText: {
  color: '#fff',
  fontWeight: 'bold',
  textAlign: 'center',
},
totalPoints: {
  fontSize: 22,
  fontWeight: 'bold',
  color: 'forestgreen',
  marginBottom: 20,
},
settingItem: {
  marginVertical: 15,
  padding: 10,
  backgroundColor: '#fff',
  borderRadius: 8,
},
helpSection: {
  marginBottom: 20,
  padding: 15,
  backgroundColor: '#fff',
  borderRadius: 8,
},
orderSummary: {
    backgroundColor: '#f2f2f2',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
  },
  date: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  total: {
    fontSize: 15,
    fontWeight: '600',
    color: 'green',
  },
  picker: {
    height: 50,
    width: '100%',
  },
    versionText: {
    fontSize: 16,
    marginBottom: 5,
  },
  notes: {
    fontSize: 14,
    color: 'gray',
  },
   header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  item: {
    flexDirection: "row",      
    alignItems: "center",       
    paddingHorizontal: 16,
    height: 55,                   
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




