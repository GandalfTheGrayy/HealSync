import { Picker } from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native';
import React, { useState } from "react";
import { Alert, Button, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
const Signup = () =>{
    const navigation = useNavigation();
    const [name, setname] = useState<String>();
    const [surname, setSurname] = useState<String>();
    const [email, setemail] = useState<String>();
    const [sex, setSex] = useState<String>();
    const [age, setAge] = useState<String>();
    const [weight, Setweight] = useState<String>();
    const [password, setpassword] = useState<String>();
    const [height, setheight] = useState<String>();
    const [passwordRepeat, setpasswordRepeat] = useState<String>();
    const handleSignup = async () => {
        if (password !== passwordRepeat) {
            Alert.alert("Hata", "Parolalar uyuşmuyor!");
            return;
        }

        const data = {
            name,
            surname,
            email,
            sex,
            age,
            weight,
            height,
            password
        };

        try {
            const response = await fetch('http://10.0.2.2:3000/saveuser', {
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
            navigation.navigate("Signin" as never);
        } catch (error) {
            console.log(error);
        }
    };
    return(
        <View style={style.Mainpage}>
          <ScrollView   showsVerticalScrollIndicator={false}
  showsHorizontalScrollIndicator={false}>
            <Text  style={style.textstyle}>Üye Ol</Text>
            <TextInput style={style.Inputstyle} onChangeText={setname} placeholder="Ad"/>
            <TextInput style={style.Inputstyle} onChangeText={setSurname} placeholder="Soyad"/>
            <TextInput style={style.Inputstyle} onChangeText={setemail} placeholder="email"/>
            <View style={style.pickerStyle}>
                <Picker  selectedValue={sex} onValueChange={(itemValue, itemIndex) => setSex(itemValue)}>
                    <Picker.Item label="Cinsiyetiniz" value="Cinsiyetiniz"/>
                    <Picker.Item label="Erkek" value="Erkek"/>
                    <Picker.Item label="Kadın" value="Kadın"/>
                </Picker>
            </View>
            <TextInput style={style.Inputstyle} onChangeText={setAge} placeholder='yaş' keyboardType='numeric'/>
            <TextInput style={style.Inputstyle} onChangeText={Setweight} placeholder='kilo' keyboardType='numeric'/>
            <TextInput style={style.Inputstyle} onChangeText={setheight} placeholder='boy' keyboardType='numeric'/>
            <TextInput style={style.Inputstyle} onChangeText={setpassword} placeholder="parola"/>
            <TextInput style={style.Inputstyle} onChangeText={setpasswordRepeat} placeholder="parola tekrar"/>
            <Button onPress={handleSignup} title="Üye Ol"/>
            </ScrollView>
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
        fontWeight:'500',
        marginTop: 10
    },
    Inputstyle:{
        width: 200,
        height: 50,
        backgroundColor: '#DFE2EC',
        borderRadius: 16,
        paddingLeft: 10,
        marginTop: 20
    },
    pickerStyle: {
        width: 200,
        backgroundColor: '#DFE2EC',
        borderRadius: 16,
        marginTop: 20
    },
})
export default Signup;