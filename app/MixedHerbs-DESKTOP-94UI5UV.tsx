import Entypo from '@expo/vector-icons/Entypo';
import { Link } from 'expo-router';
import React, { useState } from 'react';
import { Image, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


export default function ProductDetails(){
   const [isModalVisible, setIsModalVisible] = useState(false);

    const handleButtonClick = () => {
      setIsModalVisible(true);
    };

    const handleCloseModal = () => {
      setIsModalVisible(false);
    };

    const mixedHerbs = {
    name: 'Mixed Herbs',
    description1: 'Boost your overall wellness with our organic Mixed Herbs blend.',
    description2: 'Packed with powerful natural ingredients like Moringa, Spirulina, and Buchu to support immunity, digestion, and detoxification.',
    grams: '100g',
    price: 79.99,
    grade: 'A+',
    image: '@/assets/images/MixedHerbs.jpg',
    };

    return (
  <ScrollView contentContainerStyle={styles.container}>
    <View style={styles.container2}>
      <Text></Text>
      <Link href="/Cart">
        <Entypo name="shopping-cart" size={35} color="forestgreen" />
      </Link>
    </View>

    <Image source={require('@/assets/images/Mixed_Herbs.jpg')} style={styles.image} />

    <View>
      <Text style={styles.name}>{mixedHerbs.name}</Text>
    </View>
    <Text style={styles.description1}>{mixedHerbs.description1}</Text>
    <Text style={styles.description2}>{mixedHerbs.description2}</Text>
    <Text style={styles.grams}>{mixedHerbs.grams}</Text>

    <View style={styles.infoRow}>
      <Text style={styles.grade}>Grade: {mixedHerbs.grade}</Text>
      <Text style={styles.price}>Price: R{mixedHerbs.price.toFixed(2)}</Text>
    </View>


          <View className='flex-3'>
      
        </View>
        <View style={styles.container}>
      <TouchableOpacity onPress = {handleButtonClick} style = {styles.button}>
          <Text style = {styles.buttonText}> Add To Cart</Text>
    
      </TouchableOpacity>

      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text>This Item has been added to your cart!</Text> 
            <Text></Text>
             <TouchableOpacity onPress = {handleCloseModal} style = {styles.button}>
              <Entypo name="thumbs-up" size={24} color="black" />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>

    </ScrollView>
    
        );
    
    }
    const styles = StyleSheet.create({
    container: {
        padding: 20,
        alignItems: 'center',
        backgroundColor: 'white'
    },
    container2: {
    flexDirection: 'row',
    justifyContent: 'space-between', 
    alignItems: 'center', 
  },
    image:{
        width: '100%',
        height: 450,
        borderRadius: 12,
        marginBottom: 20,
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'forestgreen',
        marginBottom: 10,
        textAlign: 'center',
    },
    description1:{
        fontSize: 16,
        color: 'black',
        marginBottom: 20,
        textAlign: 'center',
    },
    description2:{
        fontSize: 16,
        color: 'balck',
        marginBottom: 20,
        textAlign: 'center',
    },
    infoRow:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%'
    },
    price: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black'
    },
    grade: {
        fontSize: 18,
        color: 'black'
    },
    weight: {
        color: 'black',
        fontSize: 14,
    },
    grams: {
        color: 'black',
        fontSize: 14,
    },
    button: {
        backgroundColor: 'forestgreen',
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 8,
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
    },
    modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },

})