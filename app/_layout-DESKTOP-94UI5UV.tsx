import * as Linking from "expo-linking";
import { Stack, useRouter } from "expo-router";
import { useEffect } from "react";
import './globals.css';

export default function RootLayout() {
  const router = useRouter();

  useEffect(() => {
    const handleDeepLink = (event: Linking.EventType) => {
      const url = event.url;
      if(url.includes("reset-password")){
        router.push("./ResetPasswordPage")
      }
    };

    const subscription = Linking.addEventListener("url", handleDeepLink);

    return () => {
      subscription.remove();
    };
  },[]);

  return(
  <Stack>
    <Stack.Screen name="Welcome" options={{title: 'Welcome'}}/>
    <Stack.Screen name="Cart" options={{title: 'Cart'}}/>
    <Stack.Screen name="Checkout" options={{title: 'Check Out'}}/>
    <Stack.Screen name="BabyBottle" options={{title: 'Biodegradable Baby Bottle'}}/>
    <Stack.Screen name="DeliveryAddress" options={{title: 'Add Address'}}/>
    <Stack.Screen name="Deorderant" options={{title: 'Deorderant'}}/>
    <Stack.Screen name="BabyCare" options={{title: 'Baby Care'}}/>
    <Stack.Screen name="HealthCare" options={{title: 'Health Care & Wellness'}}/>
    <Stack.Screen name="Moringa" options={{title: 'Moringa Powder'}}/>
    <Stack.Screen name="OrderPlaced" options={{title: 'Order Information'}}/>
    <Stack.Screen name="PaymentMethod" options={{title: 'Payment Details'}}/>
    <Stack.Screen name="PersonalCare" options={{title: 'Personal Care & Beauty'}}/>
    <Stack.Screen name="account" options={{title: 'Account'}}/>
    <Stack.Screen name="ForgotPassword" options={{title: 'Forgot Password'}}/>
    <Stack.Screen name="HomePage" options={{title: 'Home Page'}}/>
    <Stack.Screen name="BusinessDocuments" options={{title: 'Business Documents'}}/>
    <Stack.Screen name="CustomerRegistration" options={{title: 'Customer Registration'}}/>
    <Stack.Screen name="CustomerSignIn" options={{title: 'Customer Sign In'}}/>
    <Stack.Screen name="SupplierOrCustomer" options={{title: 'Supplier or Customer'}}/>
    <Stack.Screen name="SupplierRegistration" options={{title: 'Supplier Registration'}}/>
    <Stack.Screen name="SupplierRegistrationConfirmation" options={{title: 'Registration Confirmation'}}/>
    <Stack.Screen name="BusinessSign" options={{title: 'Business Sign In'}}/>
    <Stack.Screen name = "Tracking" options={{title: 'Tracking'}}/>
    <Stack.Screen name = "ResetPasswordPage" options={{title: 'Reset Password'}}/>

  </Stack>
  );
}
