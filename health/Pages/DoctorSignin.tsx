import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
const DoctorSignin = () =>{
    const [email, setemail] = useState<String>();
    const [password, setpassword] = useState<String>(); 
    const handlesubmit = async() =>{
        const data = {
            email,
            password
        };
        try {
            const response = await fetch('http://10.0.2.2:3000/doctorsignin', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            if (!response.ok) {
                throw new Error('Bir hata oluştu!');
            }

            const result = await response.json();
            Alert.alert("Başarılı", "Kayıt başarılı!");
            console.log(result);
        } catch (error) {
            console.log(error);
            Alert.alert("Hata! Tekrar deneyiniz")
        }
    }
    return(
        <View style={style.Mainpage}>
            <Text style={style.textstyle}>Doktor Girişi</Text>
            <TextInput style={style.Inputstyle} onChangeText={setemail} placeholder="email"/>
            <TextInput style={style.Inputstyle} onChangeText={setpassword} placeholder="parola"/>
            <Button onPress={handlesubmit} title="Giriş Yap"/>
        </View>
    );
}
const style = StyleSheet.create({
    Mainpage:{
        width: '100%',
        height:'100%',
        flexDirection:'column',
        gap: 20,
        justifyContent:'center',
        alignItems:'center'
    },
    textstyle:{
        fontSize: 22,
        fontWeight:'500'
    },
    Inputstyle:{
        width: 200,
        height: 50,
        backgroundColor: '#DFE2EC',
        borderRadius: 16,
        paddingLeft: 10
    }
})
export default DoctorSignin;