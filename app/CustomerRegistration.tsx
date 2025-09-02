import { Link } from 'expo-router';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';


export default function RegistrationScreen(){
    const [username, setUsername] = useState('');
    const[emailaddress, setEmailaddress] = useState('');
    const[password, setPassword] = useState('');
    const[confirmPassword, setConfirmPassword] = useState('');



    const handleRegisterDetails = () =>  {
        if (!username || !emailaddress || !password || !confirmPassword){
            Alert.alert('Please ensure that you fill in all the fields!');
             [{
                onPress: () => handleRegisterDetails(),
            }]
            return;
            
        }
        if (password !== confirmPassword){
            Alert.alert ('Your password inputs do no match!');
            [{
                onPress: () => handleRegisterDetails(),
            }]
            return;
        }

        const showAlert = (username: string, handleRegisterDetails: () => void) => {
  Alert.alert(
    `Account successfully created! Welcome, ${username}!`, // Title/message
    undefined, // Optional subtitle/message
    [
      {
        text: 'OK',
        onPress: () => handleRegisterDetails(),
      },
    ]
  );
};
       
    };
   
    return(
        <KeyboardAvoidingView
        style = {{flex: 1}}
        behavior = {Platform.OS === 'ios' ? 'padding' : 'height'}
        >  
            <ScrollView contentContainerStyle = {styles.scrollContainer}>
                <View style = {styles.container}>
                    <Text style = {styles.title1}>Ec🍀Link SA</Text>
                    <Text style = {styles.title2}>Let's get you registered!
                    </Text>
                    <TextInput style = {styles.input} 
                            placeholder = 'Enter Full Name' 
                            value = {username}
                            onChangeText ={setUsername}/>
                    <TextInput style = {styles.input}
                        placeholder = ' Enter Email Address' 
                        value = {emailaddress}
                        onChangeText = {setEmailaddress}
                        keyboardType = 'email-address'
                        autoCapitalize = 'none'/> 
                    <TextInput style = {styles.input}
                        placeholder = 'Enter Your Password'
                        value = {password}
                        onChangeText = {setPassword}                     
                        secureTextEntry/>
                    <TextInput style = {styles.input}
                        placeholder = 'Confirm Your Password'
                        value = {confirmPassword}
                        onChangeText = {setConfirmPassword}
                        secureTextEntry/>
                    <TouchableOpacity onPress = {handleRegisterDetails} style = {styles.button}>
                        <Link href="/CustomerSignIn" style = {styles.buttonText}>CREATE ACCOUNT</Link>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
    

};
    
    const styles = StyleSheet.create({

        scrollContainer: {
            flexGrow: 1,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 20,
        },
        container:{
            flex: 1,
            paddingBottom: 10,
            justifyContent: 'center',
            alignItems: 'center'
        },

        title2: {
            fontSize:16,
            color:'black',
            fontWeight: 'bold',
            marginBottom:20,
            textAlign: 'center',
            backgroundColor: 'white'
        },
        input:{
            height: 50,
            backgroundColor: 'white',
            padding: 12,
            paddingRight: 60,
            marginBottom: 40,
            borderRadius: 8,
            fontSize: 16,
            color: 'black',
            borderColor: 'forestgreen',
            borderWidth: 1,
            alignItems: 'center'
        },        
        button: {
            backgroundColor: 'forestgreen',
            padding: 10,
            borderRadius: 8,
            alignItems: 'center',
            marginTop: 100,
        },
        buttonText: {
            color: 'white',
            fontSize: 16,
            fontWeight: 'bold',
        },
        alert:{
            color: 'black',
            fontSize: 12,
        },

        title1: {
            fontSize: 32,
            fontWeight: 'bold',
            color: '#2e7d32',
            textAlign: 'center'
        },
    });