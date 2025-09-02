import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ResetPassword() {
  const router = useRouter();

  const [emailAddress, setEmailAddress] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  const handleDetails = () => {
    if (!emailAddress || !newPassword || !confirmNewPassword) {
      Alert.alert('Fill in all the fields provided!');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      Alert.alert('Password does not match.');
      return;
    }
    Alert.alert('You have successfully created a new password');
    // Navigate to sign-in screen after success
    router.push('/CustomerSignIn');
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
          <TextInput
            style={styles.input}
            placeholder="Enter a new password"
            value={newPassword}
            onChangeText={setNewPassword}
            secureTextEntry
          />
          <TextInput
            style={styles.input}
            placeholder="Confirm the new password"
            value={confirmNewPassword}
            onChangeText={setConfirmNewPassword}
            secureTextEntry
          />
          <TouchableOpacity onPress={handleDetails} style={styles.button}>
            <Text style={styles.buttonText}>GO TO SIGN IN</Text>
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