import React, { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useUser } from "../usercontext";
const UserProfile = () =>{
    const {user, logout } = useUser();
    useEffect(() => {
        if (user && user.userid) {
            fetch(`http://10.0.2.2:3000/user/${user.userid}`, { method: 'GET' })
                .then(response => response.json())
                .then(data => {
                    setname(data.name),
                    setSurname(data.surname),
                    setAge(data.age),
                    setSex(data.sex),
                    Setweight(data.weight),
                    setemail(data.email);
                })
                .catch(error => {
                    console.error('Veri alınamadı:', error);
                });
        }
    }, [user]);
    const handlelogout = () =>{
        logout();
    }
    const [name, setname] = useState<String>();
    const [surname, setSurname] = useState<String>();
    const [email, setemail] = useState<String>();
    const [sex, setSex] = useState<String>();
    const [age, setAge] = useState<String>();
    const [weight, Setweight] = useState<String>();
    const [password, setpassword] = useState<String>();
    return(
        <View style={style.mainpage}>
            <ScrollView style={style.scrollstyle}>
                <TextInput style={style.Inputstyle} placeholder="İsminiz" onChangeText={setname}/>
                <TextInput style={style.Inputstyle} placeholder="surname" onChangeText={setSurname}/>
                <TextInput style={style.Inputstyle} placeholder="email" onChangeText={setemail}/>
                <TextInput style={style.Inputstyle} placeholder="sex" onChangeText={setSex}/>
                <TextInput style={style.Inputstyle} placeholder="age" onChangeText={setAge}/>
                <TextInput style={style.Inputstyle} placeholder="weight" onChangeText={Setweight}/>
                <TextInput style={style.Inputstyle} placeholder="password" onChangeText={setpassword}/>
                <Pressable style={style.buttonstyle}><Text style={style.textstyle}>Kaydet</Text></Pressable>
                <Pressable style={style.buttonstyle} onPress={handlelogout}><Text style={style.textstyle}>Çıkış Yap</Text></Pressable>
                <Pressable style={style.buttonstyle}><Text style={style.textstyle}>Hesabı Sil</Text></Pressable>
            </ScrollView>
        </View>
    )
}
const style = StyleSheet.create({
    mainpage:{
        width: '100%',
        height: '100%',
        flexDirection: 'column',
        gap: 10,
        alignItems: 'center',
        marginTop: 30
    },
    Inputstyle:{
        width: 200,
        height: 50,
        backgroundColor: '#DFE2EC',
        borderRadius: 16,
        paddingLeft: 10,
        marginTop: 20
    },
    scrollstyle:{
        flexDirection: 'column',
        height: '100%'
    },
    buttonstyle:{
        marginTop: 20,
        backgroundColor: 'blue',
        height: 40,
        justifyContent:'center',
        alignItems:'center',
        borderRadius: 16,
    },
    textstyle:{
    color: 'white'  
    }
})
export default UserProfile;