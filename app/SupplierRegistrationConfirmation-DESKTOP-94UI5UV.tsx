import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';

import { StyleSheet, Text, View } from 'react-native';

export default function Confirmation(){
    const router = useRouter();
    useEffect(() => {
        const timer = setTimeout(() => {
          router.push('/Tracking');
        }, 3000);
    
        return () => clearTimeout(timer);
      }, [router]);
    return(
        <View style = {styles.container}>
            <Text style = {styles.title}> REGISTRATION CONFIRMATION</Text>
            <Text style = {styles.subtitle}> Thank you for registering your business with EcoLinkSA</Text>
            <Ionicons name="checkmark-circle" size={100} color="forestgreen" />
            <Text style = {styles.text}>We will keep in touch regarding your status progress via email or call! </Text>
        </View>
    );

}
const styles = StyleSheet.create({
    container:{
      flex:1,
      justifyContent:'center',
      paddingHorizontal: 30,
      backgroundColor: 'white',
      alignItems: 'center'
    },
    title:{
        color: 'forestgreen',
        fontSize: 28,
        textAlign: 'center',
        marginBottom: 15,
        marginTop: 5,
    },
    subtitle:{
        color: 'black',
        fontSize: 22,
        textAlign: 'center',
        marginTop: 15,
        marginBottom: 15
    },

    text:{
        color: 'black',
        fontSize: 14,
        textAlign: 'center',
        marginTop: 15,
        
    }
})


