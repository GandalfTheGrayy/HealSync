import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from "react";
import DoctorSignin from './DoctorSignin';
import DoctorSignup from './DoctorSignup';
import FirstScreen from "./FirstScreen";
import Signin from './Signin';
import Signup from './Signup';
import UserDate from './User/UserDate';
import UserMedicine from './User/UserMedicine';
import UserProfile from './User/UserProfile';
import UserHomePage from './User/userhomepage';
import { useUser } from './usercontext';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { View, Text } from 'react-native';
import { enableScreens } from 'react-native-screens';

// Enable screens for better navigation performance
enableScreens();

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Authentication Navigator
const AuthNavigator = () => (
  <Stack.Navigator initialRouteName="FirstScreen">
    <Stack.Screen options={{headerShown: false}} name="FirstScreen" component={FirstScreen}/>
    <Stack.Screen options={{headerTitle:"Giriş Yap"}} name="Signin" component={Signin}/>
    <Stack.Screen options={{headerTitle:"Üye Ol"}} name="Signup" component={Signup}/>
    <Stack.Screen options={{headerTitle:"Doktor Giriş"}} name="DoctorSignin" component={DoctorSignin}/>
    <Stack.Screen options={{headerTitle:"Doktor Üyelik Oluşturma"}} name="DoctorSignup" component={DoctorSignup} />
  </Stack.Navigator>
);

// User Navigator
const UserTabNavigator = () => (
  <Tab.Navigator screenOptions={{
    headerShown: true,
  }}>
    <Tab.Screen 
      name="Home" 
      component={UserHomePage} 
      options={{ 
        tabBarIcon: () => null,
        headerShown: true,
      }} 
    />
    <Tab.Screen 
      name="Randevu" 
      component={UserDate} 
      options={{ 
        tabBarIcon: () => null,
        headerShown: true,
      }} 
    />
    <Tab.Screen 
      name="İlaçlar" 
      component={UserMedicine} 
      options={{ 
        tabBarIcon: () => null,
        headerShown: true,
      }} 
    />
    <Tab.Screen 
      name="Profil" 
      component={UserProfile} 
      options={{ 
        tabBarIcon: () => null,
        headerShown: true,
      }} 
    />
  </Tab.Navigator>
);

// Main component
const FirstScreenNavigator = () => {
  const { user } = useUser();

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        {!user ? (
          <AuthNavigator />
        ) : user.usertype === 1 ? (
          <UserTabNavigator />
        ) : (
          // Fallback view if user type is not recognized
          <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>Bilinmeyen kullanıcı tipi</Text>
          </SafeAreaView>
        )}
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default FirstScreenNavigator;