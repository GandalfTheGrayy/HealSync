import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";
const FirstScreen = () =>{
    const navigation = useNavigation();

    return(
        <View style={style.MainPage}>
            <Text style={style.textstyle} >HealthApp</Text>
            <Button onPress={() =>{navigation.navigate("Signup" as never)}}title="Üye Ol"/>
            <Button onPress={() =>{navigation.navigate("Signin" as never)}}title="Giriş Yap"/>
            <Button onPress={() =>{navigation.navigate("DoctorSignin" as never)}} title="Doktor Girişi"/>
            <Button onPress={() =>{navigation.navigate("DoctorSignup" as never)}}title="Doktor Üyelik"/>
        </View>
    )
}
const style = StyleSheet.create({
    MainPage:{
        width:'100%',
        height:'100%',
        flexDirection:'column',
        justifyContent:'center',
        alignItems:'center',
        gap: 30
    },
    textstyle:{
        fontSize: 22,
        fontWeight:'500'
    }
});
export default FirstScreen;