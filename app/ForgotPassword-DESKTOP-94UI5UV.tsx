import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { supabase } from "../supabase";


export default function ResetPassword() {
  const router = useRouter();

  const [emailAddress, setEmailAddress] = useState('');
  

  const handleResetRequest = async () => {
    if(!emailAddress){
      Alert.alert("Missing email", "Please enter your email address");
      return;
    }

    const {error} = await supabase.auth.resetPasswordForEmail(emailAddress,{
      redirectTo:"ecolinksa://reset-password",
    });

    if (error){
      Alert.alert("Error",error.message);
    }else {
      Alert.alert("Check your email","We've sent a password reset link");
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.container}>
          <Text style={styles.title1}>Ec🍀Link SA</Text>
          <Text>Create your new password:</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter email address"
            value={emailAddress}
            onChangeText={setEmailAddress}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          
          <TouchableOpacity onPress={handleResetRequest} style={styles.button}>
            <Text style={styles.buttonText}>Send Reset Link</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 100,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  title1: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2e7d32',
    textAlign: 'center',
    paddingBottom: 20,
  },
  input: {
    color: 'black',
    fontSize: 16,
    backgroundColor: 'white',
    width: '100%',
    padding: 14,
    marginBottom: 15,
    borderRadius: 8,
    borderColor: 'forestgreen',
    borderWidth: 1, // Add border width for visible borders
  },
  button: {
    backgroundColor: 'forestgreen',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
});