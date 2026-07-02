import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
const DoctorSignup = () =>{
    const navigation = useNavigation();
    const [name, setname] = useState<String>();
    const [surname, setsurname] = useState<String>();
    const [email, setemail] = useState<String>();
    const [password, setpassword] = useState<String>();
    const [passwordRepeat, SetpasswordRepeat] = useState<String>();
    const handleSignup = async () => {
        if (password !== passwordRepeat) {
            Alert.alert("Hata", "Parolalar uyuşmuyor!");
            return;
        }

        const data = {
            name,
            surname,
            email,
            password
        };

        try {
            const response = await fetch('http://10.0.2.2:3000/savedoctor', {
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
            navigation.navigate("DoctorSignin" as never);
        } catch (error) {
            console.log(error);
        }
    };
    return(
        <View style={style.Mainpage}>
            <Text  style={style.textstyle}>Doktor Üye Ol</Text>
            <TextInput style={style.Inputstyle}onChangeText={setname} placeholder="Ad"/>
            <TextInput style={style.Inputstyle} onChangeText={setsurname} placeholder="Soyad"/>
            <TextInput style={style.Inputstyle} onChangeText={setemail} placeholder="email"/>
            <TextInput style={style.Inputstyle} onChangeText={setpassword} placeholder="parola"/>
            <TextInput style={style.Inputstyle} onChangeText={SetpasswordRepeat} placeholder="parola tekrar"/>
            <Button onPress={handleSignup} title="Üye Ol"/>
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
    },
    pickerStyle: {
        width: 200,
        backgroundColor: '#DFE2EC',
        borderRadius: 16
    },
})
export default DoctorSignup;