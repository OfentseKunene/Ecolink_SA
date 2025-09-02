import { Stack } from "expo-router";

import './globals.css';

export default function RootLayout() {

return(

<Stack>
<Stack.Screen name="Welcome" options={{title: 'Welcome'}}/>
<Stack.Screen name="CustomerRegistration" options={{title: 'Customer Registration'}}/>
<Stack.Screen name="CustomerSignIn" options={{title: 'Customer Sign In'}}/>
<Stack.Screen name="SupplierOrCustomer" options={{title: 'Supplier or Customer'}}/>
<Stack.Screen name="SupplierRegistration" options={{title: 'Supplier Registration'}}/>
<Stack.Screen name="SupplierRegistrationConfirmation" options={{title: 'Registration Confirmation'}}/>
<Stack.Screen name="BusinessDocuments" options={{title: 'Business Documents'}}/>
<Stack.Screen name="Cart" options={{title: 'Cart'}}/>
<Stack.Screen name="Checkout" options={{title: 'Check Out'}}/>
<Stack.Screen name="BabyBottle" options={{title: 'Biodegradable Baby Bottle'}}/>
<Stack.Screen name="DeliveryAddress" options={{title: 'Add Address'}}/>
<Stack.Screen name="Deorderant" options={{title: 'Deorderant'}}/>
<Stack.Screen name="BabyCare" options={{title: 'Baby Care'}}/>
<Stack.Screen name="HealthCare" options={{title: 'Health Care & Wellness'}}/>
<Stack.Screen name="Moringa" options={{title: 'Moringa Powder'}}/>
<Stack.Screen name="Toothbrushes" options={{title: 'Bamboo Toothbrushes'}}/>
<Stack.Screen name="nappies" options={{title: 'Biodegradable Nappies'}}/>
<Stack.Screen name="VitaminC" options={{title: 'Vitamin C'}}/>
<Stack.Screen name="CharcoalToothpaste" options={{title: 'Charcoal Toothpaste'}}/>
<Stack.Screen name="TeethingGel" options={{title: 'Teething Gel'}}/>
<Stack.Screen name="Breastpads" options={{title: 'Breast Pads'}}/>
<Stack.Screen name="MixedHerbs" options={{title: 'Mixed Herbs'}}/>
<Stack.Screen name="OrderPlaced" options={{title: 'Order Information'}}/>
<Stack.Screen name="PaymentMethod" options={{title: 'Payment Details'}}/>
<Stack.Screen name="PersonalCare" options={{title: 'Personal Care & Beauty'}}/>
<Stack.Screen name="account" options={{title: 'Account'}}/>
<Stack.Screen name="ForgotPassword" options={{title: 'Forgot Password'}}/>
<Stack.Screen name="HomePage" options={{title: 'Home Page'}}/>
</Stack>
);

}