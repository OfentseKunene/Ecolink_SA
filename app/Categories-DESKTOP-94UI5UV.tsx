import { AntDesign } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function CategoryPC() {
  return (
    <ScrollView>
      <View>
        <Text></Text>
      </View>
      <View style={styles.clearButton}>
      <Link href="/PersonalCare" >
          <Text style={styles.clearButtonTextStyle}>
            Personal Care
            {'                                                '}
            <AntDesign name="right" size={24} color="black" />
          </Text>
      </Link>
      </View>
      
      <View>
        <Text></Text>
      </View>
      <View style={styles.clearButton}>
      <Link href="/HealthCare">
        
          <Text style={styles.clearButtonTextStyle}>
            Health Care
            {'                                                    '}
            <AntDesign name="right" size={24} color="black" />
          </Text>
        
      </Link>
      </View>
    <View>
        <Text></Text>
      </View>
      <View style={styles.clearButton}>
      <Link href="/BabyCare">
          <Text style={styles.clearButtonTextStyle}>
            Baby Care    
            {'                                                     '}
            <AntDesign name="right" size={24} color="black" />
          </Text>
       
      </Link>

       </View>
     
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  
  clearButton: {
    borderBottomColor: 'forestgreen',
    borderTopColor: 'forestgreen',
    borderBottomWidth: 1,
    borderTopWidth: 1,
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    padding: 10
  },
  clearButtonTextStyle: {
    color: 'black',
    fontSize: 18,
    fontWeight: 'bold',
    paddingHorizontal: 10,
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
