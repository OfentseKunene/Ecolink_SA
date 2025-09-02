import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import RadioButton from './RadioButton';

export default function PaymentMethod() {

  const [Payment, setPayment] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const handleButtonClick = () => {
    setIsModalVisible(true);
  
  };
  const handleConfirm = () => {
  router.push({
    pathname: './Checkout',
    params: {
      selectedValue,instructions,
      AddressDetails: address,
      PaymentDetails: JSON.stringify(PaymentDetails),
      total: total,
      cartItems: cartItems
    },
  });
};

const {selectedValue,instructions, address, total, cartItems } = useLocalSearchParams();


  const [value, setValue] = useState(false);
  
    const options = [
      { label: <FontAwesome6 name="cc-visa" size={50} color="forestgreen" />, value: 'A' },
      { label: <FontAwesome6 name="cc-mastercard" size={50} color="forestgreen" />, value: 'B' },
    ];
  const [selectedValues, setSelectedValue] = useState('');

  let cards = ''

    if(selectedValues == 'A'){
    cards = 'Visa'
  }
  else if(selectedValues == 'B'){
    cards = 'Mastercard'
  }

  const [Name, setName] = useState('')
  const [CardNumber, setCardNumber] = useState('')
  const [CVV, setCVV] = useState('')
  const [ExpiryDate, setExpiryDate] = useState('')

const PaymentDetails = `${Name}, ${CardNumber}, ${CVV}, ${ExpiryDate}, ${cards}`;



  const handleCloseModal = () => {
    setIsModalVisible(false);
  };

  const [isPressed, setIsPressed] = useState(false);
    const handlePress = () => {
      setIsPressed(!isPressed);
    };
  const [text, setText] = useState('');
  return (
    <View style={styles.container2}>
      <View style={styles.container}>
        {options.map((option) => (
          <RadioButton
            key={option.value}
            label={option.label}
            selected={selectedValues === option.value}
            onPress={() => setSelectedValue(option.value)}
            />
         ))}
      </View>
      <Text></Text>
      <View style={styles.container2}>
        <TextInput
        placeholder='Name On Card'
        editable
        value={Name}
        onChangeText={setName}
        multiline
        numberOfLines={1}
        maxLength={40}
        style={styles.textInput}/>
        <Text>{text}</Text>
      </View>
      <Text></Text>
      <View style={styles.container2}>
        <TextInput
        placeholder='Card Number'
        editable
        value={CardNumber}
        onChangeText={setCardNumber}
        multiline
        numberOfLines={1}
        maxLength={16}
        style={styles.textInput}/>
      </View>
      <Text></Text>
      
      <View style={styles.container}>
        <TextInput
        placeholder='CVV'
        editable
        value={CVV}
        onChangeText={setCVV}
        multiline
        numberOfLines={4}
        maxLength={3}
        style={styles.textInputCVV}/>
     
        <TextInput
        placeholder='Expiray Date'
        editable
        value={ExpiryDate}
        onChangeText={setExpiryDate}
        multiline
        numberOfLines={4}
        maxLength={5}
        style={styles.textInputCVV}/>
      </View>
       <View>
        <Text></Text>
       </View>
         <TouchableOpacity onPress={() => {
    handleButtonClick();  
    handleConfirm();      
  }}  style={styles.button}>
        <Text style={styles.buttonStyleTextConfirm}>Add Payment Details</Text>
      </TouchableOpacity>

      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text>Payment Details Added</Text>
            <Text></Text>
            
            {/* <TouchableOpacity style={styles.button} onPress={handleCloseModal}>
              <Entypo name="thumbs-up" size={24} color="white" />
            </TouchableOpacity> */}
            
          </View>
        </View>
      </Modal>
        
      
    </View>
  )
}
const styles = StyleSheet.create({
  textStyle: {
   color: 'forestgreen',
   fontWeight: "bold",
   fontSize: 16
  },
  textInput: {
    padding: 10,
    height: 40,
    width: 365,
    borderColor: "darkgreen",
    borderWidth: 2,
    alignItems: "center"
  },
  container2:{
    alignItems: 'center',
  },
  textInputCVV: {
    padding: 10,
    height: 40,
    width: 175,
    borderColor: "darkgreen",
    borderWidth: 2,
  },
  subheading: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 18,
    paddingLeft: 10
  },
  Textbox: {
    padding: 10
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: 14
  },
   buttonDelivery: {
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'space-evenly',
    backgroundColor: 'white',
    width: 175,
    height: 55,
    color: "forestgreen",
    borderColor: "lightgrey",
    borderWidth: 2
  },
  buttonStyleText: {
    color: "forestgreen",
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center'
  },
  button: {
    backgroundColor: "forestgreen",
    borderRadius: 10,
    width: 300,
    height: 50,
    textAlign: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center'
  },
  buttonPressed: {
    borderColor: "forestgreen",
    borderWidth: 2

  },
   textPressed: {
    color: 'forestgreen',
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
  buttonStyleTextConfirm: {
    color: "white",
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    borderRadius: 10
  },
});
function geocodeAddress(PaymentDetails: string) {
  throw new Error('Function not implemented.');
}

