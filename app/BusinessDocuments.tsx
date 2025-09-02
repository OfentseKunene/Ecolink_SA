import * as DocumentPicker from 'expo-document-picker';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
type DocumentMap ={
    [key:string]: DocumentPicker.DocumentPickerAsset | undefined;
}
const RequiredDocuments = [
    {key: 'businessCertificate', label: 'Business Registration Certificate'},
    {key: 'greenCert',label: 'Green Certificate'},
    {key: 'taxCertificate',label:'TAX/VAT Certficate'},
    {key: 'bankProof',label: 'Bank confirmation letter'},
    {key: 'proofaddress',label:'Proof of address'},
    {key:'ID',label: 'Owner ID/Passport'},
];

export default function DocumentUploadScreen() {
    const[documents,setDocuments] = useState<DocumentMap>({});
    const router = useRouter();
    const handlePick = async (key: any) => {
        try{
            const result = await DocumentPicker.getDocumentAsync({type: '/'});
            if(result.assets && result.assets.length > 0) {
                setDocuments(prev => ({...prev,[key]: result}));
            }else{
                console.log('User cancelled the document picker');
            }
        } catch (err){
            console.error(err);
            Alert.alert('Error','Failed to pick document');
        }
        router.push('/Welcome');

    };

    const isAllrequiredUpload = RequiredDocuments.every(doc => documents[doc.key]);
    const handleSubmit = () => {
        if (!isAllrequiredUpload){
            Alert.alert('Missing documents', 'Please upload all required documents.');
            return;
        }
        
    };    
    
    return(
        <ScrollView contentContainerStyle ={styles.container}>
            <Text style={styles.header}> Upload documents</Text>

            {RequiredDocuments.map(doc =>(
                <View key={doc.key} style={styles.uploadBlock}>
                    <Text style={styles.label}>{doc.label}</Text>
                    <TouchableOpacity style={styles.uploadButton} onPress={() => handlePick(doc.key)}>
                        <Text style={styles.uploadText}>
                            {documents[doc.key]?.name ?? 'Choose File'}
                        </Text>
                    </TouchableOpacity>
                </View>
            ))}
            <TouchableOpacity
                style = {[styles.submitButton,{backgroundColor: 'forestgreen'}]}
                onPress={() => router.push('/SupplierRegistrationConfirmation')}
                
            >
                <Text style ={styles.submitText}>Submit Documents</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}
const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#fff',
    },
    header:{
        fontSize: 22,
        fontWeight: '600',
        marginBottom: 20,
    },
    uploadBlock: {
        marginBottom: 16
    },
    label:{
        fontSize:16,
        marginBottom:6,
    },
    uploadButton:{
       padding:12,
       backgroundColor: '#f0f0f0',
       borderRadius: 8, 
    },
    uploadText:{
        color:'#555',
    },
    submitButton:{
        marginTop: 30,
        padding: 15,
        borderRadius: 10,
        alignItems: 'center'
    },
    submitText:{
        color:'white',
        fontWeight:'600',
    },
});