import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Link, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Alert, FlatList, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

type ProductRoute = '/AloeVera' | '/Moringa' | '/MixedHerbs';

type Product = {
  id: string;
  name: string;
  route: string;
  image: any;
};

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Aloe Vera Serum',
    route: '/AloeVera',
    image: require('@/assets/images/AloeVera_Serum.jpg'),
  },
  {
    id: '2',
    name: 'Moringa Powder',
    route: '/Moringa',
    image: require('@/assets/images/Moringa.jpg'),
  },
  {
    id: '3',
    name: 'Mixed Herbs',
    route: '/MixedHerbs',
    image: require('@/assets/images/Mixed_Herbs.jpg'),
  },
];

export default function HomeScreen() {
  const router = useRouter();
 type ProductRoute = '/AloeVera' | '/Moringa' | '/MixedHerbs';

type Product = {
  id: string;
  name: string;
  route: ProductRoute;
  image: any;
};

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Aloe Vera Serum',
    route: '/AloeVera',
    image: require('@/assets/images/AloeVera_Serum.jpg'),
  },
  {
    id: '2',
    name: 'Moringa Powder',
    route: '/Moringa',
    image: require('@/assets/images/Moringa.jpg'),
  },
  {
    id: '3',
    name: 'Mixed Herbs',
    route: '/MixedHerbs',
    image: require('@/assets/images/Mixed_Herbs.jpg'),
  },
];
 
  const [searchText, setSearchText] = useState('');

  const filteredProducts = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    if (!query) return [];
    return PRODUCTS.filter(product =>
      product.name.toLowerCase().includes(query)
    );
  }, [searchText]);

  const handleSearch = () => {
    const result = PRODUCTS.find(item =>
      item.name.toLowerCase().includes(searchText.trim().toLowerCase())
    );

    if (result) {
      router.push(result.route);
    } else {
      Alert.alert('No matching product found.');
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <TextInput
          style={styles.input}
          placeholder="Search products..."
          placeholderTextColor="#999"
          value={searchText}
          onChangeText={setSearchText}
          onSubmitEditing={handleSearch}
        />

        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>

        <FlatList
          data={filteredProducts}
          keyExtractor={item => item.id}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          contentContainerStyle={styles.listContainer}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => router.push(item.route)} 
            >
              <Image source={item.image} style={styles.image} />
              <Text style={styles.caption}>{item.name}</Text>
            </TouchableOpacity>
          )}
        />
        {/* Categories */}
        <View style={styles.categoryBlock}>
          <Text style={styles.categoryText}>BEST SELLING PRODUCTS</Text>

          <View style={styles.categoryItem}>
            <Text style={styles.categoryTitle}>Health Care</Text>
            <View style={styles.Productscontainer}>

        <View style={styles.item}>
        <TouchableOpacity onPress={() => router.push('/AloeVera')}>
          <Image 
            source={require('@/assets/images/AloeVera_Serum.jpg')} 
            style={styles.categoryImage} 
          />
        </TouchableOpacity>
        <Text style={styles.caption}>Aloe Serum</Text>
      </View>

      <View style={styles.item}>
      <TouchableOpacity onPress={() => router.push('/Moringa')}>
          <Image source={require('@/assets/images/Moringa.jpg')} style={styles.categoryImage} />
        </TouchableOpacity>
        <Text style={styles.caption}>Moringa</Text>
        </View>
      
       <View style={styles.item}>
      <TouchableOpacity onPress={() => router.push('/MixedHerbs')}>n
          <Image source={require('@/assets/images/Mixed_Herbs.jpg')} style={styles.categoryImage} />
      </TouchableOpacity>
      <Text style={styles.caption}>Mixed Herbs</Text>
        </View>
       </View>
</View>
      <View style={styles.categoryItem}>
      <Text style={styles.categoryTitle}>PERSONAL CARE</Text>
      <View style={styles.Productscontainer}>

       <View style={styles.item}>
      <TouchableOpacity onPress={() => router.push('/CharcoalToothpaste')}>
          <Image source={require('@/assets/images/CharcoalToothpaste.jpg')} style={styles.categoryImage} />
      </TouchableOpacity>
      <Text style={styles.caption}>Toothpaste</Text>
        </View>
      
      <View style={styles.item}>
        <TouchableOpacity onPress={() => router.push('/Deorderant')}>
          <Image source={require('@/assets/images/Deorderant.jpg')} style={styles.categoryImage} />
        </TouchableOpacity>
        <Text style={styles.caption}>Deorderant</Text>
        </View>
        <View style={styles.item}>
          <TouchableOpacity onPress={() => router.push('/Breastpads')}>
          <Image source={require('@/assets/images/Breastpads.jpg')} style={styles.categoryImage} />
          </TouchableOpacity>
          <Text style={styles.caption}>Breast pads</Text>
        </View>
      </View>
      <View style={styles.categoryItem}>
        <Text style={styles.categoryTitle}>BABY CARE</Text>
        <View style={styles.Productscontainer}>

          <View style={styles.item}>
              <TouchableOpacity onPress={() => router.push('/BabyBottle')}>
              <Image source={require('@/assets/images/babyBottle.jpg')} style={styles.categoryImage} />
              </TouchableOpacity>
              <Text style={styles.caption}>Baby Bottle</Text>
          </View>

          <View style={styles.item}>
              <TouchableOpacity onPress={() => router.push('/BabyCare')}>
              <Image source={require('@/assets/images/nappies.jpg')} style={styles.categoryImage} />
              </TouchableOpacity>
              <Text style={styles.caption}>Nappies</Text>
          </View>
          <View style={styles.item}>
              <TouchableOpacity onPress={() => router.push('/TeethingGel')}>
              <Image source={require('@/assets/images/TeethingGel.jpg')} style={styles.categoryImage} />
              </TouchableOpacity> 
              <Text style={styles.caption}>Teething Gel</Text>
              </View>  
          </View>
            </View>
          </View>
        </View>
        </ScrollView>
      
      {/* Bottom navigation buttons */}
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
      <TouchableOpacity onPress={() => router.push('/tips')} style={{ position: 'absolute', bottom: 70, right: 20 }}>
      <Text style={{ color: 'green', textDecorationLine: 'underline' }}>
        Educational tips 
      </Text>
    </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    paddingBottom: 80,
    flex: 1,
    flexDirection:'row',
    alignItems: 'center', 
    },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    height: 44,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    marginBottom: 12,
  },
    card: {
    flex: 1,
    margin: 6,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    alignItems: 'center',
    elevation: 2,
  },
  image: { 
    width: 100, 
    height: 100, 
    borderRadius: 8 
  },
  caption: { 
    marginTop: 8, 
    fontSize: 14, 
    fontWeight: '500', 
    textAlign: 'center' 
  },
  categoryBlock: {
    marginTop: 20,
    alignItems: 'center',
  },
  categoryItem: {
    marginBottom: 20,
    alignItems: 'center',
  },
  categoryTitle: {
    fontSize: 10,
    fontWeight: '600',
    color: 'black',
    marginBottom: 5,
  },
  categoryText:{
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 5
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
  Productscontainer:{
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10
  },
  iconButton: {
    alignItems: 'center',
  },
  icon: {
    fontSize: 24,
  },
  label: {
    fontSize: 12,
    color: '#333',
    marginTop: 2,
  },
  categoryImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginBottom: 5,
  }, 
  item: {
  alignItems: 'center',
  marginHorizontal: 10,
},
searchButton: {
  backgroundColor: 'forestgreen',
  paddingVertical: 10,
  paddingHorizontal: 20,
  borderRadius: 8,
  marginBottom: 20,
},
searchButtonText: {
  color: 'white',
  fontWeight: '600',
  textAlign: 'center',
},
 input2: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    marginVertical: 12,
    backgroundColor: '#fff',
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#f9f9f9',
  },
  resultImage: {
    width: 40,
    height: 40,
    borderRadius: 6,
    marginRight: 12,
  },
  resultText: {
    fontSize: 16,
    color: '#333',
  },
  listContainer: {
    paddingBottom: 20,
  },
});