import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useUser } from "../usercontext";
const UserHomePage = () =>{
    const [name, setname] = useState<String>();
    const [surname, setSurname] = useState<String>();
    const [email, setemail] = useState<String>();
    const [sex, setSex] = useState<String>();
    const [age, setAge] = useState<String>();
    const [weight, Setweight] = useState<String>();
    const [height, Setheight] = useState<String>();
    const {user} = useUser();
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
                    Setheight(data.height);
                })
                .catch(error => {
                    console.error('Veri alınamadı:', error);
                });
        }
    }, [user]);
    return(
        <View style={style.mainpage}>
            <Text>Hoşgeldiniz {name} {surname}</Text>
            <View style={style.userinfocontainer}>
                <View style={style.userinfobox}>
                    <Text>Kilo</Text>
                    <Text>{weight}</Text>
                </View>
                <View style={style.userinfobox}>
                    <Text>Yaş</Text>
                    <Text>{age}</Text>
                </View>
                <View style={style.userinfobox}>
                    <Text>Cinsiyet</Text>
                    <Text>{sex}</Text>
                </View>
                <View style={style.userinfobox}>
                    <Text>Boy</Text>
                    <Text>{height} cm</Text>
                </View>
            </View>
        </View>
    )
}
const style = StyleSheet.create({
    mainpage:{
        width: '100%',
        height: '100%',
        flexDirection: 'column',
        gap: 100,
        justifyContent: 'center',
        alignItems: 'center'
    },
    userinfocontainer:{
        width:'90%',
        flexDirection: 'row',
        justifyContent:'space-between'
    },
    userinfobox:{
        flexDirection:'column',
        gap: 20,
        justifyContent:'center',
        alignItems:'center'
    }
})
export default UserHomePage;